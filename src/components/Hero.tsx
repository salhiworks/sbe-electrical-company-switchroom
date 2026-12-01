import { useHref, useSite } from '../site/context';
import { image, text } from '../site/model';
import { BundledPicture, MediaPicture } from './Picture';

/** "Wired properly. *Explained plainly.*" → the asterisked words lit in amber. */
export function Headline({ text: value }: { text: string }) {
  const parts = value.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

/**
 * The first screen: a graphite panel (the switchroom at dusk) with the
 * headline set large, and the main photograph mounted in a faceplate — a
 * rounded plate with two fixing screws, the frame every photograph on the
 * site sits in. Under it, the one line the trade owes every visitor: a
 * request form is not the way to report danger.
 */
export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const secondaryLabel = text(v, 'home.secondaryLabel');
  const secondaryRaw = text(v, 'home.secondaryLink');
  // A link to the portfolio waits until there is a project to show.
  const secondaryLink = secondaryRaw.startsWith('/projects') && !data.projects.length ? '' : secondaryRaw;
  const intro = text(v, 'home.intro');
  const sizes = '(min-width: 80em) 440px, (min-width: 48em) 38vw, 100vw';
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-text">
          {text(v, 'home.eyebrow') ? <p className="label label--lamp hero-eyebrow">{text(v, 'home.eyebrow')}</p> : null}
          <h1 id="hero-title" className="display hero-title">
            <Headline text={text(v, 'home.headline') || data.business.name} />
          </h1>
          {intro ? <p className="hero-intro">{intro}</p> : null}
          <div className="hero-actions">
            <a className="button button--lamp button--large" href={href('/quote/')}>
              {text(v, 'home.primaryCta') || 'Request a quote'}
            </a>
            {secondaryLabel && secondaryLink ? (
              <a className="link-arrow link-arrow--light" href={secondaryLink.startsWith('/') ? href(secondaryLink) : secondaryLink}>
                {secondaryLabel}
              </a>
            ) : null}
          </div>
        </div>
        <figure className="hero-figure">
          <div className="faceplate">
            <span className="faceplate-screw faceplate-screw--top" aria-hidden="true" />
            {own ? <MediaPicture image={own} sizes={sizes} priority className="faceplate-photo" /> : <BundledPicture id="hero-lamps" sizes={sizes} priority className="faceplate-photo" />}
            <span className="faceplate-screw faceplate-screw--bottom" aria-hidden="true" />
          </div>
          {!own ? <figcaption className="hero-caption">Demonstration photograph</figcaption> : null}
        </figure>
      </div>
      <p className="hero-safety">
        <span className="hero-safety-mark" aria-hidden="true">
          !
        </span>
        <span>
          Something burning, sparking or damaged? Don’t wait for a reply to a form.{' '}
          <a href={href('/contact/#safety')}>What to do now</a>
        </span>
      </p>
    </section>
  );
}
