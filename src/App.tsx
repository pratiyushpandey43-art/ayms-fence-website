import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { FenceTypesHub, FenceTypePage, FenceSupplies } from './pages/FenceTypes';
import { ServicesHub, ServicePage } from './pages/Services';
import { ServiceAreas, CityPage, ProjectsHub, ProjectPage } from './pages/AreasProjects';
import {
  About, Reviews, Resources, BlogPostPage,
  Contact, RequestEstimate, CompareHub, ComparePage,
  FenceCost, Financing, Warranty, Process,
  Privacy, Terms, Accessibility, Sitemap, NotFound
} from './pages/Misc';
import { AIAssistant, AskAymsPage } from './ai/AIAssistant';
import { LEGACY_REDIRECTS, normalizeRoutePath } from './seo/routeManifest';

const legacyDestinations = new Map(
  LEGACY_REDIRECTS.map((redirect) => [redirect.source, redirect.destination]),
);

function LegacyOneSegmentRoute() {
  const { slug = '' } = useParams();
  const destination = legacyDestinations.get(normalizeRoutePath(`/${slug}/`));
  return destination ? <Navigate to={destination} replace /> : <NotFound />;
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about/" element={<About />} />
        <Route path="/contact/" element={<Contact />} />
        <Route path="/request-estimate/" element={<RequestEstimate />} />
        <Route path="/our-process/" element={<Process />} />
        <Route path="/warranty/" element={<Warranty />} />
        <Route path="/financing/" element={<Financing />} />
        <Route path="/reviews/" element={<Reviews />} />
        <Route path="/fence-cost/" element={<FenceCost />} />
        <Route path="/fence-supplies/" element={<FenceSupplies />} />
        <Route path="/ask-ayms/" element={<AskAymsPage />} />

        {/* Fence types */}
        <Route path="/fence-types/" element={<FenceTypesHub />} />
        <Route path="/fence-types/:slug/" element={<FenceTypePage />} />
        {/* Legacy URL redirects to canonical pages */}
        <Route path="/aluminum-fence/" element={<Navigate to="/fence-types/aluminum-fence/" replace />} />
        <Route path="/wrought-iron-fence/" element={<Navigate to="/fence-types/wrought-iron-fence/" replace />} />
        <Route path="/chainlink-fence/" element={<Navigate to="/fence-types/chain-link-fence/" replace />} />
        <Route path="/barbed-fences/" element={<Navigate to="/fence-types/barbed-wire-fence/" replace />} />
        <Route path="/wooden-fence/" element={<Navigate to="/fence-types/wood-fence/" replace />} />
        <Route path="/metal-fence/" element={<Navigate to="/fence-types/metal-fence/" replace />} />
        <Route path="/commercial-fencing/" element={<Navigate to="/services/commercial-fencing/" replace />} />
        <Route path="/residential-fencing/" element={<Navigate to="/services/residential-fencing/" replace />} />
        <Route path="/gallery/" element={<Navigate to="/projects/" replace />} />
        <Route path="/contact-us/" element={<Navigate to="/contact/" replace />} />
        <Route path="/about-us/" element={<Navigate to="/about/" replace />} />

        {/* Services */}
        <Route path="/services/" element={<ServicesHub />} />
        <Route path="/services/:slug/" element={<ServicePage />} />

        {/* Service areas */}
        <Route path="/service-areas/" element={<ServiceAreas />} />
        <Route path="/service-areas/:slug/" element={<CityPage />} />

        {/* Projects */}
        <Route path="/projects/" element={<ProjectsHub />} />
        <Route path="/projects/:slug/" element={<ProjectPage />} />

        {/* Resources / Blog */}
        <Route path="/resources/" element={<Resources />} />
        <Route path="/resources/:slug/" element={<BlogPostPage />} />
        <Route path="/blogs/page/:page/" element={<Navigate to="/resources/" replace />} />
        <Route path="/blogs/" element={<Navigate to="/resources/" replace />} />

        {/* Compare */}
        <Route path="/compare/" element={<CompareHub />} />
        <Route path="/compare/:slug/" element={<ComparePage />} />

        {/* Legal */}
        <Route path="/privacy-policy/" element={<Privacy />} />
        <Route path="/terms/" element={<Terms />} />
        <Route path="/accessibility/" element={<Accessibility />} />
        <Route path="/sitemap/" element={<Sitemap />} />

        {/* 404 */}
        <Route path="/:slug/" element={<LegacyOneSegmentRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <AIAssistant />
    </Layout>
  );
}
