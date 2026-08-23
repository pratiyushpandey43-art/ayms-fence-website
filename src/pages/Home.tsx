import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { BLOG_POSTS, FENCE_TYPES, PROJECTS, SERVICES, SITE } from '../data/site';
import { CTAStrip, SEO, TrustBar } from '../components/Layout';
import { EASE, ensureGsapRegistered, prefersReducedMotion } from '../animation/gsapConfig';
import { useImageReveal } from '../animation/useImageReveal';
import { useReveal } from '../animation/useReveal';
import { useCardReveal } from '../animation/useCardReveal';
import { useScrollStory } from '../animation/useScrollStory';

const FIELD_NOTE_STEPS = [
  ['01', 'Walk the property', 'Confirm the fence line, access, grade changes, gates, and what the boundary needs to accomplish.'],
  ['02', 'Specify the system', 'Match material, height, hardware, and layout to privacy, security, pool, pet, residential, or commercial use.'],
  ['03', 'Install and align', 'Set the structure, keep the run straight, fit the gates, and check the details that affect day-to-day use.'],
  ['04', 'Review the work', 'Walk the finished fence, test access points, discuss care, and keep the AYMS contact information close.'],
] as const;

const FIELD_NOTE_STEP_IMAGES = [
  '/hero-home.jpg',
  '/images/services/installation.jpg',
  '/images/services/replacement.jpg',
  '/images/ayms/gallery-wrought-iron.jpg',
];

function useHeroIntro() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !scope.current) return;

      const lines = gsap.utils.toArray<HTMLElement>('.home-hero__copy h1 .line-mask > span', scope.current);
      const eyebrow = scope.current.querySelector('.home-hero__copy .eyebrow');
      const paragraph = scope.current.querySelector('.home-hero__copy > p');
      const actions = scope.current.querySelector('.home-hero__actions');
      const phone = scope.current.querySelector('.home-hero__phone');

      // Transform-only, no opacity: a fading eyebrow/paragraph/button genuinely
      // has reduced text contrast for the fraction of a second it's partially
      // transparent (axe correctly measures the rendered color, not the final
      // one) — see useReveal.ts for the full explanation. A position-only
      // rise keeps every element at full contrast throughout.
      gsap.set([eyebrow, paragraph, actions, phone], { y: 10 });
      gsap.set(lines, { yPercent: 105 });

      const tl = gsap.timeline({ defaults: { ease: EASE } });
      tl.to(eyebrow, { y: 0, duration: 0.5 })
        .to(lines, { yPercent: 0, duration: 0.7, stagger: 0.1 }, '-=0.25')
        .to(paragraph, { y: 0, duration: 0.6 }, '-=0.35')
        .to(actions, { y: 0, duration: 0.5 }, '-=0.35')
        .to(phone, { y: 0, duration: 0.5 }, '-=0.3');
    },
    { scope },
  );

  return scope;
}

function useAreaMapReveal() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !scope.current) return;
      ensureGsapRegistered();

      const rings = gsap.utils.toArray<HTMLElement>('.map-ring', scope.current);
      const rest = gsap.utils.toArray<HTMLElement>('.map-pin, .map-label', scope.current);

      gsap.set(rings, { opacity: 0, scale: 0.9, transformOrigin: 'center center' });
      gsap.set(rest, { opacity: 0, y: 10 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: scope.current, start: 'top 80%', toggleActions: 'play none none none' },
      });
      tl.to(rings, { opacity: 1, scale: 1, duration: 0.7, ease: EASE, stagger: 0.1 })
        .to(rest, { opacity: 1, y: 0, duration: 0.5, ease: EASE, stagger: 0.08 }, '-=0.3');
    },
    { scope },
  );

  return scope;
}

