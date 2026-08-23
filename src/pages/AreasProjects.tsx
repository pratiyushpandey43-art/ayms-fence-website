import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Phone, Ruler } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { FENCE_TYPES, PROJECTS, SERVICE_AREAS, SITE, getCity, getProject } from '../data/site';
import { Breadcrumbs, CTAStrip, SEO } from '../components/Layout';
import { ServiceAreaChecker } from '../components/ServiceAreaChecker';
import { EASE, ensureGsapRegistered, prefersReducedMotion } from '../animation/gsapConfig';
import { useReveal } from '../animation/useReveal';
import { NotFound } from './Misc';

/**
 * Fade-in for a real Google Maps embed (opacity only, never clip-path or
 * transform — the same lesson as useImageReveal.ts: these maps sit next to
 * an overlapping figcaption/frame border, and clip-path/transform would
 * risk the same axe stacking-context ambiguity found and fixed there).
 */
function useMapReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return;
    ensureGsapRegistered();

    gsap.fromTo(
      ref.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.8,
        ease: EASE,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', toggleActions: 'play none none none' },
      },
    );
  }, { scope: ref });

  return ref;
}

function GoogleMap({ query, label }: { query: string; label: string }) {
  const mapRef = useMapReveal<HTMLIFrameElement>();
  return (
    <iframe
      ref={mapRef}
      src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
      title={label}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

export function ServiceAreas() {
  const directoryScope = useReveal<HTMLDivElement>('.area-directory__item');
  const heroCopyScope = useReveal<HTMLDivElement>(':scope > *', { stagger: 0.08 });

  return (
    <>
      <SEO
        title="AYMS Fence Service Areas | Greater Houston & Katy"
        description="Check AYMS Fence's published Greater Houston service-area list, use the ZIP checker, and open dedicated pages for Houston, Katy, Sugar Land, Pearland, Cypress, and nearby cities."
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Service Areas' }]} />

      <section className="area-hub-hero">
        <div className="site-shell area-hub-hero__grid">
          <div ref={heroCopyScope}>
            <div className="eyebrow">Published service area</div>
            <h1>Greater Houston is a big job site. Start with your ZIP.</h1>
            <p>AYMS publicly lists the fourteen cities below. The checker gives a quick match; the team confirms the exact address, access, and project type.</p>
          </div>
          <ServiceAreaChecker />
        </div>
      </section>

      <section className="area-hub-map">
        <div className="site-shell">
          <figure className="area-hub-map__frame">
            <GoogleMap query="Greater Houston, TX" label="Map of the Greater Houston, TX published service area" />
          </figure>
        </div>
      </section>

      <section className="area-directory">
        <div className="site-shell">
          <div className="section-heading">
            <div className="eyebrow">City pages</div>
            <h2>Open the planning notes for your area.</h2>
            <p>Each page focuses on local property conditions and the questions worth answering before an estimate.</p>
          </div>
          <div className="area-directory__grid" ref={directoryScope}>
            {SERVICE_AREAS.map((city, index) => (
              <Link key={city.slug} to={`/service-areas/${city.slug}/`} className="area-directory__item">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{city.name}, TX</h3><p>{city.blurb}</p></div>
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip title="Outside the quick lookup?" body="The published list is not a street-by-street boundary. Send the property ZIP or call AYMS for a direct service-area answer." />
    </>
  );
}

export function CityPage() {
  const { slug = '' } = useParams();
  const city = getCity(slug);
  const heroCopyScope = useReveal<HTMLDivElement>(':scope > *', { stagger: 0.08 });
  if (!city) return <NotFound />;
  const cityIndex = SERVICE_AREAS.findIndex((item) => item.slug === city.slug);
  const layout = ['bayou-grid', 'prairie-line', 'urban-lot', 'woodland-edge'][cityIndex % 4];

  const planning = {
    character: city.blurb,
    questions: city.planningPoints.map((point) => `${point.label}: ${point.detail}`),
  };

  return (
    <>
      <SEO
        title={`Fence Installation & Repair in ${city.name}, TX | AYMS Fence`}
        description={`Plan a fence project in ${city.name}, Texas with AYMS Fence. Review local property considerations, available materials, services, and next steps for an on-site estimate.`}
      />
      <Breadcrumbs items={[
        { label: 'Home', to: '/' },
        { label: 'Service Areas', to: '/service-areas/' },
        { label: `${city.name}, TX` },
      ]} />

      <article className={`city-page city-page--${layout}`} data-layout={layout}>
      <section className="city-hero">
        <div className="site-shell city-hero__grid">
          <div ref={heroCopyScope}>
            <div className="eyebrow"><MapPin aria-hidden="true" /> {city.name}, Texas</div>
            <h1>Fence installation and repair in {city.name}.</h1>
            <p>{city.blurb}</p>
            <div className="city-hero__actions">
              <Link to="/request-estimate/" className="btn-primary">Request a {city.name} Estimate <ArrowRight aria-hidden="true" /></Link>
              <a href={SITE.phoneHref} className="btn-secondary"><Phone aria-hidden="true" /> {SITE.phone}</a>
            </div>
          </div>
          <AreaSketch city={city.name} slug={slug} />
        </div>
      </section>

      <section className="city-planning">
        <div className="site-shell city-planning__grid">
          <div>
            <div className="eyebrow">Local planning note</div>
            <h2>What changes the fence plan in {city.name}.</h2>
            <p>{planning.character}</p>
          </div>
          <div className="city-question-list">
            <h3>Bring these answers to the site walk</h3>
            {planning.questions.map((question, index) => (
              <div key={question}><span>0{index + 1}</span><p>{question}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="city-services">
        <div className="site-shell">
          <div className="section-heading">
            <div className="eyebrow">Material routes</div>
            <h2>Fence systems AYMS publishes for Greater Houston.</h2>
            <p>Material availability and suitability are confirmed for the specific property during the estimate.</p>
          </div>
          <div className="city-materials">
            {FENCE_TYPES.map((fence, index) => (
              <Link key={fence.slug} to={`/fence-types/${fence.slug}/`}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{fence.name}</h3><p>{fence.shortTagline}</p></div>
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="city-next-step">
        <div className="site-shell city-next-step__grid">
          <Ruler aria-hidden="true" />
          <div><div className="eyebrow">Estimate prep</div><h2>For a useful {city.name} estimate, share the line and the access.</h2></div>
          <ul>
            <li><CheckCircle2 aria-hidden="true" /> Property address or ZIP</li>
            <li><CheckCircle2 aria-hidden="true" /> Rough length and preferred height</li>
            <li><CheckCircle2 aria-hidden="true" /> Existing-fence condition</li>
            <li><CheckCircle2 aria-hidden="true" /> Walk and driveway gate needs</li>
          </ul>
        </div>
      </section>
      </article>

      <CTAStrip title={`Discuss a fence in ${city.name}.`} body="AYMS will confirm the address, material options, site conditions, and the next available estimate step directly." />
    </>
  );
}

function AreaSketch({ city }: { city: string; slug: string }) {
  return (
    <figure className="area-sketch">
      <GoogleMap query={`${city}, TX`} label={`Map of ${city}, Texas service area`} />
      <figcaption><span>GREATER HOUSTON / SERVICE AREA</span><strong>{city}, TX</strong></figcaption>
    </figure>
  );
}

export function ProjectsHub() {
  const ledgerScope = useReveal<HTMLDivElement>('.project-ledger__item');

  return (
    <>
      <SEO
        title="Published Fence Gallery References | AYMS Fence"
        description="Browse exact wrought-iron and barbed-wire images published in the AYMS public gallery, with clear provenance limits and related planning routes."
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Projects' }]} />

      <section className="projects-hero">
        <div className="site-shell projects-hero__grid">
          <div><div className="eyebrow">Public-site references</div><h1>Published fence imagery, with the limits left visible.</h1></div>
          <p>Each record uses an exact image from the AYMS public gallery. The gallery does not identify the property, customer, dimensions, date, photographer, or ownership, so these pages remain visual references—not invented Houston case studies.</p>
        </div>
      </section>

      <section className="project-ledger">
        <div className="site-shell" ref={ledgerScope}>
          {PROJECTS.map((project, index) => (
            <Link key={project.slug} to={`/projects/${project.slug}/`} className="project-ledger__item">
              <div className="project-ledger__number">REFERENCE {project.number}</div>
              <img src={project.hero} width="1200" height="900" alt={project.title} loading={index === 0 ? 'eager' : 'lazy'} />
              <div className="project-ledger__copy">
                <div className="eyebrow">{project.type} / {project.city}</div>
                <h2>{project.title}</h2>
                <p>{project.problem}</p>
                <span>Open gallery reference <ArrowRight aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTAStrip title="Planning something similar?" body="Use the gallery record as a visual reference, then let AYMS confirm material, layout, measurements, access, and pricing for your property." />
    </>
  );
}

export function ProjectPage() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;
  const fenceType = FENCE_TYPES.find((fence) => fence.slug === project.typeSlug);

  return (
    <>
      <SEO
        title={`${project.title} | AYMS Fence Gallery Record`}
        description={`${project.title}, a source-qualified public AYMS Fence gallery record for a ${project.type.toLowerCase()} application.`}
      />
      <Breadcrumbs items={[
        { label: 'Home', to: '/' },
        { label: 'Projects', to: '/projects/' },
        { label: project.title },
      ]} />

      <article className="project-record">
        <header className="site-shell project-record__header">
          <div>
            <div className="project-number">REFERENCE {project.number} / AYMS PUBLIC SITE</div>
            <h1>{project.title}</h1>
          </div>
          <dl>
            <div><dt>{project.citySlug ? 'Published area' : 'Location'}</dt><dd>{project.city}</dd></div>
            <div><dt>Application</dt><dd>{project.type}</dd></div>
            <div><dt>Source status</dt><dd>{project.sourceStatus === 'public-gallery-image' ? 'Exact image in AYMS public gallery' : 'Caption on AYMS public site'}</dd></div>
          </dl>
        </header>

        <figure className="site-shell project-record__media">
          <img src={project.hero} width="1600" height="1100" alt={project.title} />
          <figcaption>Exact file published in the AYMS gallery; ownership and project identity have not been independently verified.</figcaption>
        </figure>

        {project.galleryImages?.length ? (
          <section className="site-shell project-record__gallery" aria-label="Additional images from the same public gallery label">
            {project.galleryImages.map((image, index) => (
              <figure key={image}>
                <img src={image} width="900" height="900" alt={`Additional ${project.type.toLowerCase()} image ${index + 1} published in the AYMS gallery`} loading="lazy" />
                <figcaption>AYMS public gallery reference {String(index + 2).padStart(2, '0')} / identity unverified</figcaption>
              </figure>
            ))}
          </section>
        ) : null}

        <div className="site-shell project-record__body">
          <div>
            <section>
              <div className="eyebrow">What the record shows</div>
              <h2>Visible application and context.</h2>
              <p>{project.problem}</p>
            </section>
            <section>
              <div className="eyebrow">Planning a similar fence</div>
              <h2>Questions to settle on your property.</h2>
              <p>{project.solution}</p>
            </section>
          </div>
          <aside>
            <div className="eyebrow">Observable / source-safe details</div>
            <ul>{project.specs.map((spec) => <li key={spec}><CheckCircle2 aria-hidden="true" /> {spec}</li>)}</ul>
            {fenceType ? <Link to={`/fence-types/${fenceType.slug}/`} className="editorial-link">Explore {fenceType.name} <ArrowRight aria-hidden="true" /></Link> : null}
            <Link to="/request-estimate/" className="btn-primary">Request a Similar Estimate</Link>
            <a href={SITE.phoneHref} className="btn-secondary"><Phone aria-hidden="true" /> {SITE.phone}</a>
          </aside>
        </div>
      </article>

      <CTAStrip title="Use the photo as a starting point, not a quote." body="AYMS will measure your line and confirm the material, structure, gates, and site conditions for your own property." />
    </>
  );
}
