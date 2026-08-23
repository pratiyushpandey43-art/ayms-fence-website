import { FormEvent, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Ruler,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  BLOG_POSTS,
  COMPARE_PAGES,
  FENCE_TYPES,
  PROJECTS,
  RESOURCE_CATEGORIES,
  SERVICES,
  SERVICE_AREAS,
  SITE,
  getBlogPost,
  getFenceType,
} from '../data/site';
import { Breadcrumbs, CTAStrip, SEO } from '../components/Layout';
import { useReveal } from '../animation/useReveal';

function PageLead({ eyebrow, title, body, actions }: { eyebrow: string; title: string; body: string; actions?: ReactNode }) {
  return (
    <header className="page-lead">
      <div className="site-shell page-lead__grid">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
        </div>
        <div>
          <p>{body}</p>
          {actions ? <div className="page-lead__actions">{actions}</div> : null}
        </div>
      </div>
    </header>
  );
}

const publishedCredentials = [
  {
    title: 'Licensed and insured',
    body: 'That credential is published across AYMS service pages. Ask for current documentation appropriate to your project before work starts.',
  },
  {
    title: `${SITE.yearsInBusiness}+ years`,
    body: 'AYMS publicly describes more than fifteen years of fencing experience serving the Houston area.',
  },
  {
    title: 'Residential and commercial',
    body: 'The published scope includes home boundaries, commercial perimeters, repairs, replacements, gates, privacy, security, and pool barriers.',
  },
  {
    title: 'Six published material families',
    body: 'Wood, aluminum, wrought iron, metal, chain link, and barbed wire each have a dedicated planning route on this website.',
  },
];

