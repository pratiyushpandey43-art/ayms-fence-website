import {
  BLOG_POSTS,
  COMPARE_PAGES,
  FENCE_TYPES,
  PROJECTS,
  RESOURCE_CATEGORIES,
  SERVICES,
  SERVICE_AREAS,
  SITE,
} from '../data/site';
import { LEGACY_BLOG_POSTS } from '../data/legacyBlog';

export type RouteKind =
  | 'home'
  | 'about'
  | 'contact'
  | 'collection'
  | 'fence-type'
  | 'service'
  | 'service-area'
  | 'project'
  | 'article'
  | 'comparison'
  | 'standard';

export type RouteBreadcrumb = {
  label: string;
  path: string;
};

export type CanonicalRoute = {
  path: string;
  title: string;
  description: string;
  label: string;
  kind: RouteKind;
  image?: string;
  breadcrumbs: RouteBreadcrumb[];
  entitySlug?: string;
};

export type LegacyRedirect = {
  source: string;
  destination: string;
};

export const DEFAULT_SOCIAL_IMAGE = '/images/ayms/ayms-logo.png';

const homeCrumb: RouteBreadcrumb = { label: 'Home', path: '/' };

export function normalizeRoutePath(value: string) {
  const pathname = (value.split(/[?#]/, 1)[0] || '/').trim();
  const withLeadingSlash = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (withLeadingSlash === '/') return '/';
  return `${withLeadingSlash.replace(/\/+$/, '')}/`;
}

function staticRoute(
  path: string,
  label: string,
  title: string,
  description: string,
  kind: RouteKind = 'standard',
  image = '/hero-home.jpg',
): CanonicalRoute {
  const normalizedPath = normalizeRoutePath(path);
  return {
    path: normalizedPath,
    title,
    description,
    label,
    kind,
    image,
    breadcrumbs: normalizedPath === '/' ? [] : [homeCrumb, { label, path: normalizedPath }],
  };
}

const STATIC_ROUTES: CanonicalRoute[] = [
  staticRoute(
    '/',
    'Home',
    'Fence Installation in Houston & Katy, TX | AYMS Fence',
    'AYMS Fence publishes wood, aluminum, metal, wrought iron, chain-link, and barbed-wire installation and repair services for homes and businesses across Greater Houston.',
    'home',
  ),
  staticRoute(
    '/about/',
    'About',
    'About AYMS Fence | Greater Houston Fence Company',
    'Learn about the services, materials, Greater Houston coverage, and licensed-and-insured and 15-plus-years claims published by AYMS Fence.',
    'about',
    '/hero-home.jpg',
  ),
  staticRoute(
    '/contact/',
    'Contact',
    'Contact AYMS Fence | Houston & Katy Fence Company',
    `Contact AYMS Fence for your Greater Houston fence project. Call ${SITE.phone}, email ${SITE.email}, or send us a message for a free estimate.`,
    'contact',
  ),
  staticRoute(
    '/request-estimate/',
    'Request Estimate',
    'Request a Free Fence Estimate | AYMS Fence Houston & Katy',
    'Prepare a Greater Houston fence estimate request with the property location, service, material, gate, access, and scope details AYMS needs to review.',
  ),
  staticRoute(
    '/our-process/',
    'Our Process',
    'Our Process | How Your Fence Gets Built | AYMS Fence',
    'Review a practical four-stage fence process: send the project brief, walk and measure the site, confirm the written scope, then install and inspect the line.',
  ),
  staticRoute(
    '/warranty/',
    'Warranty',
    'Fence Warranty Questions | AYMS Fence',
    'Understand the workmanship, product, claim, exclusion, and documentation questions to settle in writing before an AYMS fence project begins.',
  ),
  staticRoute(
    '/financing/',
    'Financing',
    'Fence Payment & Financing Questions | AYMS Fence',
    'Questions to confirm directly about payment schedules, deposits, financing availability, providers, fees, terms, and the total project cost.',
  ),
  staticRoute(
    '/reviews/',
    'Reviews',
    'Reviews & Reference Checklist | AYMS Fence',
    'Search for current AYMS Fence reviews, evaluate project-specific details, and ask for a recent comparable reference without relying on copied unverified testimonials.',
  ),
  staticRoute(
    '/fence-cost/',
    'Fence Cost',
    'Fence Cost Factors in Houston | AYMS Fence',
    'Understand what changes a Houston-area fence estimate: measured run, material, height, gates, removal, access, grade, approvals, soil, and written scope.',
  ),
  staticRoute(
    '/fence-supplies/',
    'Fence Supplies',
    'Fence Supply & Material Planning | AYMS Fence',
    'Plan the structural, connection, finish, and gate components of a fence system, and confirm current materials-only availability directly with AYMS before visiting.',
  ),
  staticRoute(
    '/ask-ayms/',
    'Ask AYMS',
    'Ask AYMS | Fence Project Guide',
    'Ask the site guide about fence materials, service areas, repairs, cost factors, and preparing a source-grounded AYMS estimate request.',
  ),
  staticRoute(
    '/fence-types/',
    'Fence Types',
    'Fence Types | Wood, Aluminum, Metal, Iron & Chain Link | AYMS',
    'Compare the six fence families AYMS publishes for Greater Houston: wood, aluminum, metal, wrought iron, chain link, and barbed wire.',
    'collection',
  ),
  staticRoute(
    '/services/',
    'Services',
    'Fence Services in Houston & Katy | Installation, Repair, Gates | AYMS Fence',
    'AYMS Fence offers fence installation, repair, replacement, gate installation, residential, commercial, privacy, security, and pool fencing across Greater Houston.',
    'collection',
    '/images/services/installation.jpg',
  ),
  staticRoute(
    '/service-areas/',
    'Service Areas',
    'Service Areas | Fence Installation Near Me | AYMS Fence',
    'AYMS Fence serves the Greater Houston area including Houston, Katy, Sugar Land, Pearland, Cypress, Spring, Conroe, The Woodlands, and more.',
    'collection',
  ),
  staticRoute(
    '/projects/',
    'Projects',
    'Published Fence Gallery References | AYMS Fence',
    'Browse exact wrought-iron and barbed-wire images published in the AYMS public gallery, with clear provenance limits and no invented project specifications.',
    'collection',
  ),
  staticRoute(
    '/resources/',
    'Resources',
    'Fence Resources, Cost Guides & Houston Articles | AYMS Fence',
    'Browse source-grounded fence planning, material, cost, maintenance, Houston, and commercial guides, each with its own dedicated route.',
    'collection',
    '/images/services/installation.jpg',
  ),
  staticRoute(
    '/compare/',
    'Compare Fences',
    'Compare Fence Types | Which Fence Is Best For Your Houston Property? | AYMS Fence',
    'Compare fence types side by side: wood vs chain link, wood vs aluminum, aluminum vs wrought iron, and guides to the best fence for privacy, dogs, and security.',
    'collection',
  ),
  staticRoute(
    '/privacy-policy/',
    'Privacy Policy',
    'Privacy Policy | AYMS Fence',
    'How this AYMS Fence website handles information when you call, email, use the estimate form, or follow an external link.',
  ),
  staticRoute(
    '/terms/',
    'Terms',
    'Website Terms | AYMS Fence',
    'Terms for using AYMS Fence planning content, estimate requests, public project imagery, and external links.',
  ),
  staticRoute(
    '/accessibility/',
    'Accessibility',
    'Accessibility Statement | AYMS Fence',
    'AYMS Fence is committed to digital accessibility. Contact us if you experience any difficulty using our website.',
  ),
  staticRoute(
    '/sitemap/',
    'Sitemap',
    'Sitemap | AYMS Fence',
    'Sitemap of all pages on the AYMS Fence website.',
    'collection',
  ),
];

const FENCE_TYPE_ROUTES: CanonicalRoute[] = FENCE_TYPES.map((fence) => {
  const path = `/fence-types/${fence.slug}/`;
  return {
    path,
    title: `${fence.name} Installation in Houston & Katy, TX | AYMS Fence`,
    description: `${fence.headline} Review ${fence.shortName.toLowerCase()} applications, estimate factors, FAQs, related services, and the property-specific next step.`,
    label: fence.name,
    kind: 'fence-type',
    image: fence.hero,
    breadcrumbs: [homeCrumb, { label: 'Fence Types', path: '/fence-types/' }, { label: fence.name, path }],
    entitySlug: fence.slug,
  };
});

const SERVICE_ROUTES: CanonicalRoute[] = SERVICES.map((service) => {
  const path = `/services/${service.slug}/`;
  return {
    path,
    title: `${service.name} Service in Houston & Katy, TX | AYMS Fence`,
    description: `${service.headline} Review the scope, site questions, estimate factors, related materials, and next step for Greater Houston properties.`,
    label: service.name,
    kind: 'service',
    image: service.heroImage,
    breadcrumbs: [homeCrumb, { label: 'Services', path: '/services/' }, { label: service.name, path }],
    entitySlug: service.slug,
  };
});

const SERVICE_AREA_ROUTES: CanonicalRoute[] = SERVICE_AREAS.map((city) => {
  const path = `/service-areas/${city.slug}/`;
  return {
    path,
    title: `Fence Installation in ${city.name}, TX | AYMS Fence`,
    description: `${city.blurb} Review local planning questions, published materials, and the estimate next step for ${city.name}, Texas.`,
    label: `${city.name}, TX`,
    kind: 'service-area',
    image: '/hero-home.jpg',
    breadcrumbs: [homeCrumb, { label: 'Service Areas', path: '/service-areas/' }, { label: `${city.name}, TX`, path }],
    entitySlug: city.slug,
  };
});

const PROJECT_ROUTES: CanonicalRoute[] = PROJECTS.map((project) => {
  const path = `/projects/${project.slug}/`;
  return {
    path,
    title: `${project.title} | AYMS Fence Gallery Record`,
    description: `${project.title}, a source-qualified AYMS public-gallery record for a ${project.type.toLowerCase()} application. Review only the details the public source supports.`,
    label: project.title,
    kind: 'project',
    image: project.hero,
    breadcrumbs: [homeCrumb, { label: 'Projects', path: '/projects/' }, { label: project.title, path }],
    entitySlug: project.slug,
  };
});

const RESOURCE_CATEGORY_ROUTES: CanonicalRoute[] = RESOURCE_CATEGORIES.map((category) => {
  const path = `/resources/${category.slug}/`;
  return {
    path,
    title: `${category.name} Guides | AYMS Fence`,
    description: category.description,
    label: category.name,
    kind: 'collection',
    image: '/images/services/installation.jpg',
    breadcrumbs: [homeCrumb, { label: 'Resources', path: '/resources/' }, { label: category.name, path }],
    entitySlug: category.slug,
  };
});

const ARTICLE_ROUTES: CanonicalRoute[] = BLOG_POSTS.map((post) => {
  const path = `/resources/${post.slug}/`;
  return {
    path,
    title: `${post.title} | AYMS Fence`,
    description: post.excerpt,
    label: post.title,
    kind: 'article',
    image: post.image,
    breadcrumbs: [homeCrumb, { label: 'Resources', path: '/resources/' }, { label: post.title, path }],
    entitySlug: post.slug,
  };
});

const COMPARISON_ROUTES: CanonicalRoute[] = COMPARE_PAGES.map((comparison) => {
  const path = `/compare/${comparison.slug}/`;
  const firstFence = FENCE_TYPES.find((fence) => fence.slug === comparison.fenceTypes[0]);
  return {
    path,
    title: `${comparison.title} in Houston | AYMS Fence Comparison`,
    description: comparison.summary,
    label: comparison.title,
    kind: 'comparison',
    image: firstFence?.hero || '/hero-home.jpg',
    breadcrumbs: [homeCrumb, { label: 'Compare', path: '/compare/' }, { label: comparison.title, path }],
    entitySlug: comparison.slug,
  };
});

export const CANONICAL_ROUTES: CanonicalRoute[] = [
  ...STATIC_ROUTES,
  ...FENCE_TYPE_ROUTES,
  ...SERVICE_ROUTES,
  ...SERVICE_AREA_ROUTES,
  ...PROJECT_ROUTES,
  ...RESOURCE_CATEGORY_ROUTES,
  ...ARTICLE_ROUTES,
  ...COMPARISON_ROUTES,
];

export const LEGACY_REDIRECTS: LegacyRedirect[] = [
  { source: '/aluminum-fence/', destination: '/fence-types/aluminum-fence/' },
  { source: '/wrought-iron-fence/', destination: '/fence-types/wrought-iron-fence/' },
  { source: '/chainlink-fence/', destination: '/fence-types/chain-link-fence/' },
  { source: '/barbed-fences/', destination: '/fence-types/barbed-wire-fence/' },
  { source: '/wooden-fence/', destination: '/fence-types/wood-fence/' },
  { source: '/metal-fence/', destination: '/fence-types/metal-fence/' },
  { source: '/commercial-fencing/', destination: '/services/commercial-fencing/' },
  { source: '/residential-fencing/', destination: '/services/residential-fencing/' },
  { source: '/gallery/', destination: '/projects/' },
  { source: '/contact-us/', destination: '/contact/' },
  { source: '/about-us/', destination: '/about/' },
  { source: '/blogs/', destination: '/resources/' },
  { source: '/blogs/page/2/', destination: '/resources/' },
  { source: '/blogs/page/3/', destination: '/resources/' },
  { source: '/blogs/page/4/', destination: '/resources/' },
  ...LEGACY_BLOG_POSTS.map(({ source, destination }) => ({ source, destination })),
];

const canonicalPaths = new Set<string>();
const titles = new Set<string>();
const descriptions = new Set<string>();
const redirectSources = new Set<string>();

for (const route of CANONICAL_ROUTES) {
  route.path = normalizeRoutePath(route.path);
  if (canonicalPaths.has(route.path)) throw new Error(`Duplicate canonical route: ${route.path}`);
  if (titles.has(route.title)) throw new Error(`Duplicate route title: ${route.title}`);
  if (descriptions.has(route.description)) throw new Error(`Duplicate route description: ${route.description}`);
  canonicalPaths.add(route.path);
  titles.add(route.title);
  descriptions.add(route.description);
}

for (const redirect of LEGACY_REDIRECTS) {
  redirect.source = normalizeRoutePath(redirect.source);
  redirect.destination = normalizeRoutePath(redirect.destination);
  if (redirectSources.has(redirect.source)) {
    throw new Error(`Duplicate legacy redirect source: ${redirect.source}`);
  }
  redirectSources.add(redirect.source);
  if (!canonicalPaths.has(redirect.destination)) {
    throw new Error(`Legacy redirect points to a non-canonical URL: ${redirect.destination}`);
  }
  if (canonicalPaths.has(redirect.source)) {
    throw new Error(`Legacy redirect shadows a canonical URL: ${redirect.source}`);
  }
}

function siteOrigin(siteUrl: string) {
  return siteUrl.replace(/\/+$/, '');
}

function absoluteUrl(path: string, siteUrl: string) {
  return new URL(path.replace(/^\//, ''), `${siteOrigin(siteUrl)}/`).toString();
}

function organizationReference(siteUrl: string) {
  return {
    '@type': 'Organization',
    name: SITE.name,
    url: `${siteOrigin(siteUrl)}/`,
  };
}

export function buildLocalBusinessSchema(siteUrl: string) {
  const origin = siteOrigin(siteUrl);
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: SITE.name,
    logo: `${origin}${DEFAULT_SOCIAL_IMAGE}`,
    telephone: SITE.phone,
    email: SITE.email,
    areaServed: SERVICE_AREAS.map((city) => ({ '@type': 'City', name: city.name })),
    url: `${origin}/`,
  };
}

export function metadataImageForRoute(route: CanonicalRoute) {
  return route.kind === 'project' && route.image?.startsWith('/images/ayms/gallery-')
    ? route.image
    : DEFAULT_SOCIAL_IMAGE;
}

function structuredDataImageForRoute(route: CanonicalRoute) {
  return route.kind === 'project' && route.image?.startsWith('/images/ayms/gallery-')
    ? route.image
    : null;
}

export function buildRouteSchema(route: CanonicalRoute, siteUrl: string) {
  const origin = siteOrigin(siteUrl);
  const canonical = absoluteUrl(route.path, origin);
  const structuredImagePath = structuredDataImageForRoute(route);
  const structuredImage = structuredImagePath ? absoluteUrl(structuredImagePath, origin) : null;
  const breadcrumbId = `${canonical}#breadcrumb`;
  const websiteId = `${origin}/#website`;
  const pageId = `${canonical}#webpage`;
  const pageType =
    route.kind === 'about'
      ? 'AboutPage'
      : route.kind === 'contact'
        ? 'ContactPage'
        : route.kind === 'collection'
          ? 'CollectionPage'
          : 'WebPage';

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${origin}/`,
      name: SITE.name,
      inLanguage: 'en-US',
    },
    {
      '@type': pageType,
      '@id': pageId,
      url: canonical,
      name: route.title,
      description: route.description,
      inLanguage: 'en-US',
      isPartOf: { '@id': websiteId },
      ...(structuredImage ? {
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: structuredImage,
        },
      } : {}),
      ...(route.breadcrumbs.length > 0 ? { breadcrumb: { '@id': breadcrumbId } } : {}),
    },
  ];

  if (route.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: route.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: absoluteUrl(crumb.path, origin),
      })),
    });
  }

  if (route.kind === 'fence-type' && route.entitySlug) {
    const fence = FENCE_TYPES.find((item) => item.slug === route.entitySlug);
    if (fence) {
      graph.push({
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: `${fence.name} Installation`,
        serviceType: `${fence.name} installation`,
        description: fence.intro,
        url: canonical,
        provider: organizationReference(origin),
        areaServed: SERVICE_AREAS.map((city) => ({ '@type': 'City', name: city.name })),
      });
      graph.push({
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: fence.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      });
    }
  }

  if (route.kind === 'service' && route.entitySlug) {
    const service = SERVICES.find((item) => item.slug === route.entitySlug);
    if (service) {
      graph.push({
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.body,
        url: canonical,
        provider: organizationReference(origin),
        areaServed: SERVICE_AREAS.map((city) => ({ '@type': 'City', name: city.name })),
      });
    }
  }

  if (route.kind === 'service-area' && route.entitySlug) {
    const city = SERVICE_AREAS.find((item) => item.slug === route.entitySlug);
    if (city) {
      graph.push({
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: `Fence installation in ${city.name}, TX`,
        serviceType: 'Fence installation, repair, and replacement',
        description: city.blurb,
        url: canonical,
        provider: organizationReference(origin),
        areaServed: { '@type': 'City', name: `${city.name}, Texas` },
      });
    }
  }

  if (route.kind === 'project' && route.entitySlug) {
    const project = PROJECTS.find((item) => item.slug === route.entitySlug);
    if (project) {
      graph.push({
        '@type': 'CreativeWork',
        '@id': `${canonical}#project`,
        name: project.title,
        description: project.problem,
        ...(structuredImage ? { image: structuredImage } : {}),
        url: canonical,
        ...(project.citySlug ? { contentLocation: { '@type': 'Place', name: project.city } } : {}),
        about: project.type,
        isPartOf: { '@id': websiteId },
      });
    }
  }

  if (route.kind === 'article' && route.entitySlug) {
    const post = BLOG_POSTS.find((item) => item.slug === route.entitySlug);
    if (post) {
      const published = new Date(post.date).toISOString().slice(0, 10);
      graph.push({
        '@type': 'BlogPosting',
        '@id': `${canonical}#article`,
        headline: post.title,
        description: post.excerpt,
        datePublished: published,
        url: canonical,
        mainEntityOfPage: { '@id': pageId },
        author: organizationReference(origin),
        publisher: organizationReference(origin),
        articleSection: post.category,
      });
    }
  }

  if (route.kind === 'comparison' && route.entitySlug) {
    const comparison = COMPARE_PAGES.find((item) => item.slug === route.entitySlug);
    if (comparison) {
      graph.push({
        '@type': 'ItemList',
        '@id': `${canonical}#compared-fences`,
        name: comparison.title,
        itemListElement: comparison.fenceTypes.map((slug, index) => {
          const fence = FENCE_TYPES.find((item) => item.slug === slug);
          return {
            '@type': 'ListItem',
            position: index + 1,
            name: fence?.name || slug,
            url: absoluteUrl(`/fence-types/${slug}/`, origin),
          };
        }),
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
