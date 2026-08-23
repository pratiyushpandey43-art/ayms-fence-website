import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, Ruler } from 'lucide-react';
import { FENCE_TYPES, SERVICES, SITE, getFenceType, getService } from '../data/site';
import { Breadcrumbs, CTAStrip, SEO } from '../components/Layout';
import { useImageReveal } from '../animation/useImageReveal';
import { useReveal } from '../animation/useReveal';
import { NotFound } from './Misc';

export function ServicesHub() {
  const core = SERVICES.filter((service) => service.category === 'Core Services');
  const customer = SERVICES.filter((service) => service.category === 'Customer Type');
  const needs = SERVICES.filter((service) => service.category === 'Need-Based');
  const coreScope = useReveal<HTMLDivElement>('.core-service-row');
  const audienceScope = useReveal<HTMLDivElement>('.audience-service');
  const needsScope = useReveal<HTMLDivElement>('.need-services__list > a');

  return (
    <>
      <SEO
        title="Fence Services in Houston & Katy | Install, Repair & Gates | AYMS"
        description="Explore AYMS Fence service pages for installation, repair, replacement, gates, residential, commercial, privacy, security, and pool fencing in Greater Houston."
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />

      <section className="services-hub-hero">
        <div className="site-shell services-hub-hero__grid">
          <div><div className="eyebrow">Service index</div><h1>Start with what is happening on the property.</h1></div>
          <p>A new boundary, a damaged run, an aging fence, or a gate that no longer works each needs a different site conversation. Every service below has its own planning page and next step.</p>
        </div>
      </section>

      <section className="core-services">
        <div className="site-shell">
          <div className="section-heading"><div className="eyebrow">Core services</div><h2>Install. Repair. Replace. Add the right gate.</h2></div>
          <div className="core-services__rows" ref={coreScope}>
            {core.map((service, index) => (
              <Link key={service.slug} to={`/services/${service.slug}/`} className="core-service-row">
                <span>0{index + 1}</span>
                <img src={service.cardImage} width="800" height="600" alt={`${service.name} planning reference`} loading={index === 0 ? 'eager' : 'lazy'} />
                <div><h3>{service.name}</h3><p>{service.subhead}</p></div>
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="audience-services">
        <div className="site-shell audience-services__grid" ref={audienceScope}>
          <div className="audience-services__intro"><div className="eyebrow">Property type</div><h2>Home boundaries and business perimeters are planned differently.</h2><p>Access, traffic, visibility, liability, material weight, security, and gate use change with the property.</p></div>
          {customer.map((service, index) => (
            <Link key={service.slug} to={`/services/${service.slug}/`} className={`audience-service audience-service--${index + 1}`}>
              <img src={service.cardImage} width="1000" height="750" alt={`${service.name} planning reference`} loading="lazy" />
              <div><span>{service.category}</span><h3>{service.name}</h3><p>{service.subhead}</p><strong>Open service page <ArrowRight aria-hidden="true" /></strong></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="need-services">
        <div className="site-shell need-services__grid">
          <div><div className="eyebrow">Plan by need</div><h2>Privacy, security, and pool separation.</h2><p>These pages begin with the job the fence must do, then connect to the material routes AYMS publishes.</p></div>
          <div className="need-services__list" ref={needsScope}>
            {needs.map((service, index) => (
              <Link key={service.slug} to={`/services/${service.slug}/`}>
                <span>0{index + 1}</span><div><h3>{service.name}</h3><p>{service.subhead}</p></div><ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip title="Not sure which service label fits?" body="Describe the current fence, the property, what has changed, and what the boundary needs to do. AYMS can route the request from there." />
    </>
  );
}

export function ServicePage() {
  const { slug = '' } = useParams();
  const service = getService(slug);
  const heroImageRef = useImageReveal<HTMLImageElement>();
  if (!service) return <NotFound />;
  const serviceIndex = SERVICES.findIndex((item) => item.slug === service.slug);
  const layout = ['field-note', 'split-ledger', 'workshop'][(serviceIndex + SERVICES.length) % 3];
  const relatedFences = (service.relatedFenceTypes ?? []).map((fenceSlug) => getFenceType(fenceSlug)).filter(Boolean) as typeof FENCE_TYPES;
  return (
    <>
      <SEO
        title={`${service.name} in Houston & Katy, TX | AYMS Fence`}
        description={`${service.headline} Review scope, material routes, cost factors, site questions, and the estimate next step for ${service.name.toLowerCase()} in Greater Houston.`}
      />
      <Breadcrumbs items={[
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/services/' },
        { label: service.name },
      ]} />
      <article className={`service-page service-page--${layout}`} data-layout={layout}>
        <header className="service-page__hero">
          <div className="site-shell service-page__hero-grid">
            <div>
              <div className="eyebrow">{service.category}</div>
              <h1>{service.headline}</h1>
              <p>{service.subhead}</p>
              <div className="service-page__actions"><Link to="/request-estimate/" className="btn-primary">Get a Free Estimate <ArrowRight aria-hidden="true" /></Link><a href={SITE.phoneHref} className="btn-secondary"><Phone aria-hidden="true" /> {SITE.phone}</a></div>
            </div>
            <figure><img ref={heroImageRef} src={service.heroImage} width="1500" height="1100" alt={`${service.name} visual reference`} fetchPriority="high" /><figcaption><span>SERVICE / {service.shortName.toUpperCase()}</span><strong>Greater Houston planning reference</strong></figcaption></figure>
          </div>
        </header>

        <section className="service-overview">
          <div className="site-shell service-overview__grid">
            <div><div className="eyebrow">Scope</div><h2>What this service is for.</h2><p>{service.body}</p></div>
            <aside><div className="eyebrow">Discuss during the estimate</div><ul>{service.bullets.map((item) => <li key={item}><CheckCircle2 aria-hidden="true" /> {item}</li>)}</ul></aside>
          </div>
        </section>

        <section className="service-site-walk">
          <div className="site-shell service-site-walk__grid">
            <div><div className="eyebrow">On-site questions</div><h2>A useful plan starts with the line, not the catalog.</h2></div>
            <ol>
              <li><span>01</span><div><h3>What is there now?</h3><p>Document existing fence, posts, gates, neighboring sections, utilities, landscaping, and access.</p></div></li>
              <li><span>02</span><div><h3>What must change?</h3><p>Clarify privacy, containment, visibility, security, appearance, repair, removal, or gate-use goals.</p></div></li>
              <li><span>03</span><div><h3>What controls the layout?</h3><p>Confirm property lines, association rules, pool requirements, drainage, slope, and day-to-day access.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="service-cost-factors">
          <div className="site-shell">
            <div className="section-heading"><div className="eyebrow">Estimate factors</div><h2>What changes the scope and price.</h2><p>AYMS does not publish a fixed public rate card. These are the inputs a property-specific estimate should resolve.</p></div>
            <div className="service-cost-factors__rows">{service.costFactors.map((factor, index) => <div key={factor}><span>{String(index + 1).padStart(2, '0')}</span><Ruler aria-hidden="true" /><p>{factor}</p></div>)}</div>
            <Link to="/fence-cost/" className="editorial-link">Read the complete fence-cost guide <ArrowRight aria-hidden="true" /></Link>
          </div>
        </section>

        {relatedFences.length > 0 ? (
          <section className="service-materials">
            <div className="site-shell">
              <div className="section-heading"><div className="eyebrow">Related fence systems</div><h2>Material routes connected to {service.shortName.toLowerCase()}.</h2></div>
              <div className="service-materials__grid">{relatedFences.map((fence) => <Link key={fence.slug} to={`/fence-types/${fence.slug}/`}><img src={fence.hero} width="900" height="675" alt={`${fence.name} planning reference`} loading="lazy" /><div><h3>{fence.name}</h3><p>{fence.shortTagline}</p><ArrowRight aria-hidden="true" /></div></Link>)}</div>
            </div>
          </section>
        ) : null}

        <section className="service-related">
          <div className="site-shell service-related__grid">
            <Link to="/our-process/"><span>Process</span><h3>How AYMS describes the project sequence</h3><ArrowRight aria-hidden="true" /></Link>
            <Link to="/service-areas/"><span>Location</span><h3>Check the published service area</h3><ArrowRight aria-hidden="true" /></Link>
            <Link to="/projects/"><span>Visual reference</span><h3>Browse the public gallery references</h3><ArrowRight aria-hidden="true" /></Link>
          </div>
        </section>
      </article>

      <CTAStrip title={`Talk through ${service.shortName.toLowerCase()} at your property.`} body="Send the address or ZIP, existing condition, rough length, gate needs, preferred material, and timing. AYMS will confirm the next step directly." />
    </>
  );
}
