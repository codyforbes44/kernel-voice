import { Link } from '@/lib/router-compat';
import { Button } from '@/components/ui/button';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { ChevronRight } from 'lucide-react';

const sections = [
  {
    id: 'how-it-works',
    title: 'How the voice assistant works',
    body: [
      'Open the assistant, allow your microphone, and start talking. 3ʙɪ listens in real time, figures out what you mean, and answers out loud — no typing or button-holding needed.',
      'An on-screen orb shows what it is doing: listening, thinking, or speaking. You can interrupt at any time, pause with a voice command, or end the session with one tap.',
    ],
  },
  {
    id: 'voices',
    title: 'Pick the voice engine that fits',
    body: [
      'Several real-time voice engines are built in, and every one is available on all plans. Switch between them in settings to compare speed, tone and natural feel for your use.',
    ],
  },
  {
    id: 'agents',
    title: 'Save agents for repeat jobs',
    body: [
      'An agent is a saved setup: a personality, a greeting, the voice engine, and any questions it should always ask (like a name or phone number). Build one for front-desk calls, another for product questions, and reuse them anytime.',
    ],
  },
  {
    id: 'knowledge',
    title: 'Teach it about your business',
    body: [
      'Add your documents to the knowledge base and the assistant will search them before answering, so replies match your hours, services and policies instead of guessing.',
      'You can also upload a PDF or image in chat and ask questions about it, or have it run a web search that comes back with sources.',
    ],
  },
  {
    id: 'website',
    title: 'Put it on your website',
    body: [
      'On the Builder and Team plans you can drop a 3ʙɪ chat-and-voice widget onto your own site with one line of code, then see how visitors use it in the analytics dashboard.',
    ],
  },
  {
    id: 'privacy',
    title: 'Your conversations, your data',
    body: [
      'Conversation history is saved so you can pick up where you left off. Older conversations are anonymized automatically, and you can see what is stored at any time.',
    ],
  },
];

const VoiceAssistantGuide = () => (
  <PageWrapper showFooter>
    <main id="main-content" className="container max-w-3xl mx-auto px-4 py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span aria-current="page">Voice assistant guide</span>
      </nav>
      <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">Guide</p>
      <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
        The 3ʙɪ AI voice assistant: how it works and what you can do with it
      </h1>
      <p className="text-lg text-muted-foreground leading-relaxed mb-10">
        A plain-English walkthrough of talking to 3ʙɪ, setting up agents, teaching it about your business, and putting it on your website.
      </p>

      <nav aria-label="On this page" className="mb-12 rounded-xl border border-border bg-card/50 p-5">
        <h2 className="text-sm font-semibold mb-3">On this page</h2>
        <ul className="grid gap-2 sm:grid-cols-2 text-sm">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-muted-foreground hover:text-primary">{s.title}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-10">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold mb-3">{s.title}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed mb-3">{p}</p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-14 rounded-xl border border-primary/30 bg-primary/5 p-6 text-center">
        <h2 className="font-display text-xl font-semibold mb-2">Try it yourself</h2>
        <p className="text-muted-foreground mb-5">Free to start. No credit card needed.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="min-h-[44px]">
            <Link to="/assistant">Talk to 3ʙɪ <ChevronRight className="ml-1 h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="outline" className="min-h-[44px]">
            <Link to="/pricing">See pricing</Link>
          </Button>
        </div>
      </div>
    </main>
  </PageWrapper>
);

export default VoiceAssistantGuide;