export default function Home() {
  const heroScope = useHeroIntro();
  const heroImageRef = useImageReveal<HTMLImageElement>({ duration: 1 });
  const materialScope = useCardReveal<HTMLDivElement>('.material-entry');
  const serviceIndexScope = useReveal<HTMLOListElement>('.service-index li');
  const projectPreviewScope = useCardReveal<HTMLDivElement>('.project-preview__grid .project-preview__item');
  const areaMapScope = useAreaMapReveal();
  const areasCopyScope = useReveal<HTMLDivElement>(':scope > *', { stagger: 0.08 });
  const resourceScope = useReveal<HTMLDivElement>('.resource-row');
  const assistantScope = useReveal<HTMLDivElement>('.assistant-intro__grid > *', { stagger: 0.08 });
  const proofScope = useReveal<HTMLDivElement>('.home-proof__grid > div', { stagger: 0.08 });
  const fieldNotesScope = useScrollStory();

  return (
    <>
      <SEO
        title="Fence Installation in Houston & Katy, TX | AYMS Fence"
        description="AYMS Fence installs and repairs wood, aluminum, metal, wrought iron, chain-link, and barbed-wire fencing for homes and businesses across Greater Houston."
      />

      <section className="home-hero" ref={heroScope}>
        <div className="site-shell home-hero__grid">
          <div className="home-hero__copy">
            <div className="eyebrow">Greater Houston fencing</div>
            <h1>
              <span className="line-mask"><span>Houston fences,</span></span>
              <span className="line-mask"><span>built for Houston ground.</span></span>
            </h1>
            <p>
              Wood, aluminum, metal, wrought iron, chain-link, and barbed-wire fencing installed and repaired for homes and businesses across Greater Houston.
            </p>
            <div className="home-hero__actions">
              <Link to="/request-estimate/" className="btn-primary">Get a Free Estimate <ArrowRight aria-hidden="true" /></Link>
              <Link to="/projects/" className="btn-secondary">See Public Gallery References</Link>
            </div>
            <a href={SITE.phoneHref} className="home-hero__phone"><Phone aria-hidden="true" /> Prefer to talk? Call {SITE.phone}</a>
          </div>

          <figure className="home-hero__media">
            <img
              ref={heroImageRef}
              src="/hero-home.jpg"
              width="1728"
              height="1152"
              alt="Horizontal wood fence around a residential property"
              fetchPriority="high"
            />
            <figcaption>
              <span>RESIDENTIAL FENCE / VISUAL REFERENCE</span>
              <strong>Horizontal wood boundary</strong>
            </figcaption>
          </figure>
        </div>
      </section>

      <TrustBar />

      <section className="home-materials">
        <div className="site-shell">
          <div className="home-section-intro">
            <div>
              <div className="eyebrow">Fence types</div>
              <h2>Choose by what the fence needs to do.</h2>
            </div>
            <p>
              Privacy, pool separation, a clear commercial perimeter, or an open ornamental boundary all call for different materials. Start with the job—not a sales pitch.
            </p>
          </div>

          <div className="material-ledger" ref={materialScope}>
            {FENCE_TYPES.map((fence, index) => (
              <Link key={fence.slug} to={`/fence-types/${fence.slug}/`} className={`material-entry material-entry--${(index % 3) + 1}`}>
                <div className="material-entry__image">
                  <img
                    src={fence.hero}
                    width="900"
                    height="675"
                    alt={`${fence.name} example`}
                    loading={index < 2 ? 'eager' : 'lazy'}
                  />
                </div>
                <div className="material-entry__caption">
                  <span>FT / {String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{fence.name}</h3>
                    <p>{fence.shortTagline}</p>
                  </div>
                  <ArrowRight aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
          <Link to="/fence-types/" className="editorial-link">Compare all fence types <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="field-notes" ref={fieldNotesScope}>
        <div className="site-shell field-notes__grid">
          <div className="field-notes__content">
            <div className="field-notes__statement">
              <div className="eyebrow eyebrow--cedar">Built for Houston</div>
              <h2>A good fence is mostly the work you stop noticing.</h2>
              <p>Straight lines. Posts that stay put. Gates that close cleanly. Materials chosen for the exposure. A job site left usable when the crew is done.</p>
              <Link to="/our-process/" className="editorial-link editorial-link--light">See the installation process <ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className="field-notes__list">
              <span className="field-notes__list-progress" aria-hidden="true" />
              {FIELD_NOTE_STEPS.map(([number, title, body], index) => (
                <div key={number} className="field-note">
                  <span>{number}</span>
                  <div>
                    <img src={FIELD_NOTE_STEP_IMAGES[index]} alt="" className="field-note__image" loading="lazy" />
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="field-notes__visual" aria-hidden="true">
            {FIELD_NOTE_STEP_IMAGES.map((src) => (
              <img key={src} src={src} alt="" className="field-notes__visual-image" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className="home-services">
        <div className="site-shell home-services__grid">
          <div className="home-services__intro">
            <div className="eyebrow">Services</div>
            <h2>New fence, damaged fence, gate problem—we start with the condition on site.</h2>
            <p>AYMS publishes residential and commercial fencing, new installations, repairs, replacements, and gate work. Each service has a dedicated page with the relevant materials and planning factors.</p>
            <Link to="/services/" className="btn-secondary">See All Services</Link>
          </div>
          <ol className="service-index" ref={serviceIndexScope}>
            {SERVICES.map((service, index) => (
              <li key={service.slug}>
                <Link to={`/services/${service.slug}/`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{service.name}</h3><p>{service.subhead}</p></div>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {PROJECTS.length > 0 ? (
        <section className="project-preview">
          <div className="site-shell">
            <div className="home-section-intro home-section-intro--compact">
              <div>
                <div className="eyebrow">Public gallery records</div>
                <h2>Look at the fence, then read the details we can verify.</h2>
              </div>
              <p>Project pages use the public AYMS gallery and avoid invented measurements, customer stories, or locations when the source does not provide them.</p>
            </div>
            <div className="project-preview__grid" ref={projectPreviewScope}>
              {PROJECTS.slice(0, 3).map((project, index) => (
                <Link key={project.slug} to={`/projects/${project.slug}/`} className="project-preview__item">
                  <img src={project.hero} width="1000" height="750" alt={project.title} loading="lazy" />
                  <div className="project-preview__meta">
                    <span>REFERENCE {project.number}</span>
                    <h3>{project.title}</h3>
                    <p><MapPin aria-hidden="true" /> {project.city}</p>
                  </div>
                  <span className="project-preview__arrow" aria-hidden="true">0{index + 1} →</span>
                </Link>
              ))}
            </div>
            <Link to="/projects/" className="editorial-link">Open all public gallery references <ArrowRight aria-hidden="true" /></Link>
          </div>
        </section>
      ) : null}

      <section className="home-areas">
        <div className="site-shell home-areas__grid">
          <div ref={areasCopyScope}>
            <div className="eyebrow eyebrow--cedar">Service areas</div>
            <h2>Houston, Katy, and the surrounding published service area.</h2>
            <p>Use the service-area checker for a quick first pass, then let AYMS confirm the exact address and project scope.</p>
            <div className="home-areas__actions">
              <Link to="/service-areas/" className="btn-primary">Check Your Area</Link>
              <a href={SITE.phoneHref} className="btn-secondary btn-secondary--light"><Phone aria-hidden="true" /> Call AYMS</a>
            </div>
          </div>
          <div className="home-areas__map" aria-hidden="true" ref={areaMapScope}>
            <span className="map-ring map-ring--1" />
            <span className="map-ring map-ring--2" />
            <span className="map-ring map-ring--3" />
            <span className="map-pin"><MapPin /><strong>Houston</strong></span>
            <span className="map-label map-label--katy">Katy</span>
            <span className="map-label map-label--sugar-land">Sugar Land</span>
            <span className="map-label map-label--woodlands">The Woodlands</span>
          </div>
        </div>
      </section>

      <section className="home-resources">
        <div className="site-shell">
          <div className="home-section-intro home-section-intro--compact">
            <div>
              <div className="eyebrow">Planning desk</div>
              <h2>Useful reading before anyone sets a post.</h2>
            </div>
            <Link to="/resources/" className="editorial-link">All resources <ArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="resource-list" ref={resourceScope}>
            {BLOG_POSTS.slice(0, 3).map((post, index) => (
              <Link key={post.slug} to={`/resources/${post.slug}/`} className="resource-row">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><div className="eyebrow">{post.category}</div><h3>{post.title}</h3><p>{post.excerpt}</p></div>
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="assistant-intro">
        <div className="site-shell assistant-intro__grid" ref={assistantScope}>
          <MessageCircle aria-hidden="true" />
          <div><div className="eyebrow">Ask AYMS</div><h2>Sort out material, service, and area questions before you call.</h2></div>
          <p>The on-site assistant uses the same published service and material information as the website. It can help organize an estimate request, but scheduling and final pricing still come from the AYMS team.</p>
          <Link to="/ask-ayms/" className="btn-secondary">Open Ask AYMS</Link>
        </div>
      </section>

      <section className="home-proof">
        <div className="site-shell home-proof__grid" ref={proofScope}>
          {[
            '15+ years experience published by AYMS',
            'Licensed and insured claim published by AYMS',
            'Residential and commercial work',
            'Fence repair and storm-damage assessment are published services',
          ].map((item) => <div key={item}><CheckCircle2 aria-hidden="true" /><span>{item}</span></div>)}
        </div>
      </section>

      <CTAStrip
        title="Tell AYMS what the fence needs to do."
        body="Share the property, preferred material if you have one, the rough fence line, gate needs, and timing. AYMS can then confirm the service area and next step."
      />
    </>
  );
}
