import { useEffect, useRef, useState, type Dispatch, type KeyboardEvent, type ReactNode, type SetStateAction } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ensureGsapRegistered, prefersReducedMotion } from '../animation/gsapConfig';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FENCE_TYPES, SERVICE_AREAS, SERVICES, SITE } from '../data/site';
import {
  CANONICAL_ROUTES,
  DEFAULT_SOCIAL_IMAGE,
  buildRouteSchema,
  metadataImageForRoute,
  normalizeRoutePath,
} from '../seo/routeManifest';

const SITE_ORIGIN = 'https://aymsfence.com';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const location = useLocation();
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousPathRef = useRef(location.pathname);
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !headerRef.current) return;
    ensureGsapRegistered();

    const trigger = ScrollTrigger.create({
      start: 'top -100',
      end: 100000,
      toggleClass: { targets: headerRef.current, className: 'site-header--compact' },
    });

    return () => trigger.kill();
  }, []);

  useEffect(() => {
    const routeChanged = previousPathRef.current !== location.pathname;
    setMobileOpen(false);
    setMegaOpen(null);
    setOpenGroup(null);
    window.scrollTo(0, 0);
    if (routeChanged) {
      window.requestAnimationFrame(() => document.getElementById('main-content')?.focus());
      previousPathRef.current = location.pathname;
    }
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuTriggerRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !mobilePanelRef.current) return;
      const focusable = Array.from(
        mobilePanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1181px)');
    const closeAtDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    desktopQuery.addEventListener('change', closeAtDesktop);
    return () => desktopQuery.removeEventListener('change', closeAtDesktop);
  }, []);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    menuTriggerRef.current?.focus();
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <div className="utility-bar">
        <div className="site-shell utility-bar__inner">
          <span className="utility-bar__location">
            <MapPin aria-hidden="true" /> Serving Greater Houston & Katy
          </span>
          <div className="utility-bar__actions">
            <a href={SITE.emailHref}><Mail aria-hidden="true" /> {SITE.email}</a>
            <a href={SITE.phoneHref}><Phone aria-hidden="true" /> {SITE.phone}</a>
          </div>
        </div>
      </div>

      <header ref={headerRef} className="site-header">
        <div className="site-shell site-header__inner">
          <Link to="/" className="brand" aria-label="AYMS Fence home">
            <span className="brand__name">AYMS FENCE</span>
            <span className="brand__line">Houston · Katy · Greater Houston</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <DesktopNavGroup
              label="Fence Types"
              group="fence"
              megaOpen={megaOpen}
              setMegaOpen={setMegaOpen}
              items={FENCE_TYPES.map((fence) => ({
                label: fence.name,
                to: `/fence-types/${fence.slug}/`,
                img: fence.hero,
              }))}
              allLink={{ label: 'See all fence types', to: '/fence-types/' }}
            />
            <DesktopNavGroup
              label="Services"
              group="services"
              megaOpen={megaOpen}
              setMegaOpen={setMegaOpen}
              items={SERVICES.slice(0, 6).map((service) => ({
                label: service.name,
                to: `/services/${service.slug}/`,
              }))}
              allLink={{ label: 'See all services', to: '/services/' }}
            />
            <DesktopNavGroup
              label="Service Areas"
              group="areas"
              megaOpen={megaOpen}
              setMegaOpen={setMegaOpen}
              items={SERVICE_AREAS.slice(0, 6).map((city) => ({
                label: `${city.name}, TX`,
                to: `/service-areas/${city.slug}/`,
              }))}
              allLink={{ label: 'See all published service areas', to: '/service-areas/' }}
            />
            <DesktopNavItem label="Projects" to="/projects/" />
            <DesktopNavItem label="Fence Cost" to="/fence-cost/" />
            <DesktopNavItem label="Resources" to="/resources/" />
            <DesktopNavItem label="About" to="/about/" />
            <DesktopNavItem label="Contact" to="/contact/" />
          </nav>

          <div className="header-actions">
            <a href={SITE.phoneHref} className="header-phone" aria-label={`Call AYMS Fence at ${SITE.phone}`}>
              <Phone aria-hidden="true" /> <span>{SITE.phone}</span>
            </a>
            <Link to="/request-estimate/" className="btn-primary">Free Estimate</Link>
          </div>

          <button
            ref={menuTriggerRef}
            type="button"
            className="mobile-menu-trigger"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(true)}
          >
            <Menu aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {mobileOpen ? (
        <div className="mobile-menu-layer">
          <button className="mobile-menu-backdrop" type="button" aria-label="Close navigation menu" onClick={closeMobileMenu} />
          <div
            id="mobile-navigation"
            ref={mobilePanelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-navigation-title"
            className="mobile-menu-panel"
          >
            <div className="mobile-menu-panel__header">
              <div>
                <span id="mobile-navigation-title" className="brand__name">AYMS FENCE</span>
                <span className="mobile-menu-panel__eyebrow">Full site menu</span>
              </div>
              <button ref={closeButtonRef} type="button" onClick={closeMobileMenu} className="icon-button" aria-label="Close navigation menu">
                <X aria-hidden="true" />
              </button>
            </div>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              <MobileLink to="/" label="Home" />
              <MobileGroup
                id="mobile-fence-types"
                label="Fence Types"
                open={openGroup === 'fence'}
                onToggle={() => setOpenGroup(openGroup === 'fence' ? null : 'fence')}
                items={FENCE_TYPES.map((fence) => ({ to: `/fence-types/${fence.slug}/`, label: fence.name }))}
                allLink={{ to: '/fence-types/', label: 'All fence types' }}
              />
              <MobileGroup
                id="mobile-services"
                label="Services"
                open={openGroup === 'services'}
                onToggle={() => setOpenGroup(openGroup === 'services' ? null : 'services')}
                items={SERVICES.map((service) => ({ to: `/services/${service.slug}/`, label: service.name }))}
                allLink={{ to: '/services/', label: 'All services' }}
              />
              <MobileGroup
                id="mobile-areas"
                label="Service Areas"
                open={openGroup === 'areas'}
                onToggle={() => setOpenGroup(openGroup === 'areas' ? null : 'areas')}
                items={SERVICE_AREAS.map((city) => ({ to: `/service-areas/${city.slug}/`, label: `${city.name}, TX` }))}
                allLink={{ to: '/service-areas/', label: 'All service areas and checker' }}
              />
              <MobileLink to="/projects/" label="Projects" />
              <MobileLink to="/reviews/" label="Reviews" />
              <MobileLink to="/fence-cost/" label="Fence Cost" />
              <MobileLink to="/compare/" label="Compare Fences" />
              <MobileLink to="/resources/" label="Resources" />
              <MobileLink to="/about/" label="About" />
              <MobileLink to="/contact/" label="Contact" />
            </nav>
            <div className="mobile-menu-panel__cta">
              <a href={SITE.phoneHref} className="btn-primary"><Phone aria-hidden="true" /> Call {SITE.phone}</a>
              <Link to="/request-estimate/" className="btn-secondary">Get a Free Estimate</Link>
            </div>
          </div>
        </div>
      ) : null}

      <nav className="mobile-conversion-bar" aria-label="Quick actions">
        <a href={SITE.phoneHref}><Phone aria-hidden="true" /><span>Call</span></a>
        <Link to="/request-estimate/"><Ruler aria-hidden="true" /><span>Free Estimate</span></Link>
        <Link to="/ask-ayms/"><MessageCircle aria-hidden="true" /><span>Ask AYMS</span></Link>
      </nav>
    </>
  );
}

