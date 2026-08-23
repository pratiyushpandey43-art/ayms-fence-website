import { FormEvent, useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, Phone, Send, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Breadcrumbs, SEO } from '../components/Layout';
import { SITE } from '../data/site';

type Message = {
  id: number;
  role: 'assistant' | 'visitor';
  text: string;
  links?: Array<{ label: string; to: string }>;
};

const START_MESSAGE: Message = {
  id: 1,
  role: 'assistant',
  text: 'Tell me what you are trying to fence, where the property is, or which material you are considering. I can point you to the right page or help you prepare for an estimate.',
  links: [
    { label: 'Compare materials', to: '/compare/' },
    { label: 'Check service area', to: '/service-areas/' },
  ],
};

const QUICK_QUESTIONS = [
  'Which fence material should I choose?',
  'Do you serve my area?',
  'What affects fence cost?',
];

function answerQuestion(rawQuestion: string): Omit<Message, 'id' | 'role'> {
  const question = rawQuestion.toLowerCase();

  if (/price|cost|quote|estimate|budget/.test(question)) {
    return {
      text: 'Fence cost depends on the material, total run, height, gates, demolition, access, grade, and any site-specific requirements. AYMS does not publish a one-size-fits-all price list, so the useful next step is a written estimate based on the property.',
      links: [
        { label: 'See cost factors', to: '/fence-cost/' },
        { label: 'Prepare an estimate request', to: '/request-estimate/' },
      ],
    };
  }

  if (/area|zip|serve|location|houston|katy|sugar land|pearland|cypress|spring|conroe|richmond|rosenberg|tomball|pasadena|humble|woodlands|missouri city/.test(question)) {
    return {
      text: 'AYMS publicly lists 14 Greater Houston service areas. The ZIP checker can match many common ZIP codes, but the team should confirm the exact address before you schedule work.',
      links: [
        { label: 'Check a ZIP code', to: '/service-areas/' },
        { label: `Call ${SITE.phone}`, to: SITE.phoneHref },
      ],
    };
  }

  if (/wood|cedar|pine|privacy/.test(question)) {
    return {
      text: 'Wood is the most direct route to a solid privacy screen and can be built in several patterns. The important questions are species, board layout, post setting, grade changes, gate framing, and how you plan to maintain the finish.',
      links: [
        { label: 'Explore wood fencing', to: '/fence-types/wood-fence/' },
        { label: 'Compare privacy options', to: '/compare/best-fence-for-privacy/' },
      ],
    };
  }

  if (/chain|link|dog|pet/.test(question)) {
    return {
      text: 'Chain link keeps sightlines open and is often considered for straightforward containment. For pets, discuss mesh size, the gap at grade, gate latches, digging behavior, and whether visual privacy matters.',
      links: [
        { label: 'Explore chain link', to: '/fence-types/chain-link-fence/' },
        { label: 'Compare dog-fence options', to: '/compare/best-fence-for-dogs/' },
      ],
    };
  }

  if (/aluminum|iron|metal|ornamental|pool/.test(question)) {
    return {
      text: 'Aluminum, wrought iron, and other metal systems answer different priorities. Aluminum is corrosion-resistant and visually light; iron allows welded character but needs finish care; pool barriers also require layout and gate details to be checked against the rules that apply to the property.',
      links: [
        { label: 'Compare aluminum and iron', to: '/compare/aluminum-vs-wrought-iron/' },
        { label: 'Plan a pool fence', to: '/services/pool-fencing/' },
      ],
    };
  }

  if (/repair|storm|lean|broken|damage|gate/.test(question)) {
    return {
      text: 'A repair assessment should separate isolated damage from a failing fence line. Note which posts move, where panels or mesh have failed, how gates behave, and whether storm debris or access will affect the work.',
      links: [
        { label: 'Fence repair', to: '/services/fence-repair/' },
        { label: 'Gate installation', to: '/services/gate-installation/' },
      ],
    };
  }

  if (/warranty|guarantee|coverage/.test(question)) {
    return {
      text: 'AYMS does not publish detailed warranty terms on its current public website. Ask for the current workmanship and manufacturer coverage in writing before approving a project.',
      links: [
        { label: 'Warranty questions to ask', to: '/warranty/' },
        { label: 'Contact AYMS', to: '/contact/' },
      ],
    };
  }

  if (/finance|payment|deposit/.test(question)) {
    return {
      text: 'Current financing programs, payment schedules, and deposit terms are not published on the AYMS website. Confirm the available options directly and make sure every term appears in the written proposal.',
      links: [
        { label: 'Payment questions', to: '/financing/' },
        { label: 'Contact AYMS', to: '/contact/' },
      ],
    };
  }

  if (/review|rating|reference/.test(question)) {
    return {
      text: 'The public AYMS pages reviewed for this site did not provide enough attributable customer-review detail to reproduce ratings or quotes here. The reviews page explains how to evaluate recent work and request references.',
      links: [{ label: 'Review checklist', to: '/reviews/' }],
    };
  }

  if (/hour|open|close|weekend|appointment|schedule|book/.test(question)) {
    return {
      text: 'Published business hours and a live scheduling system were not available to verify. Call or email AYMS to confirm availability for your address and project.',
      links: [
        { label: `Call ${SITE.phone}`, to: SITE.phoneHref },
        { label: 'Email the team', to: SITE.emailHref },
      ],
    };
  }

  return {
    text: 'The best starting point is the fence type, the property location, and what the fence must do: privacy, containment, security, pool separation, or boundary definition. Browse those options below, or send the team a project summary for a property-specific answer.',
    links: [
      { label: 'Browse fence types', to: '/fence-types/' },
      { label: 'Start an estimate request', to: '/request-estimate/' },
    ],
  };
}

