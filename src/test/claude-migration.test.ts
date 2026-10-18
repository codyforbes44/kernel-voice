import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';

async function loadHandler(name: string, fetchMock: typeof fetch) {
  let handler: ((request: Request) => Promise<Response>) | undefined;
  const query = { select: () => query, eq: () => query, single: async () => ({ data: {
    id: 'test-widget', name: 'Test', config: {}, allowed_domains: [],
  } }), insert: async () => ({ error: null }) };
  const source = readFileSync(`supabase/functions/${name}/index.ts`, 'utf8').replace(/^import .*;\n/gm, '');
  const output = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(output, {
    Deno: { serve: (fn: typeof handler) => { handler = fn; }, env: { get: (key: string) => {
      if (key === 'ANTHROPIC_API_KEY') throw new Error('Removed key must never be read');
      return key === 'GEMINI_API_KEY' ? undefined : 'test-value';
    } } },
    createClient: () => ({ from: () => query }), fetch: fetchMock,
    Request, Response, Headers, TextDecoder, console, Map, Date,
  });
  if (!handler) throw new Error('Handler not registered');
  return handler;
}

const request = () => new Request('https://example.test', { method: 'POST', body: JSON.stringify({
  apiKey: 'test-widget', message: 'Hello', prompt: 'Hello',
}) });

describe('Claude migration', () => {
  for (const name of ['claude-reason', 'widget-chat']) {
    it(`${name} uses Sonnet 5 through Lovable AI and preserves terminal errors`, async () => {
      const mock = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({
        message: 'Admin action required',
      }), { status: 403 }));
      const handler = await loadHandler(name, mock);
      const result = await handler(request());
      expect(result.status).toBe(403);
      expect(await result.json()).toEqual({ error: 'Admin action required' });
      expect(mock).toHaveBeenCalledTimes(1);
      const call = mock.mock.calls[0];
      if (!call) throw new Error('Gateway call missing');
      const url = call[0];
      const options = call[1] as RequestInit | undefined;
      expect(url).toBe('https://ai.gateway.lovable.dev/v1/messages');
      const body = JSON.parse(String(options?.body));
      expect(body.model).toBe('anthropic/claude-sonnet-5');
      expect(body.stream).toBe(true);
      expect(body.max_tokens).toBe(16000);
    });
  }
  it('widget reads split text frames after metadata and ignores thinking', async () => {
    const events = [
      { type: 'message_start' }, { type: 'ping' },
      { type: 'content_block_delta', delta: { type: 'thinking_delta', thinking: 'hidden' } },
      { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Hello' } },
      { type: 'content_block_delta', delta: { type: 'text_delta', text: ' world' } },
      { type: 'message_stop' },
    ].map(event => `data: ${JSON.stringify(event)}\n\n`).join('');
    const bytes = new TextEncoder().encode(events);
    let index = 0;
    const stream = new ReadableStream({ pull(controller) {
      if (index >= bytes.length) { controller.close(); return; }
      controller.enqueue(bytes.slice(index, index + 7)); index += 7;
    } });
    const mock = vi.fn<typeof fetch>().mockResolvedValue(new Response(stream));
    const handler = await loadHandler('widget-chat', mock);
    expect(await (await handler(request())).json()).toEqual({ response: 'Hello world' });
  });
  it('widget treats a streamed refusal as terminal', async () => {
    const mock = vi.fn<typeof fetch>().mockResolvedValue(new Response('data: {"type":"message_delta","delta":{"stop_reason":"refusal"}}\n\n'));
    const handler = await loadHandler('widget-chat', mock);
    const result = await handler(request());
    expect(result.status).toBe(422);
    expect(mock).toHaveBeenCalledTimes(1);
  });
});