export function About() {
  return (
    <>
      <SEO
        title="About AYMS Fence | Greater Houston Fence Company"
        description="Meet AYMS Fence through the facts it publishes: 15+ years of experience, licensed and insured service, residential and commercial fencing, and Greater Houston coverage."
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
      <section className="about-story">
        <div className="site-shell about-story__grid">
          <div className="about-story__copy">
            <div className="eyebrow">About AYMS Fence</div>
            <h1>A Houston fence company, described by the work it takes on.</h1>
            <p className="about-story__lede">AYMS Fence publishes installation services for homes and businesses across Greater Houston, with wood, aluminum, wrought iron, metal, chain-link, and barbed-wire systems in its current portfolio.</p>
            <p>Its public website describes the company as licensed and insured with more than fifteen years of experience. This rebuilt site keeps those facts visible and leaves unpublished promises—exact warranty terms, financing programs, response times, and review totals—for the team to confirm directly.</p>
            <div className="about-story__actions">
              <Link to="/our-process/" className="btn-primary">See the Project Process <ArrowRight aria-hidden="true" /></Link>
              <a href={SITE.phoneHref} className="btn-secondary"><Phone aria-hidden="true" /> {SITE.phone}</a>
            </div>
          </div>
          <figure className="about-story__media">
            <img src="/hero-home.jpg" width="1200" height="900" alt="Horizontal wood fence planning reference at a residential property" />
            <figcaption>Residential wood fence / visual reference</figcaption>
          </figure>
        </div>
      </section>

      <section className="fact-ledger">
        <div className="site-shell">
          <div className="section-heading">
            <div className="eyebrow">Published company facts</div>
            <h2>What you can verify before the site walk.</h2>
          </div>
          <div className="fact-ledger__rows">
            {publishedCredentials.map((item, index) => (
              <article key={item.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-questions">
        <div className="site-shell about-questions__grid">
          <div>
            <div className="eyebrow">Before approving a proposal</div>
            <h2>Ask for the project facts in writing.</h2>
          </div>
          <ol>
            <li><span>01</span><p>The measured fence line, demolition scope, height, material, style, gates, and hardware.</p></li>
            <li><span>02</span><p>Who handles utility marking, property-line questions, permits, HOA review, and cleanup.</p></li>
            <li><span>03</span><p>The current workmanship terms, material warranties, payment schedule, and change-order process.</p></li>
            <li><span>04</span><p>The best contact for questions before, during, and after installation.</p></li>
          </ol>
        </div>
      </section>
      <CTAStrip title="Bring the property. AYMS will help define the fence." body="Share the location, approximate run, material ideas, gate needs, and a few clear photos to start a useful estimate conversation." />
    </>
  );
}

export function Reviews() {
  const googleReviewSearch = 'https://www.google.com/maps/search/?api=1&query=AYMS+Fence+Houston+TX';
  const checklistScope = useReveal<HTMLDivElement>('.review-checklist__items > div', { stagger: 0.08 });
  return (
    <>
      <SEO
        title="Reviews & Reference Checklist | AYMS Fence"
        description="Use this checklist to evaluate current AYMS Fence reviews, compare similar projects, and request recent references without relying on unverified copied testimonials."
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Reviews' }]} />
      <PageLead
        eyebrow="Reviews and references"
        title="Look for recent work that resembles yours."
        body="The AYMS pages available during this rebuild did not provide enough attributable review detail to responsibly reproduce a rating, count, or customer quotes. This page gives you a direct review search and a better way to evaluate what you find."
        actions={
          <>
            <a className="btn-primary" href={googleReviewSearch} target="_blank" rel="noreferrer">Search Current Reviews <ExternalLink aria-hidden="true" /></a>
            <Link className="btn-secondary" to="/projects/">View Public Gallery</Link>
          </>
        }
      />
      <section className="review-checklist">
        <div className="site-shell review-checklist__grid">
          <div>
            <div className="eyebrow">A useful review</div>
            <h2>Specific details beat a star total.</h2>
            <p>Pay attention to reviews that name the fence material, age of the installation, gate performance, cleanup, communication, and how the crew handled a problem.</p>
          </div>
          <div className="review-checklist__items" ref={checklistScope}>
            {[
              'Was the review written recently, and does it describe a completed job?',
              'Does the material and property type match the project you are planning?',
              'Do multiple reviewers mention straight lines, stable posts, clean gates, and jobsite cleanup?',
              'When a problem appears, does the review explain how the company responded?',
              'Can the contractor provide a recent reference for a comparable scope when requested?',
            ].map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>)}
          </div>
        </div>
      </section>
      <CTAStrip title="Ask for a comparable reference." body="Tell AYMS the material, approximate size, property type, and city so the team can confirm whether a recent comparable project or reference is available." />
    </>
  );
}

export function Resources() {
  return (
    <>
      <SEO
        title="Fence Planning Resources | AYMS Fence"
        description="Browse AYMS Fence guides by cost, planning, materials, maintenance, Houston considerations, and commercial fencing. Every guide has its own page."
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Resources' }]} />
      <PageLead
        eyebrow="Field guide"
        title="Make the fence decision before you make the contractor decision."
        body="These short guides turn vague questions into property-specific ones: what the line must do, which material fits, what changes the scope, and what needs written confirmation."
      />

      <section className="resource-categories">
        <div className="site-shell">
          <div className="section-heading"><div className="eyebrow">Browse by subject</div><h2>Six routes into the planning work.</h2></div>
          <div className="resource-categories__grid">
            {RESOURCE_CATEGORIES.map((category, index) => {
              return (
                <Link key={category.slug} to={`/resources/${category.slug}/`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <ArrowRight aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="article-index">
        <div className="site-shell">
          <div className="section-heading"><div className="eyebrow">Individual articles</div><h2>Read one question at a time.</h2></div>
          <div className="article-index__rows">
            {BLOG_POSTS.map((post, index) => (
              <Link key={post.slug} to={`/resources/${post.slug}/`}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <img src={post.image} width="560" height="350" alt="" loading="lazy" />
                <div><div className="eyebrow">{post.category} / {post.readTime}</div><h3>{post.title}</h3><p>{post.excerpt}</p></div>
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTAStrip
        title="Turn the research into a property-specific fence plan."
        body="Send the address, boundary goal, material ideas, gate needs, and any useful photos for an estimate, or call AYMS to talk through the next step."
      />
    </>
  );
}

const CATEGORY_GUIDANCE: Record<string, { intro: string; title: string; summary: string; questions: string[]; related: Array<{ label: string; to: string }> }> = {
  'fence-cost': {
    intro: 'Build a quote around measured scope, not a teaser number. Separate the fence line, material system, height, gates, removal, access, and approvals before comparing totals.',
    title: 'Make two proposals describe the same fence.',
    summary: 'A low total is not useful if important posts, gates, removal, finish, or site work are missing from the scope.',
    questions: ['Is the same measured line included?', 'Are material grade, posts, hardware, and finish named?', 'Are removal, access, cleanup, and changes addressed?'],
    related: [{ label: 'Complete fence-cost guide', to: '/fence-cost/' }, { label: 'Prepare an estimate request', to: '/request-estimate/' }],
  },
  'fence-planning': {
    intro: 'Start with the job the boundary must do, then document the property, sightlines, access, gates, grade, existing fence, and supplied rules.',
    title: 'Write the boundary brief before choosing a style.',
    summary: 'Privacy, containment, pool separation, appearance, and commercial security lead to different layouts and material questions.',
    questions: ['What must the fence block, contain, reveal, or direct?', 'Where do people, pets, vehicles, and service crews need access?', 'Which property-line, HOA, pool, or local requirements need confirmation?'],
    related: [{ label: 'See the AYMS process', to: '/our-process/' }, { label: 'Browse services by need', to: '/services/' }],
  },
  'fence-materials': {
    intro: 'Compare actual systems—wood pattern, metal profile, mesh and coating, finish, posts, gates, and hardware—instead of choosing from a material name alone.',
    title: 'Material is the start of the specification.',
    summary: 'Visibility, privacy, finish care, corrosion exposure, pet behavior, gate weight, and property character all change the fit.',
    questions: ['Does the boundary need to be open or solid?', 'Which finish and maintenance routine are realistic?', 'How will the proposed system handle grade and gates?'],
    related: [{ label: 'Browse all fence types', to: '/fence-types/' }, { label: 'Open side-by-side comparisons', to: '/compare/' }],
  },
  'fence-maintenance': {
    intro: 'A regular fence walk can catch movement, moisture, impact, coating damage, loose connections, vegetation pressure, and gate drift before a small issue spreads.',
    title: 'Inspect the line after storms and through the seasons.',
    summary: 'Care differs by product, so keep manufacturer instructions and the project scope rather than following a universal maintenance schedule.',
    questions: ['Do posts move or has the grade changed around them?', 'Are boards, mesh, coatings, welds, fasteners, or hardware damaged?', 'Do gates clear the ground, align, latch, and move without strain?'],
    related: [{ label: 'Fence repair service', to: '/services/fence-repair/' }, { label: 'Warranty questions', to: '/warranty/' }],
  },
  'houston-fence-guides': {
    intro: 'Greater Houston projects need property-specific review of drainage, grade, soil movement, heat, rain, storm exposure, utilities, shared boundaries, and local or association rules.',
    title: 'Treat “Houston conditions” as site questions, not slogans.',
    summary: 'The right response depends on the exact property. Bring observed drainage paths, storm history, documents, and access constraints to the site walk.',
    questions: ['Where does water move or stand after heavy rain?', 'Has the existing line leaned, heaved, rotted, corroded, or taken storm damage?', 'Which city, county, HOA, pool, or easement questions need confirmation?'],
    related: [{ label: 'Find your service-area page', to: '/service-areas/' }, { label: 'Check common ZIP codes', to: '/service-areas/' }],
  },
  'commercial-fencing': {
    intro: 'Plan a business perimeter around boundary purpose, public edges, sightlines, pedestrian and vehicle traffic, authorized access, operations, and suitable materials.',
    title: 'The gate and operating routine are part of the perimeter.',
    summary: 'Commercial scope should identify who uses each opening, when access is required, which assets or areas are protected, and how work can avoid unnecessary disruption.',
    questions: ['Which edges are public, shared, restricted, or customer-facing?', 'What vehicle and pedestrian movements must continue?', 'Who confirms security, emergency, property, and specialized-material requirements?'],
    related: [{ label: 'Commercial fencing service', to: '/services/commercial-fencing/' }, { label: 'Security fencing service', to: '/services/security-fencing/' }],
  },
};

function ResourceCategoryPage({ slug }: { slug: string }) {
  const category = RESOURCE_CATEGORIES.find((item) => item.slug === slug);
  if (!category) return null;
  const guidance = CATEGORY_GUIDANCE[slug];
  const posts = BLOG_POSTS.filter((post) => post.categorySlug === category.slug);
  return (
    <>
      <SEO
        title={`${category.name} Guides | AYMS Fence`}
        description={category.description}
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Resources', to: '/resources/' }, { label: category.name }]} />
      <PageLead
        eyebrow="Resource category"
        title={category.name}
        body={guidance?.intro || category.description}
      />
      <section className="category-page">
        <div className="site-shell category-page__grid">
          <div>
            <div className="eyebrow">Start here</div>
            <h2>{guidance?.title || `Plan around ${category.name.toLowerCase()}.`}</h2>
            <p>{guidance?.summary || category.description}</p>
            {guidance ? <ol className="category-page__questions">{guidance.questions.map((question, index) => <li key={question}><span>{String(index + 1).padStart(2, '0')}</span>{question}</li>)}</ol> : null}
          </div>
          <div className="category-page__links">
            {posts.map((post) => <Link key={post.slug} to={`/resources/${post.slug}/`}><span>{post.readTime}</span><strong>{post.title}</strong><ArrowRight aria-hidden="true" /></Link>)}
            {guidance?.related.map((link) => <Link key={link.to} to={link.to}><span>Related</span><strong>{link.label}</strong><ArrowRight aria-hidden="true" /></Link>)}
          </div>
        </div>
      </section>
      <CTAStrip title={`Have a ${category.name.toLowerCase()} question?`} body="Use Ask AYMS for a quick route to the right page, or send the property details for a project-specific answer." />
    </>
  );
}

export function BlogPostPage() {
  const { slug = '' } = useParams();
  const category = RESOURCE_CATEGORIES.find((item) => item.slug === slug);
  if (category) return <ResourceCategoryPage slug={slug} />;
  const post = getBlogPost(slug);
  if (!post) return <NotFound />;
  return (
    <>
      <SEO title={`${post.title} | AYMS Fence`} description={post.excerpt} />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Resources', to: '/resources/' }, { label: post.title }]} />
      <article className="guide-article">
        <header className="site-shell guide-article__header">
          <div className="eyebrow">{post.category} / {post.readTime}</div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="guide-article__date">Published {post.date}</div>
        </header>
        <figure className="site-shell guide-article__media">
          <img src={post.image} width="1400" height="850" alt={`${post.title} reference`} />
          <figcaption>Planning reference / verify property-specific requirements before work begins</figcaption>
        </figure>
        <div className="site-shell guide-article__layout">
          <aside>
            <div className="eyebrow">In this guide</div>
            <ol>{post.sections.map((section, index) => <li key={section.heading}><a href={`#section-${index + 1}`}>{String(index + 1).padStart(2, '0')} {section.heading}</a></li>)}</ol>
          </aside>
          <div className="guide-article__body">
            {post.sections.map((section, index) => (
              <section key={section.heading} id={`section-${index + 1}`}>
                <div className="eyebrow">Section {String(index + 1).padStart(2, '0')}</div>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets?.length ? <ul>{section.bullets.map((bullet) => <li key={bullet}><CheckCircle2 aria-hidden="true" /> {bullet}</li>)}</ul> : null}
              </section>
            ))}
          </div>
        </div>
        <footer className="site-shell guide-article__footer">
          <p>General planning information is not a bid, permit determination, code approval, or property-line opinion. Confirm the rules and written scope for your address.</p>
          <span>Topic provenance is retained in the internal content record; public guidance here is rewritten for this site.</span>
        </footer>
      </article>
      <CTAStrip title="Turn the guide into a property-specific scope." body="Send AYMS the address, approximate fence line, material preference, gates, access notes, and clear photos." />
    </>
  );
}

type SubmitState = 'idle' | 'sending' | 'submitted' | 'draft' | 'error';

export function EstimateForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<SubmitState>('idle');
  const [message, setMessage] = useState('');
  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT as string | undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const entries = Object.fromEntries(new FormData(form).entries());
    if (entries.company_website) return;
    setState('sending');
    setMessage('');

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entries),
        });
        if (!response.ok) throw new Error(`Lead endpoint returned ${response.status}`);
        form.reset();
        setState('submitted');
        setMessage('Your request was submitted to the configured AYMS lead service. Keep this page open until you see this confirmation.');
      } catch {
        setState('error');
        setMessage(`The form could not reach the lead service. Please call ${SITE.phone} or email ${SITE.email}.`);
      }
      return;
    }

    const subject = `Fence estimate request — ${String(entries.city)}`;
    const body = [
      `Name: ${String(entries.name)}`,
      `Email: ${String(entries.email)}`,
      `Phone: ${String(entries.phone || 'Not provided')}`,
      `Preferred contact: ${String(entries.contact_preference)}`,
      `Property city / ZIP: ${String(entries.city)}`,
      `Service: ${String(entries.service)}`,
      `Fence material: ${String(entries.fence_type)}`,
      '',
      'Project details:',
      String(entries.details),
    ].join('\n');
    window.location.assign(`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setState('draft');
    setMessage('A prefilled email draft should now be open. Review it and press Send to finish your request; this website has not sent it for you.');
  }

  return (
    <form className={`estimate-form${compact ? ' estimate-form--compact' : ''}`} onSubmit={handleSubmit} noValidate>
      <div className="estimate-form__heading">
        <div className="eyebrow">Project details</div>
        <h2>{compact ? 'Tell us what you are planning.' : 'Give the estimator a useful starting point.'}</h2>
        <p>Exact measurements are not required. Approximate length, photos, gate count, and access notes are useful.</p>
      </div>
      <div className="estimate-form__grid">
        <div className="estimate-field"><label htmlFor={`${compact ? 'contact-' : ''}estimate-name`}>Name *</label><input id={`${compact ? 'contact-' : ''}estimate-name`} name="name" autoComplete="name" required /></div>
        <div className="estimate-field"><label htmlFor={`${compact ? 'contact-' : ''}estimate-email`}>Email *</label><input id={`${compact ? 'contact-' : ''}estimate-email`} name="email" type="email" autoComplete="email" required /></div>
        <div className="estimate-field"><label htmlFor={`${compact ? 'contact-' : ''}estimate-phone`}>Phone</label><input id={`${compact ? 'contact-' : ''}estimate-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" /></div>
        <div className="estimate-field"><label htmlFor={`${compact ? 'contact-' : ''}estimate-preference`}>Preferred contact *</label><select id={`${compact ? 'contact-' : ''}estimate-preference`} name="contact_preference" defaultValue="Email" required><option>Email</option><option>Phone</option><option>Either</option></select></div>
        <div className="estimate-field estimate-field--wide"><label htmlFor={`${compact ? 'contact-' : ''}estimate-city`}>Property city or ZIP *</label><input id={`${compact ? 'contact-' : ''}estimate-city`} name="city" autoComplete="postal-code" list="ayms-service-area-cities" required /><datalist id="ayms-service-area-cities">{SERVICE_AREAS.map((city) => <option key={city.slug} value={`${city.name}, TX`} />)}</datalist></div>
        <div className="estimate-field"><label htmlFor={`${compact ? 'contact-' : ''}estimate-service`}>Service *</label><select id={`${compact ? 'contact-' : ''}estimate-service`} name="service" defaultValue="Not sure" required><option>Not sure</option>{SERVICES.map((service) => <option key={service.slug}>{service.name}</option>)}</select></div>
        <div className="estimate-field"><label htmlFor={`${compact ? 'contact-' : ''}estimate-fence`}>Fence material *</label><select id={`${compact ? 'contact-' : ''}estimate-fence`} name="fence_type" defaultValue="Not sure" required><option>Not sure</option>{FENCE_TYPES.map((fence) => <option key={fence.slug}>{fence.name}</option>)}</select></div>
        <div className="estimate-field estimate-field--wide"><label htmlFor={`${compact ? 'contact-' : ''}estimate-details`}>What should AYMS know? *</label><textarea id={`${compact ? 'contact-' : ''}estimate-details`} name="details" rows={compact ? 5 : 7} placeholder="Approximate fence length, height, number of gates, repair symptoms, demolition, access, pets, pool, HOA, or security needs." required /></div>
        <div className="estimate-honeypot" aria-hidden="true"><label htmlFor={`${compact ? 'contact-' : ''}company-website`}>Company website</label><input id={`${compact ? 'contact-' : ''}company-website`} name="company_website" tabIndex={-1} autoComplete="off" /></div>
      </div>
      <div className="estimate-form__submit">
        <button className="btn-primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : endpoint ? 'Submit Estimate Request' : 'Create Email Request'} <ArrowRight aria-hidden="true" /></button>
        <p>{endpoint ? 'The page will confirm when the configured lead service accepts your request.' : `This opens a prefilled draft addressed to ${SITE.email}; you remain in control of sending it.`}</p>
      </div>
      {message ? <div className={`form-status form-status--${state}`} role="status">{message}{state === 'error' ? <a href={SITE.emailHref}> Email AYMS directly.</a> : null}</div> : null}
    </form>
  );
}

export function Contact() {
  const fullAddress = `${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.postalCode}`;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
  return (
    <>
      <SEO title="Contact AYMS Fence | Greater Houston" description={`Call ${SITE.phone}, email ${SITE.email}, or prepare a fence estimate request for an AYMS project in Greater Houston.`} />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
      <PageLead eyebrow="Contact AYMS" title="Choose the contact route that works for you." body="Call for a direct conversation, email project details, or use the form to prepare a structured request. Published business hours and a live booking calendar were not available to verify, so confirm appointment timing with the team." />
      <section className="contact-page">
        <div className="site-shell contact-page__grid">
          <aside className="contact-page__details">
            <a href={SITE.phoneHref}><Phone aria-hidden="true" /><span><small>Primary phone</small><strong>{SITE.phone}</strong></span></a>
            {SITE.secondaryPhone && SITE.secondaryPhoneHref ? <a href={SITE.secondaryPhoneHref}><Phone aria-hidden="true" /><span><small>Secondary phone</small><strong>{SITE.secondaryPhone}</strong></span></a> : null}
            <a href={SITE.emailHref}><Mail aria-hidden="true" /><span><small>Email</small><strong>{SITE.email}</strong></span></a>
            <a href={mapUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /><span><small>Published address</small><strong>{fullAddress}</strong><em>Confirm before visiting; showroom hours are not published.</em></span></a>
          </aside>
          <EstimateForm compact />
        </div>
      </section>
    </>
  );
}

export function RequestEstimate() {
  return (
    <>
      <SEO title="Request a Fence Estimate | AYMS Fence" description="Prepare a property-specific AYMS Fence estimate request with the location, service, fence material, access, gate, and scope details that matter." />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Request Estimate' }]} />
      <PageLead eyebrow="Estimate request" title="A better estimate starts with a clearer brief." body="Share what you know. AYMS can confirm measurements, material availability, scheduling, permits, and final scope directly." actions={<a className="btn-secondary" href={SITE.phoneHref}><Phone aria-hidden="true" /> Call {SITE.phone}</a>} />
      <section className="estimate-page"><div className="site-shell"><EstimateForm /></div></section>
    </>
  );
}

export function CompareHub() {
  return (
    <>
      <SEO title="Compare Fence Types | AYMS Fence" description="Compare wood, chain link, aluminum, wrought iron, metal, and barbed wire around privacy, containment, security, maintenance, visibility, and site fit." />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Compare' }]} />
      <PageLead eyebrow="Material comparisons" title="There is no universal best fence." body="A useful comparison starts with what the boundary must do, then weighs visibility, privacy, corrosion, maintenance, grade, gates, and the character of the property." />
      <section className="compare-index">
        <div className="site-shell compare-index__rows">
          {COMPARE_PAGES.map((comparison, index) => (
            <Link key={comparison.slug} to={`/compare/${comparison.slug}/`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><h2>{comparison.title}</h2><p>{comparison.summary}</p></div>
              <ArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
      <CTAStrip
        title="Compare the options against your actual fence line."
        body="Bring the property type, visibility or privacy goal, maintenance preferences, gate needs, and rough measurements to an AYMS estimate conversation."
      />
    </>
  );
}

export function ComparePage() {
  const { slug = '' } = useParams();
  const comparison = COMPARE_PAGES.find((item) => item.slug === slug);
  if (!comparison) return <NotFound />;
  const fences = comparison.fenceTypes.map(getFenceType).filter((fence): fence is NonNullable<typeof fence> => Boolean(fence));
  return (
    <>
      <SEO title={`${comparison.title} | AYMS Fence Comparison`} description={comparison.summary} />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Compare', to: '/compare/' }, { label: comparison.title }]} />
      <PageLead eyebrow="Side-by-side planning" title={comparison.title} body={comparison.summary} />
      <section className="comparison-page">
        <div className="site-shell">
          <div className="comparison-page__materials">
            {fences.map((fence) => (
              <article key={fence.slug}>
                <img src={fence.hero} width="760" height="520" alt={`${fence.name} reference`} />
                <div><div className="eyebrow">{fence.name}</div><h2>{fence.shortTagline}</h2><p>{fence.intro}</p><Link to={`/fence-types/${fence.slug}/`}>Explore {fence.name}<ArrowRight aria-hidden="true" /></Link></div>
              </article>
            ))}
          </div>
          <div className="comparison-table-wrap">
            <table>
              <caption>Practical fit of the compared fence systems</caption>
              <thead><tr><th scope="col">Decision point</th>{fences.map((fence) => <th key={fence.slug} scope="col">{fence.name}</th>)}</tr></thead>
              <tbody>
                <tr><th scope="row">Often considered for</th>{fences.map((fence) => <td key={fence.slug}>{fence.bestFor.slice(0, 3).join(' · ')}</td>)}</tr>
                <tr><th scope="row">Details to evaluate</th>{fences.map((fence) => <td key={fence.slug}>{fence.benefits.slice(0, 3).map((benefit) => benefit.title).join(' · ')}</td>)}</tr>
                <tr><th scope="row">Estimate variables</th>{fences.map((fence) => <td key={fence.slug}>{fence.costFactors.slice(0, 3).join(' · ')}</td>)}</tr>
              </tbody>
            </table>
          </div>
          <section className="comparison-page__criteria">
            <div><div className="eyebrow">Decision prompts</div><h2>Walk the line with these questions.</h2></div>
            <div>{comparison.criteria.map((criterion, index) => <article key={criterion.label}><span>{String(index + 1).padStart(2, '0')}</span><h3>{criterion.label}</h3><p>{criterion.guidance}</p></article>)}</div>
          </section>
          <aside className="comparison-page__recommendation"><div className="eyebrow">Working recommendation</div><p>{comparison.recommendation}</p><Link to="/request-estimate/" className="btn-primary">Request a Material Walk-Through <ArrowRight aria-hidden="true" /></Link></aside>
        </div>
      </section>
    </>
  );
}

const costFactors = [
  ['Measured run', 'Corners, returns, elevation changes, and exact line length affect labor and material quantities.'],
  ['Material system', 'Species, gauge, coating, picket profile, panel construction, posts, rails, fasteners, and finish all matter.'],
  ['Fence height', 'Height changes wind load, material use, post requirements, privacy, and applicable rules.'],
  ['Gates and hardware', 'Gate width, weight, swing clearance, hinges, latches, and frequency of use should be scoped separately.'],
  ['Removal and access', 'Existing-fence removal, hauling, roots, concrete, utilities, narrow access, and occupied sites change the work.'],
  ['Approvals and conditions', 'Property-line questions, HOA standards, local requirements, pool rules, and unusual soil or drainage need confirmation.'],
];

export function FenceCost() {
  return (
    <>
      <SEO title="Fence Cost Factors in Houston | AYMS Fence" description="Understand what changes a Houston-area fence estimate: run, material, height, gates, removal, access, grade, approvals, soil, and written scope." />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Fence Cost' }]} />
      <PageLead eyebrow="Cost guide" title="A fence price is a measured scope, not a number per foot." body="AYMS does not publish a current fixed price list. That is the right reason to focus on the inputs: a low per-foot number can omit gates, removal, heavier posts, difficult access, or the details that determine how the line performs." actions={<Link className="btn-primary" to="/request-estimate/">Prepare an Estimate Request <ArrowRight aria-hidden="true" /></Link>} />
      <section className="cost-ledger">
        <div className="site-shell cost-ledger__grid">
          {costFactors.map(([title, body], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><Ruler aria-hidden="true" /><div><h2>{title}</h2><p>{body}</p></div></article>)}
        </div>
      </section>
      <section className="quote-brief">
        <div className="site-shell quote-brief__grid">
          <div><div className="eyebrow">Quote checklist</div><h2>Make competing proposals comparable.</h2></div>
          <ul>
            <li>Same measured fence line and same demolition/haul-away scope</li>
            <li>Same height, style, material grade, posts, rails, fasteners, and finish</li>
            <li>Each gate itemized by width, frame, hinge, latch, and access requirement</li>
            <li>Utility marking, permits, HOA work, cleanup, and change orders addressed</li>
            <li>Current payment, workmanship, and manufacturer terms provided in writing</li>
          </ul>
        </div>
      </section>
      <CTAStrip title="Ask for a written property-specific estimate." body="The request form helps you send the location, material, approximate run, gates, access, and project notes in one clear brief." />
    </>
  );
}

export function Financing() {
  return (
    <>
      <SEO title="Fence Payment & Financing Questions | AYMS Fence" description="Questions to confirm about payment schedules, deposits, financing availability, fees, term length, early payoff, and written fence proposals." />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Financing' }]} />
      <PageLead eyebrow="Payment planning" title="Confirm the current terms before you plan around them." body="AYMS does not publish a current financing program, lender, rate, or payment schedule on the public pages reviewed for this site. Ask the team what is available for your project and rely on the written terms—not a general web claim." actions={<a className="btn-primary" href={SITE.phoneHref}><Phone aria-hidden="true" /> Ask AYMS Directly</a>} />
      <section className="policy-guide">
        <div className="site-shell policy-guide__grid">
          <div><div className="eyebrow">Questions to ask</div><h2>If a payment plan is available, understand the whole cost.</h2></div>
          <ol>
            {[
              ['Provider', 'Who provides the financing, and where can you review that company’s disclosures?'],
              ['Total', 'What are the amount financed, annual percentage rate, fees, term, monthly payment, and total of payments?'],
              ['Timing', 'When are deposits, progress payments, and final payment due under the project contract?'],
              ['Changes', 'How are scope changes, cancellations, delays, or early payoff handled?'],
              ['Alternatives', 'Is there a different installed price or deposit structure when financing is not used?'],
            ].map(([title, body], index) => <li key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}
          </ol>
        </div>
      </section>
    </>
  );
}

export function Warranty() {
  return (
    <>
      <SEO title="Fence Warranty Questions | AYMS Fence" description="Understand the workmanship and product-warranty questions to settle in writing before an AYMS fence project begins." />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Warranty' }]} />
      <PageLead eyebrow="Coverage questions" title="A warranty is only useful when the terms are written." body="Detailed AYMS workmanship and manufacturer warranty terms were not published on the public pages reviewed for this site. Request the current project-specific documents before signing and keep them with the final proposal." actions={<Link className="btn-primary" to="/contact/">Request Current Terms <ArrowRight aria-hidden="true" /></Link>} />
      <section className="warranty-map">
        <div className="site-shell warranty-map__grid">
          <article><ShieldCheck aria-hidden="true" /><div><div className="eyebrow">Workmanship</div><h2>Installer coverage</h2><p>Ask which installation issues are covered, for how long, what is excluded, how a claim is opened, and what access AYMS needs to inspect the work.</p></div></article>
          <article><FileText aria-hidden="true" /><div><div className="eyebrow">Product</div><h2>Manufacturer coverage</h2><p>Material warranties can differ by product, coating, finish, use, and maintenance. Ask for the exact manufacturer document tied to the specified product.</p></div></article>
          <article><Ruler aria-hidden="true" /><div><div className="eyebrow">Property</div><h2>Site exclusions</h2><p>Clarify treatment of soil movement, drainage, storms, impact, vegetation, corrosion exposure, alterations, and damage by other trades or property occupants.</p></div></article>
        </div>
      </section>
      <CTAStrip title="Put the coverage beside the scope." body="The written proposal should identify the fence system, installation scope, payment terms, workmanship coverage, and product documents that apply." />
    </>
  );
}

export function Process() {
  const rowsScope = useReveal<HTMLDivElement>('.process-page__rows > article');
  const steps = [
    ['Send the project brief', 'Share the property location, what the fence needs to do, material ideas, approximate run, gates, access, and photos.'],
    ['Walk and measure the site', 'Confirm the intended line, grade, corners, gates, removal, access, utilities, property questions, and any approval constraints.'],
    ['Review the written scope', 'Check the material system, measurements, exclusions, cleanup, timing, payment terms, coverage, and how changes are approved.'],
    ['Install and walk the line', 'Keep access clear, review gate operation and cleanup, then retain the final scope and coverage documents for your records.'],
  ];
  return (
    <>
      <SEO title="AYMS Fence Project Process | Request to Walk-Through" description="A four-stage fence process: send the brief, walk and measure the property, review the written scope, then install and inspect the finished line." />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Process' }]} />
      <PageLead eyebrow="Project sequence" title="Four handoffs. Each one should make the scope clearer." body="The exact schedule depends on the property, material availability, approvals, and confirmed proposal. This is the practical sequence from first request to final walk-through." />
      <section className="process-page">
        <div className="site-shell process-page__rows" ref={rowsScope}>
          {steps.map(([title, body], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h2>{title}</h2><p>{body}</p></div>{index < steps.length - 1 ? <ArrowRight aria-hidden="true" /> : <CheckCircle2 aria-hidden="true" />}</article>)}
        </div>
      </section>
      <CTAStrip title="Start with the details you already have." body="You do not need a perfect measurement. A location, material idea, gate count, access note, and a few clear photos are enough to begin." />
    </>
  );
}

function LegalPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <>
      <SEO title={`${title} | AYMS Fence`} description={description} />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
      <article className="legal-page site-shell">
        <div className="eyebrow">Website information</div>
        <h1>{title}</h1>
        <p className="legal-page__updated">Current website statement · August 23, 2026</p>
        <div className="legal-page__body">{children}</div>
      </article>
    </>
  );
}

export function Privacy() {
  return (
    <LegalPage title="Privacy Policy" description="How this AYMS Fence website handles information when you call, email, use the estimate form, or follow an external link.">
      <section><h2>Information you choose to provide</h2><p>The estimate form asks for contact and project details. When no secure lead endpoint is configured, the page opens a prefilled message in your email application and explicitly tells you that nothing has been sent until you press Send. When a lead endpoint is configured, the page confirms whether it accepted the request.</p></section>
      <section><h2>Direct contact</h2><p>Phone calls, text or carrier data, and email are handled by the relevant phone or email provider and by AYMS once received. Do not send payment-card numbers or other sensitive credentials through the website form.</p></section>
      <section><h2>External destinations</h2><p>Links to maps, current reviews, or source articles open services operated by other organizations. Their privacy terms apply when you use them.</p></section>
      <section><h2>Questions and corrections</h2><p>To ask how a submitted inquiry is being handled or to request a correction, email <a href={SITE.emailHref}>{SITE.email}</a> or call <a href={SITE.phoneHref}>{SITE.phone}</a>.</p></section>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage title="Website Terms" description="Terms for using AYMS Fence planning content, estimate requests, public project imagery, and external links.">
      <section><h2>Planning information, not a proposal</h2><p>Website content is general information. It is not a property survey, permit or code determination, product specification, price, installation schedule, warranty, financing offer, or binding scope of work.</p></section>
      <section><h2>Confirm the property-specific scope</h2><p>Material availability, service coverage, measurements, utilities, ownership lines, HOA rules, permits, pool requirements, access, payment, and warranty terms must be confirmed for the address and recorded in the final written agreement.</p></section>
      <section><h2>Images and public records</h2><p>Project imagery presented here is labeled as public-gallery material unless AYMS has supplied a verified case record. Do not infer measurements, customer identity, dates, or performance claims from a photograph.</p></section>
      <section><h2>External links</h2><p>External websites are provided for convenience and may change without notice. AYMS does not control their availability or content.</p></section>
    </LegalPage>
  );
}

export function Accessibility() {
  return (
    <LegalPage title="Accessibility Statement" description="Accessibility features and contact alternatives for the AYMS Fence website.">
      <section><h2>How the site is built</h2><p>The site uses semantic headings and landmarks, visible keyboard focus, labelled form controls, descriptive links, alternative text, responsive layouts, reduced-motion support, and keyboard-operable navigation and dialogs.</p></section>
      <section><h2>Contact alternatives</h2><p>If a page, form, or interaction is difficult to use, call <a href={SITE.phoneHref}>{SITE.phone}</a> or email <a href={SITE.emailHref}>{SITE.email}</a>. Include the page address and a short description of the problem so it can be reproduced.</p></section>
      <section><h2>Ongoing review</h2><p>Accessibility depends on design, code, content, devices, and assistive technology. The site should be retested whenever navigation, forms, media, or third-party services change.</p></section>
    </LegalPage>
  );
}

type SitemapGroup = { title: string; links: Array<{ label: string; to: string }> };

export function Sitemap() {
  const groups: SitemapGroup[] = [
    { title: 'Start here', links: [
      { label: 'Home', to: '/' }, { label: 'Services', to: '/services/' }, { label: 'Fence Types', to: '/fence-types/' }, { label: 'Service Areas', to: '/service-areas/' }, { label: 'Projects', to: '/projects/' }, { label: 'Fence Cost', to: '/fence-cost/' }, { label: 'Compare', to: '/compare/' }, { label: 'Resources', to: '/resources/' },
    ] },
    { title: 'Fence types', links: FENCE_TYPES.map((item) => ({ label: item.name, to: `/fence-types/${item.slug}/` })) },
    { title: 'Services', links: SERVICES.map((item) => ({ label: item.name, to: `/services/${item.slug}/` })) },
    { title: 'Service areas', links: SERVICE_AREAS.map((item) => ({ label: `${item.name}, TX`, to: `/service-areas/${item.slug}/` })) },
    { title: 'Projects', links: PROJECTS.map((item) => ({ label: item.title, to: `/projects/${item.slug}/` })) },
    { title: 'Resource categories', links: RESOURCE_CATEGORIES.map((item) => ({ label: item.name, to: `/resources/${item.slug}/` })) },
    { title: 'Articles', links: BLOG_POSTS.map((item) => ({ label: item.title, to: `/resources/${item.slug}/` })) },
    { title: 'Comparisons', links: COMPARE_PAGES.map((item) => ({ label: item.title, to: `/compare/${item.slug}/` })) },
    { title: 'Company and support', links: [
      { label: 'About', to: '/about/' }, { label: 'Reviews', to: '/reviews/' }, { label: 'Our Process', to: '/our-process/' }, { label: 'Warranty Questions', to: '/warranty/' }, { label: 'Payment & Financing Questions', to: '/financing/' }, { label: 'Fence Supply Planning', to: '/fence-supplies/' }, { label: 'Ask AYMS', to: '/ask-ayms/' }, { label: 'Request Estimate', to: '/request-estimate/' }, { label: 'Contact', to: '/contact/' }, { label: 'Privacy Policy', to: '/privacy-policy/' }, { label: 'Website Terms', to: '/terms/' }, { label: 'Accessibility', to: '/accessibility/' },
    ] },
  ];
  return (
    <>
      <SEO title="Website Sitemap | AYMS Fence" description="Every AYMS Fence service, material, service area, project, guide, comparison, company, and support page in one accessible directory." />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Sitemap' }]} />
      <PageLead eyebrow="Complete directory" title="Every published route, in one place." body="This is the human-readable counterpart to the XML sitemap. Every link below has its own destination rather than a homepage anchor or hidden modal." />
      <section className="sitemap-page">
        <div className="site-shell sitemap-page__grid">
          {groups.map((group) => <section key={group.title}><h2>{group.title}</h2><ul>{group.links.map((link) => <li key={link.to}><Link to={link.to}>{link.label}<ArrowRight aria-hidden="true" /></Link></li>)}</ul></section>)}
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <SEO title="Page Not Found | AYMS Fence" description="The requested AYMS Fence page could not be found. Use the sitemap, browse services, or contact the team." />
      <section className="not-found site-shell">
        <Search aria-hidden="true" />
        <div className="eyebrow">404 / route not found</div>
        <h1>That fence line ends here.</h1>
        <p>The address may have changed. Use the complete sitemap, return home, or call AYMS directly.</p>
        <div><Link className="btn-primary" to="/sitemap/">Open Sitemap <ArrowRight aria-hidden="true" /></Link><Link className="btn-secondary" to="/">Return Home</Link><a className="btn-secondary" href={SITE.phoneHref}><Phone aria-hidden="true" /> {SITE.phone}</a></div>
      </section>
    </>
  );
}