function DesktopNavItem({ label, to }: { label: string; to: string }) {
  return (
    <NavLink to={to} end={to === '/'} className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
      {label}
    </NavLink>
  );
}

type NavItem = { label: string; to: string; img?: string };

function DesktopNavGroup({
  label,
  group,
  megaOpen,
  setMegaOpen,
  items,
  allLink,
}: {
  label: string;
  group: string;
  megaOpen: string | null;
  setMegaOpen: Dispatch<SetStateAction<string | null>>;
  items: NavItem[];
  allLink: NavItem;
}) {
  const isOpen = megaOpen === group;
  const panelId = `desktop-${group}-panel`;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setMegaOpen(group);
    } else if (event.key === 'Escape') {
      setMegaOpen(null);
    }
  };

  return (
    <div
      className="desktop-nav-group"
      onMouseEnter={() => setMegaOpen(group)}
      onMouseLeave={() => setMegaOpen(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMegaOpen(null);
      }}
    >
      <button
        type="button"
        className={`nav-link nav-disclosure${isOpen ? ' is-active' : ''}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setMegaOpen(group)}
        onKeyDown={handleKeyDown}
      >
        {label} <ChevronDown aria-hidden="true" />
      </button>
      <div id={panelId} className="mega-panel" hidden={!isOpen}>
          <div className="mega-panel__grid">
            {items.map((item) => (
              <Link key={item.to} to={item.to} className="mega-link">
                {item.img ? (
                  <img src={item.img} width="64" height="64" alt="" loading="lazy" />
                ) : (
                  <ChevronRight aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
          <Link to={allLink.to} className="mega-panel__all">
            {allLink.label} <ArrowRight aria-hidden="true" />
          </Link>
      </div>
    </div>
  );
}

function MobileLink({ to, label }: { to: string; label: string }) {
  return <Link to={to} className="mobile-nav__link">{label}</Link>;
}

function MobileGroup({
  id,
  label,
  open,
  onToggle,
  items,
  allLink,
}: {
  id: string;
  label: string;
  open: boolean;
  onToggle: () => void;
  items: { to: string; label: string }[];
  allLink: { to: string; label: string };
}) {
  return (
    <div className="mobile-nav__group">
      <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id}>
        <span>{label}</span>
        <ChevronDown aria-hidden="true" />
      </button>
      {open ? (
        <div id={id} className="mobile-nav__children">
          {items.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          <Link to={allLink.to} className="mobile-nav__all">{allLink.label} <ArrowRight aria-hidden="true" /></Link>
        </div>
      ) : null}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="site-shell breadcrumbs__list">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {index > 0 ? <ChevronRight aria-hidden="true" /> : null}
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer__grid">
        <div className="site-footer__intro">
          <div className="site-footer__brand">AYMS FENCE</div>
          <p>Fence installation, repair, replacement, and gates for residential and commercial properties across Greater Houston.</p>
          <address>
            <span><MapPin aria-hidden="true" /> {SITE.street}, {SITE.city}, {SITE.state} {SITE.postalCode}</span>
            <a href={SITE.phoneHref}><Phone aria-hidden="true" /> {SITE.phone}</a>
            <a href={SITE.secondaryPhoneHref}><Phone aria-hidden="true" /> {SITE.secondaryPhone}</a>
            <a href={SITE.emailHref}><Mail aria-hidden="true" /> {SITE.email}</a>
          </address>
        </div>

        <FooterList
          title="Fence Types"
          items={FENCE_TYPES.map((fence) => ({ label: fence.name, to: `/fence-types/${fence.slug}/` }))}
        />
        <FooterList
          title="Services"
          items={[
            ...SERVICES.slice(0, 6).map((service) => ({ label: service.shortName, to: `/services/${service.slug}/` })),
            { label: 'All services', to: '/services/' },
          ]}
        />
        <FooterList
          title="Plan Your Project"
          items={[
            { label: 'Request an estimate', to: '/request-estimate/' },
            { label: 'Service-area checker', to: '/service-areas/' },
            { label: 'Gallery references', to: '/projects/' },
            { label: 'Fence cost factors', to: '/fence-cost/' },
            { label: 'Compare materials', to: '/compare/' },
            { label: 'Ask AYMS', to: '/ask-ayms/' },
          ]}
        />
        <FooterList
          title="Company"
          items={[
            { label: 'About', to: '/about/' },
            { label: 'Our process', to: '/our-process/' },
            { label: 'Warranty questions', to: '/warranty/' },
            { label: 'Payment & financing', to: '/financing/' },
            { label: 'Fence supply planning', to: '/fence-supplies/' },
            { label: 'Service areas', to: '/service-areas/' },
            { label: 'Reviews', to: '/reviews/' },
            { label: 'Resources', to: '/resources/' },
            { label: 'Contact', to: '/contact/' },
          ]}
        />
      </div>
      <div className="site-shell site-footer__bottom">
        <span>© {new Date().getFullYear()} AYMS Fence. All rights reserved.</span>
        <nav aria-label="Legal navigation">
          <Link to="/privacy-policy/">Privacy</Link>
          <Link to="/terms/">Terms</Link>
          <Link to="/accessibility/">Accessibility</Link>
          <Link to="/sitemap/">HTML Sitemap</Link>
        </nav>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <h2 className="footer-heading">{title}</h2>
      <ul className="footer-links">
        {items.map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}
      </ul>
    </div>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Header />
      <main id="main-content" className="flex-1 pb-16 lg:pb-0" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  );
}

export function SectionHeader({
  label,
  title,
  subhead,
  center,
}: {
  label?: string;
  title: string;
  subhead?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-heading${center ? ' section-heading--center' : ''}`}>
      {label ? <div className="eyebrow">{label}</div> : null}
      <h2>{title}</h2>
      {subhead ? <p>{subhead}</p> : null}
    </div>
  );
}

