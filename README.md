# AYMS Fence website rebuild

A prerendered React/Vite website for AYMS Fence with dedicated service, material, city, project, resource, comparison, company, and legal routes. The build emits static HTML for every canonical route plus permanent migration redirects.

## Local verification

```powershell
npm.cmd install
npm.cmd run verify
npm.cmd run preview -- --host 127.0.0.1 --port 4173
npm.cmd run validate:preview
```

In a second terminal, run the browser interaction suite:

```powershell
$env:AGENT_BROWSER_EXECUTABLE_PATH='C:\Program Files\Google\Chrome\Application\chrome.exe'
npm.cmd run smoke:browser
```

`npm.cmd run validate:sources` compares the checked-in legacy blog migration inventory with the current public AYMS WordPress API. It requires internet access.

## Lead delivery

Set `VITE_LEAD_ENDPOINT` to an approved HTTPS form endpoint before building to enable direct lead submission. Without it, the estimate form clearly opens a prefilled email draft and does not claim that a message was sent.

## Production evidence gates

Before public launch, the owner should:

- confirm the current canonical street address; conflicting public addresses were found, so address markup is intentionally omitted;
- confirm the published “15+ years” and “Licensed & Insured” statements;
- approve current warranty, financing, scheduling, and materials-only sales information before making those claims;
- provide verified review sources and counts before adding testimonials or rating schema;
- approve the four exact AYMS public-gallery references and replace all inherited visual-reference images with owner-approved first-party project photography.

See [`public/images/ayms/SOURCES.md`](public/images/ayms/SOURCES.md) for image provenance and [`DESIGN.md`](DESIGN.md) for the visual system.
