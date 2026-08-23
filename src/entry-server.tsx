import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import {
  CANONICAL_ROUTES,
  LEGACY_REDIRECTS,
  buildLocalBusinessSchema,
  buildRouteSchema,
  metadataImageForRoute,
  normalizeRoutePath,
} from './seo/routeManifest';

export {
  CANONICAL_ROUTES,
  LEGACY_REDIRECTS,
  buildLocalBusinessSchema,
  buildRouteSchema,
  metadataImageForRoute,
  normalizeRoutePath,
};

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
