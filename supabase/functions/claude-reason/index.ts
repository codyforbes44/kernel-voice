const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { prompt } = await req.json();

    if (!prompt) {
      throw new Error('Prompt is required');
    }

    const lovableKey = Deno.env.get('LOVABLE_API_KEY');
    if (!lovableKey) {
      throw new Error('Lovable AI is not configured');
    }

    const response = await fetch('https://ai.gateway.lovable.dev/v1/messages', {
      method: 'POST',
      signal: req.signal,
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        'X-Lovable-AIG-SDK': 'fetch',
        'anthropic-version': '2023-06-01',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-sonnet-5',
        // Messages requires a budget; leave room for the upgraded model's answer.
        max_tokens: 16000,
        stream: true,
        system: 'You are a precise reasoning assistant. Think step-by-step. Keep final answers concise (3-5 sentences max) but show your reasoning clearly.',
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      const message = data.message || data.error?.message || 'Lovable AI request failed.';
      return new Response(JSON.stringify({ error: message }), {
        status: response.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json',
          ...(response.headers.get('Retry-After') ? { 'Retry-After': response.headers.get('Retry-After') || '' } : {}),
        },
      });
    }

    // Keep native Messages events and only expose gateway correlation headers.
    const headers = new Headers({ ...corsHeaders, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform' });
    const exposed: string[] = [];
    response.headers.forEach((value, name) => {
      if (name.toLowerCase().startsWith('x-lovable-aig-')) {
        headers.set(name, value);
        exposed.push(name);
      }
    });
    if (exposed.length) headers.set('Access-Control-Expose-Headers', exposed.join(', '));
    return new Response(response.body, {
      headers,
    });

  } catch (error) {
    console.error('Error in claude-reason:', error);
    return new Response(JSON.stringify({
      error: error instanceof Error ? error.message : 'Unknown error',
    }), {
      status: req.signal.aborted ? 499 : 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
