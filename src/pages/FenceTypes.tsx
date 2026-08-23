import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, Ruler } from 'lucide-react';
import { FENCE_TYPES, SITE, getFenceType } from '../data/site';
import { Breadcrumbs, CTAStrip, SEO } from '../components/Layout';
import { useImageReveal } from '../animation/useImageReveal';
import { useReveal } from '../animation/useReveal';
import { NotFound } from './Misc';

export function FenceTypesHub() {
  const listScope = useReveal<HTMLDivElement>('.material-index__row');

  return (
    <>
      <SEO
        title="Fence Types | Wood, Aluminum, Metal, Iron & Chain Link | AYMS"
        description="Compare the six fence material families AYMS publishes for Greater Houston: wood, aluminum, metal, wrought iron, chain link, and barbed wire."
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Fence Types' }]} />

      <section className="material-hub-hero">
        <div className="site-shell material-hub-hero__grid">
          <div><div className="eyebrow">Material index</div><h1>Six fence families. Six different jobs.</h1></div>
          <p>AYMS publicly offers wood, aluminum, metal, wrought iron, chain link, and barbed wire. These pages focus on how each system looks, works, and should be discussed during an estimate.</p>
        </div>
      </section>

      <section className="material-index">
        <div className="site-shell material-index__list" ref={listScope}>
          {FENCE_TYPES.map((fence, index) => (
            <Link key={fence.slug} to={`/fence-types/${fence.slug}/`} className="material-index__row">
              <span>FT / {String(index + 1).padStart(2, '0')}</span>
              <div className="material-index__media"><img src={fence.hero} width="960" height="720" alt={`${fence.name} planning reference`} loading={index === 0 ? 'eager' : 'lazy'} /></div>
              <div>
                <h2>{fence.name}</h2>
                <p>{fence.shortTagline}</p>
                <ul>{fence.bestFor.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <ArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="material-decision">
        <div className="site-shell material-decision__grid">
          <div><div className="eyebrow">A better first question</div><h2>What does the boundary need to do every day?</h2></div>
          <ol>
            <li><span>01</span><div><h3>Control the view</h3><p>Privacy and visual screening usually begin with wood or a purpose-built solid system.</p></div></li>
            <li><span>02</span><div><h3>Keep sight lines open</h3><p>Aluminum, iron, and chain link define space without closing off the property.</p></div></li>
            <li><span>03</span><div><h3>Manage access</h3><p>Gate width, traffic, hardware, slope, and daily use can matter as much as the fence material.</p></div></li>
            <li><span>04</span><div><h3>Address security</h3><p>Commercial mesh, metal systems, and legal barbed-wire applications require site-specific planning.</p></div></li>
          </ol>
        </div>
      </section>

      <CTAStrip title="Not sure which material fits?" body="Share the property type, privacy or security goal, preferred look, gate needs, and rough fence line. AYMS can narrow the options from there." />
    </>
  );
}

export function FenceTypePage() {
  const { slug = '' } = useParams();
  const fence = getFenceType(slug);
  const heroImageRef = useImageReveal<HTMLImageElement>();
  if (!fence) return <NotFound />;
  const fenceIndex = FENCE_TYPES.findIndex((item) => item.slug === fence.slug);
  const layout = ['material-ledger', 'open-frame', 'detail-study'][fenceIndex % 3];

  return (
    <>
      <SEO
        title={`${fence.name} Installation in Houston & Katy, TX | AYMS Fence`}
        description={`${fence.headline} Explore ${fence.shortName.toLowerCase()} styles, applications, planning factors, FAQs, and estimate steps for Greater Houston properties.`}
      />
      <Breadcrumbs items={[
        { label: 'Home', to: '/' },
        { label: 'Fence Types', to: '/fence-types/' },
        { label: fence.name },
      ]} />
      <article className={`material-page material-page--${layout}`} data-layout={layout}>
        <header className="material-page__hero">
          <div className="site-shell material-page__hero-grid">
            <div className="material-page__hero-copy">
              <div className="eyebrow">{fence.name} / Greater Houston</div>
              <h1>{fence.headline}</h1>
              <p>{fence.subhead}</p>
              <div className="material-page__actions">
                <Link to="/request-estimate/" className="btn-primary">Get a Free Estimate <ArrowRight aria-hidden="true" /></Link>
                <a href={SITE.phoneHref} className="btn-secondary"><Phone aria-hidden="true" /> {SITE.phone}</a>
              </div>
            </div>
            <figure>
              <img ref={heroImageRef} src={fence.hero} width="1600" height="1200" alt={`${fence.name} visual reference`} fetchPriority="high" />
              <figcaption><span>MATERIAL / {fence.shortName.toUpperCase()}</span><strong>{fence.shortTagline}</strong></figcaption>
            </figure>
          </div>
        </header>

        <section className="material-page__overview">
          <div className="site-shell material-page__overview-grid">
            <div><div className="eyebrow">Material overview</div><h2>Where {fence.shortName.toLowerCase()} earns its place.</h2></div>
            <div className="prose-custom"><p>{fence.intro}</p></div>
            <aside><div className="eyebrow">Often considered for</div><ul>{fence.bestFor.map((item) => <li key={item}><CheckCircle2 aria-hidden="true" /> {item}</li>)}</ul></aside>
          </div>
        </section>

        <section className="material-styles">
          <div className="site-shell">
            <div className="section-heading"><div className="eyebrow">Styles and applications</div><h2>Not every {fence.shortName.toLowerCase()} fence is the same system.</h2><p>Use these terms to identify the look and function you want during the property walk.</p></div>
            <div className="material-styles__rows">
              {fence.styles.map((style, index) => (
                <div key={style.name}><span>{String(index + 1).padStart(2, '0')}</span><h3>{style.name}</h3><p>{style.description}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="material-benefits">
          <div className="site-shell material-benefits__grid">
            <div><div className="eyebrow">What affects performance</div><h2>The material matters. The details around it matter too.</h2></div>
            <div className="material-benefits__list">
              {fence.benefits.map((benefit, index) => (
                <div key={benefit.title}><span>0{index + 1}</span><div><h3>{benefit.title}</h3><p>{benefit.body}</p></div></div>
              ))}
            </div>
          </div>
        </section>

        <section className="material-process">
          <div className="site-shell">
            <div className="section-heading"><div className="eyebrow">Project sequence</div><h2>From first question to finished line.</h2></div>
            <ol>{fence.process.map((step) => <li key={step.step}><span>{step.step}</span><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol>
          </div>
        </section>

        <section className="material-cost-factors">
          <div className="site-shell material-cost-factors__grid">
            <div><div className="eyebrow">Estimate inputs</div><h2>What changes a {fence.shortName.toLowerCase()} quote.</h2><p>AYMS's public site does not publish a fixed price list. A useful quote depends on the measured property and confirmed scope.</p><Link to="/fence-cost/" className="editorial-link">Read the cost-factor guide <ArrowRight aria-hidden="true" /></Link></div>
            <ul>{fence.costFactors.map((factor) => <li key={factor}><Ruler aria-hidden="true" /> {factor}</li>)}</ul>
          </div>
        </section>

        <section className="material-related">
          <div className="site-shell">
            <div className="section-heading"><div className="eyebrow">Related routes</div><h2>Keep planning.</h2></div>
            <div className="material-related__grid">
              <Link to="/services/fence-installation/"><span>Service</span><h3>Fence installation</h3><ArrowRight aria-hidden="true" /></Link>
              <Link to="/services/fence-repair/"><span>Service</span><h3>Fence repair</h3><ArrowRight aria-hidden="true" /></Link>
              <Link to="/services/gate-installation/"><span>Service</span><h3>Gate installation</h3><ArrowRight aria-hidden="true" /></Link>
              <Link to="/compare/"><span>Decision guide</span><h3>Compare materials</h3><ArrowRight aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section className="material-faq">
          <div className="site-shell material-faq__grid">
            <div><div className="eyebrow">Common questions</div><h2>{fence.name}, explained plainly.</h2></div>
            <div>{fence.faqs.map((faq, index) => <details key={faq.q} open={index === 0}><summary>{faq.q}<span aria-hidden="true">+</span></summary><p>{faq.a}</p></details>)}</div>
          </div>
        </section>
      </article>

      <CTAStrip title={`Discuss a ${fence.shortName.toLowerCase()} fence for your property.`} body="AYMS can confirm whether the material, style, height, and gate plan fit the address and intended use." />
    </>
  );
}

export function FenceSupplies() {
  return (
    <>
      <SEO
        title="Fence Supplies & Material Planning in Houston | AYMS Fence"
        description="A practical guide to the fence materials and hardware to discuss with AYMS. Confirm current materials-only sales or pickup availability directly before visiting."
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Fence Supplies' }]} />
      <article className="supplies-page">
        <header className="site-shell">
          <div className="eyebrow">Material planning</div>
          <h1>Fence supplies start with a complete system—not a pile of pickets.</h1>
          <p>AYMS's public site focuses on installed fencing. It does not publish a current retail inventory, pickup schedule, or delivery policy. Call before making a trip if you need materials without installation.</p>
          <div><a href={SITE.phoneHref} className="btn-primary"><Phone aria-hidden="true" /> Confirm Supply Availability</a><Link to="/request-estimate/" className="btn-secondary">Request Installed-Fence Estimate</Link></div>
        </header>
        <section className="site-shell supplies-page__system">
          <div><span>01</span><h2>Structure</h2><p>Posts, rails, panels, mesh, or welded sections need to match the material, height, load, and soil conditions.</p></div>
          <div><span>02</span><h2>Connections</h2><p>Fasteners, bands, tension wire, brackets, hinges, and latches are not interchangeable across every fence system.</p></div>
          <div><span>03</span><h2>Finish</h2><p>Galvanizing, powder coating, paint, stain, or seal should be selected for the material and exposure.</p></div>
          <div><span>04</span><h2>Gate hardware</h2><p>Gate width, weight, posts, hinges, latching, and daily traffic need to be considered together.</p></div>
        </section>
        <section className="site-shell supplies-page__note">
          <div><div className="eyebrow">Before ordering</div><h2>Measure the run, count the corners, locate the gates.</h2></div>
          <ul><li>Confirm the legal or agreed fence line.</li><li>Note height transitions and grade changes.</li><li>Identify end, corner, and gate posts.</li><li>Allow for waste, cuts, and damaged pieces.</li><li>Check HOA, permit, and pool-barrier requirements.</li></ul>
        </section>
      </article>
      <CTAStrip title="Need the fence installed too?" body="Send AYMS the address, rough line, material preference, and gate needs for a property-specific next step." />
    </>
  );
}