function SmartLink({ to, children, onNavigate }: { to: string; children: React.ReactNode; onNavigate?: () => void }) {
  if (/^(tel:|mailto:)/.test(to)) {
    return <a className="assistant-link" href={to} onClick={onNavigate}>{children}<ArrowRight aria-hidden="true" /></a>;
  }
  return <Link className="assistant-link" to={to} onClick={onNavigate}>{children}<ArrowRight aria-hidden="true" /></Link>;
}

function AssistantPanel({ embedded = false, onClose }: { embedded?: boolean; onClose?: () => void }) {
  const [messages, setMessages] = useState<Message[]>([START_MESSAGE]);
  const [question, setQuestion] = useState('');
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!embedded) inputRef.current?.focus();
  }, [embedded]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  function submitQuestion(value: string) {
    const trimmed = value.trim();
    if (!trimmed) return;
    const nextId = Date.now();
    const answer = answerQuestion(trimmed);
    setMessages((current) => [
      ...current,
      { id: nextId, role: 'visitor', text: trimmed },
      { id: nextId + 1, role: 'assistant', ...answer },
    ]);
    setQuestion('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitQuestion(question);
  }

  return (
    <section className={`assistant-panel${embedded ? ' assistant-panel--embedded' : ''}`} aria-label="Ask AYMS site assistant">
      <header className="assistant-head">
        <div>
          <span className="eyebrow">Project guide</span>
          <h2>Ask AYMS</h2>
          <p>Fast guidance from the information published on this site.</p>
        </div>
        {onClose && (
          <button className="assistant-close" type="button" onClick={onClose} aria-label="Close Ask AYMS">
            <X aria-hidden="true" />
          </button>
        )}
      </header>

      <div className="assistant-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
        {messages.map((message) => (
          <div key={message.id} className={`assistant-message assistant-message--${message.role}`}>
            <span className="assistant-speaker">{message.role === 'assistant' ? 'AYMS guide' : 'You'}</span>
            <p>{message.text}</p>
            {message.links && (
              <div className="assistant-links">
                {message.links.map((link) => (
                  <SmartLink key={link.to} to={link.to} onNavigate={onClose}>{link.label}</SmartLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {messages.length === 1 && (
        <div className="assistant-prompts" aria-label="Suggested questions">
          {QUICK_QUESTIONS.map((prompt) => (
            <button key={prompt} type="button" onClick={() => submitQuestion(prompt)}>{prompt}</button>
          ))}
        </div>
      )}

      <form className="assistant-form" onSubmit={handleSubmit}>
        <label htmlFor={inputId}>Your fence question</label>
        <div className="assistant-input-row">
          <input
            ref={inputRef}
            id={inputId}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Example: What affects a wood fence quote?"
            autoComplete="off"
          />
          <button type="submit" aria-label="Send question" disabled={!question.trim()}>
            <Send aria-hidden="true" />
          </button>
        </div>
      </form>
      <p className="assistant-disclaimer">This guide does not produce bids, bookings, code approvals, or warranty terms. AYMS confirms those directly.</p>
    </section>
  );
}

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (location.pathname === '/ask-ayms/') return null;

  return (
    <>
      <button
        ref={triggerRef}
        className="assistant-trigger"
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <MessageCircle aria-hidden="true" />
        <span>Ask AYMS</span>
      </button>
      {open && (
        <div className="assistant-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            setOpen(false);
            triggerRef.current?.focus();
          }
        }}>
          <div ref={dialogRef} className="assistant-dialog" role="dialog" aria-modal="true" aria-label="Ask AYMS">
            <AssistantPanel onClose={() => {
              setOpen(false);
              triggerRef.current?.focus();
            }} />
          </div>
        </div>
      )}
    </>
  );
}

export function AskAymsPage() {
  return (
    <>
      <SEO
        title="Ask AYMS | Fence Project Guide"
        description="Ask about fence materials, service areas, repairs, cost factors, and preparing for an AYMS Fence estimate."
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Ask AYMS' }]} />
      <section className="ask-page">
        <div className="ask-page__intro">
          <span className="eyebrow">A useful first conversation</span>
          <h1>Sort out the basics before you call.</h1>
          <p>Ask a plain-language fence question. The guide uses only information published on this website and sends you to the most relevant planning page.</p>
          <div className="ask-page__direct">
            <a href={SITE.phoneHref}><Phone aria-hidden="true" />Prefer a person? Call {SITE.phone}</a>
            <Link to="/request-estimate/">Prepare an estimate request<ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <AssistantPanel embedded />
      </section>
    </>
  );
}