export function CTAStrip({ title, body }: { title: string; body?: string }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !scope.current) return;
      ensureGsapRegistered();

      const left = scope.current.querySelector<HTMLElement>('.cta-strip__gate-panel--left');
      const right = scope.current.querySelector<HTMLElement>('.cta-strip__gate-panel--right');
      if (!left || !right) return;

      gsap.set([left, right], { xPercent: 0 });

      gsap.timeline({
        scrollTrigger: { trigger: scope.current, start: 'top 75%', toggleActions: 'play none none none' },
      })
        .to(left, { xPercent: -100, duration: 1, ease: 'power3.inOut' })
        .to(right, { xPercent: 100, duration: 1, ease: 'power3.inOut' }, '<');
    },
    { scope },
  );

  return (
    <section className="cta-strip" ref={scope}>
      <span className="cta-strip__gate-panel cta-strip__gate-panel--left" aria-hidden="true" />
      <span className="cta-strip__gate-panel cta-strip__gate-panel--right" aria-hidden="true" />
      <div className="site-shell cta-strip__inner">
        <div>
          <div className="eyebrow eyebrow--cedar">Start with the property</div>
          <h2>{title}</h2>
          {body ? <p>{body}</p> : null}
        </div>
        <div className="cta-strip__actions">
          <Link to="/request-estimate/" className="btn-primary">Get a Free Estimate <ArrowRight aria-hidden="true" /></Link>
          <a href={SITE.phoneHref} className="btn-secondary btn-secondary--light"><Phone aria-hidden="true" /> Call {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}

export function TrustBar() {
  return (
    <div className="proof-band">
      <div className="site-shell proof-band__grid">
        <TrustItem icon={<ShieldCheck />} text="Licensed & insured" />
        <TrustItem icon={<Ruler />} text={`${SITE.yearsInBusiness}+ years experience`} />
        <TrustItem icon={<Building2 />} text="Residential & commercial" />
        <TrustItem icon={<MapPin />} text="Greater Houston service" />
      </div>
    </div>
  );
}

function TrustItem({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <div className="proof-band__item">
      <span aria-hidden="true">{icon}</span>
      <span>{text}</span>
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="bullet-list">
      {items.map((item) => (
        <li key={item}><CheckCircle2 aria-hidden="true" /><span>{item}</span></li>
      ))}
    </ul>
  );
}

export function SEO({ title, description }: { title: string; description: string }) {
  const location = useLocation();

  useEffect(() => {
    const normalizedPath = normalizeRoutePath(location.pathname);
    const route = CANONICAL_ROUTES.find((item) => item.path === normalizedPath);
    const resolvedTitle = route?.title ?? title;
    const resolvedDescription = route?.description ?? description;
    const canonicalUrl = route ? `${SITE_ORIGIN}${normalizedPath === '/' ? '/' : normalizedPath}` : null;
    const imageUrl = new URL(route ? metadataImageForRoute(route) : DEFAULT_SOCIAL_IMAGE, `${SITE_ORIGIN}/`).toString();
    const socialType = route && ['article', 'project', 'comparison'].includes(route.kind) ? 'article' : 'website';

    document.title = resolvedTitle;
    setMeta('description', resolvedDescription);
    setMeta('og:title', resolvedTitle, 'property');
    setMeta('og:description', resolvedDescription, 'property');
    setMeta('og:type', socialType, 'property');
    setMeta('og:image', imageUrl, 'property');
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', resolvedTitle);
    setMeta('twitter:description', resolvedDescription);
    setMeta('twitter:image', imageUrl);
    setMeta('robots', route ? 'index,follow' : 'noindex,follow');

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (route && canonicalUrl) {
      setMeta('og:url', canonicalUrl, 'property');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;
    } else {
      canonical?.remove();
      document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.remove();
    }

    const existingSchema = document.getElementById('ayms-route-schema');
    if (route) {
      const schema = (existingSchema || document.createElement('script')) as HTMLScriptElement;
      schema.id = 'ayms-route-schema';
      schema.type = 'application/ld+json';
      schema.textContent = JSON.stringify(buildRouteSchema(route, SITE_ORIGIN));
      if (!existingSchema) document.head.appendChild(schema);
    } else {
      existingSchema?.remove();
    }
  }, [description, location.pathname, title]);

  return null;
}

function setMeta(name: string, content: string, attribute: 'name' | 'property' = 'name') {
  let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, name);
    document.head.appendChild(meta);
  }
  meta.content = content;
}
