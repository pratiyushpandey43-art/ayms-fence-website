import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, HelpCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICE_AREAS, SITE } from '../data/site';

const ZIP_TO_AREA: Record<string, string> = {
  '77001': 'houston-tx', '77002': 'houston-tx', '77003': 'houston-tx', '77004': 'houston-tx',
  '77005': 'houston-tx', '77006': 'houston-tx', '77007': 'houston-tx', '77008': 'houston-tx',
  '77009': 'houston-tx', '77010': 'houston-tx', '77011': 'houston-tx', '77012': 'houston-tx',
  '77013': 'houston-tx', '77014': 'houston-tx', '77015': 'houston-tx', '77016': 'houston-tx',
  '77017': 'houston-tx', '77018': 'houston-tx', '77019': 'houston-tx', '77020': 'houston-tx',
  '77021': 'houston-tx', '77022': 'houston-tx', '77023': 'houston-tx', '77024': 'houston-tx',
  '77025': 'houston-tx', '77026': 'houston-tx', '77027': 'houston-tx', '77028': 'houston-tx',
  '77029': 'houston-tx', '77030': 'houston-tx', '77031': 'houston-tx', '77032': 'houston-tx',
  '77033': 'houston-tx', '77034': 'houston-tx', '77035': 'houston-tx', '77036': 'houston-tx',
  '77037': 'houston-tx', '77038': 'houston-tx', '77039': 'houston-tx', '77040': 'houston-tx',
  '77041': 'houston-tx', '77042': 'houston-tx', '77043': 'houston-tx', '77044': 'houston-tx',
  '77045': 'houston-tx', '77046': 'houston-tx', '77047': 'houston-tx', '77048': 'houston-tx',
  '77049': 'houston-tx', '77050': 'houston-tx', '77051': 'houston-tx', '77053': 'houston-tx',
  '77054': 'houston-tx', '77055': 'houston-tx', '77056': 'houston-tx', '77057': 'houston-tx',
  '77058': 'houston-tx', '77059': 'houston-tx', '77060': 'houston-tx', '77061': 'houston-tx',
  '77062': 'houston-tx', '77063': 'houston-tx', '77064': 'houston-tx', '77065': 'houston-tx',
  '77066': 'houston-tx', '77067': 'houston-tx', '77068': 'houston-tx', '77069': 'houston-tx',
  '77070': 'houston-tx', '77071': 'houston-tx', '77072': 'houston-tx', '77073': 'houston-tx',
  '77074': 'houston-tx', '77075': 'houston-tx', '77076': 'houston-tx', '77077': 'houston-tx',
  '77078': 'houston-tx', '77079': 'houston-tx', '77080': 'houston-tx', '77081': 'houston-tx',
  '77082': 'houston-tx', '77083': 'houston-tx', '77084': 'houston-tx', '77085': 'houston-tx',
  '77086': 'houston-tx', '77087': 'houston-tx', '77088': 'houston-tx', '77089': 'houston-tx',
  '77090': 'houston-tx', '77091': 'houston-tx', '77092': 'houston-tx', '77093': 'houston-tx',
  '77094': 'houston-tx', '77095': 'houston-tx', '77096': 'houston-tx', '77098': 'houston-tx',
  '77449': 'katy-tx', '77450': 'katy-tx', '77491': 'katy-tx', '77492': 'katy-tx', '77493': 'katy-tx', '77494': 'katy-tx',
  '77478': 'sugar-land-tx', '77479': 'sugar-land-tx', '77487': 'sugar-land-tx', '77496': 'sugar-land-tx',
  '77581': 'pearland-tx', '77584': 'pearland-tx', '77588': 'pearland-tx',
  '77410': 'cypress-tx', '77429': 'cypress-tx', '77433': 'cypress-tx',
  '77373': 'spring-tx', '77379': 'spring-tx', '77388': 'spring-tx', '77389': 'spring-tx',
  '77301': 'conroe-tx', '77302': 'conroe-tx', '77303': 'conroe-tx', '77304': 'conroe-tx', '77305': 'conroe-tx', '77306': 'conroe-tx',
  '77406': 'richmond-tx', '77407': 'richmond-tx', '77469': 'richmond-tx',
  '77471': 'rosenberg-tx',
  '77375': 'tomball-tx', '77377': 'tomball-tx',
  '77502': 'pasadena-tx', '77503': 'pasadena-tx', '77504': 'pasadena-tx', '77505': 'pasadena-tx', '77506': 'pasadena-tx', '77507': 'pasadena-tx', '77508': 'pasadena-tx',
  '77338': 'humble-tx', '77339': 'humble-tx', '77346': 'humble-tx', '77396': 'humble-tx',
  '77380': 'the-woodlands-tx', '77381': 'the-woodlands-tx', '77382': 'the-woodlands-tx', '77384': 'the-woodlands-tx', '77385': 'the-woodlands-tx', '77386': 'the-woodlands-tx',
  '77459': 'missouri-city-tx', '77489': 'missouri-city-tx',
};

type Result = { kind: 'match'; slug: string; city: string; zip: string } | { kind: 'unknown'; zip: string } | null;

export function ServiceAreaChecker() {
  const [zip, setZip] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = zip.replace(/\D/g, '').slice(0, 5);
    if (normalized.length !== 5) {
      setResult(null);
      setError('Enter a five-digit ZIP code.');
      inputRef.current?.focus();
      return;
    }

    setError('');
    const slug = ZIP_TO_AREA[normalized];
    const area = SERVICE_AREAS.find((item) => item.slug === slug);
    setResult(area ? { kind: 'match', slug: area.slug, city: area.name, zip: normalized } : { kind: 'unknown', zip: normalized });
  };

  return (
    <div className="area-checker">
      <div className="eyebrow">Quick area check</div>
      <h2>Enter the property ZIP.</h2>
      <p>This checks against ZIPs associated with AYMS's published city list. The team confirms the exact address before scheduling.</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="area-checker__field">
          <label htmlFor="service-area-zip">Property ZIP code</label>
          <div>
            <input
              ref={inputRef}
              id="service-area-zip"
              name="zip"
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={5}
              value={zip}
              aria-describedby={error ? 'service-area-error' : 'service-area-help'}
              aria-invalid={Boolean(error)}
              onChange={(event) => setZip(event.target.value)}
              placeholder="77036"
            />
            <button type="submit" className="btn-primary">Check ZIP</button>
          </div>
          <span id={error ? 'service-area-error' : 'service-area-help'} className={error ? 'field-error' : 'field-help'}>
            {error || 'Five digits; no spaces or dashes needed.'}
          </span>
        </div>
      </form>

      <div className="area-checker__result" aria-live="polite">
        {result?.kind === 'match' ? (
          <div className="area-result area-result--match">
            <CheckCircle2 aria-hidden="true" />
            <div>
              <strong>{result.zip} maps to the {result.city} area.</strong>
              <p>{result.city} is on AYMS's published service-area list. Confirm the exact property address with the team.</p>
              <Link to={`/service-areas/${result.slug}/`}>Read the {result.city} service page →</Link>
            </div>
          </div>
        ) : null}
        {result?.kind === 'unknown' ? (
          <div className="area-result area-result--unknown">
            <HelpCircle aria-hidden="true" />
            <div>
              <strong>{result.zip} is not in this quick lookup.</strong>
              <p>That does not mean AYMS cannot serve the address. Call or send the ZIP with your estimate request for a direct answer.</p>
              <a href={SITE.phoneHref}><Phone aria-hidden="true" /> Call {SITE.phone}</a>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
