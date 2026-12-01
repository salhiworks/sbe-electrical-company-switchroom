// The board — Ampersand's signature component. A consumer unit drawn in
// HTML and CSS: a main switch that opens the request form, then one circuit
// breaker per service ("way", in the trade's word), each with its label on the
// circuit chart above it. Switching a way on lights its lamp and shows that
// service's circuit chart: what the work includes, how it is quoted and a
// request with that service already chosen.
//
// Built and without JavaScript, the ways are links to the service pages and
// the first circuit is shown on; once the page is interactive they become
// toggle buttons (aria-pressed) that switch the chart in place — the same
// boxes, so nothing moves when the page wakes up.
import { useState } from 'react';
import type { Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { circuitNo, inSentence, shortName, splitDescription, text } from '../site/model';
import { priceOf, ServiceImage } from './Blocks';

function Chart({ service, index }: { service: Service; index: number }) {
  const { data } = useSite();
  const href = useHref();
  const { included } = splitDescription(service.description);
  const price = priceOf(service, data.business);
  return (
    <div className="chart" id="board-chart" aria-live="polite">
      <div className="chart-text">
        <p className="chart-tag">
          <span className="chart-no">{circuitNo(index)}</span>
          <span>Circuit chart</span>
          <span className="chart-on">On</span>
        </p>
        <h3 className="chart-title">{service.name}</h3>
        {service.summary ? <p className="chart-summary">{service.summary}</p> : null}
        {included.length ? (
          <ul className="chart-list">
            {included.slice(0, 4).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ) : null}
        <dl className="chart-meta">
          {price ? (
            <div>
              <dt>Price</dt>
              <dd>{price}</dd>
            </div>
          ) : null}
          {service.priceNote ? (
            <div>
              <dt>Quotation</dt>
              <dd>{service.priceNote}</dd>
            </div>
          ) : null}
        </dl>
        <div className="chart-actions">
          <a className="button button--accent" href={href(`/quote/?service=${encodeURIComponent(service.slug)}`)}>
            Request a quote<span className="visually-hidden"> for {inSentence(service.name)}</span>
          </a>
          <a className="link-arrow" href={href(`/services/${service.slug}/`)}>
            About {inSentence(service.name)}
          </a>
        </div>
      </div>
      <ServiceImage service={service} sizes="(min-width: 64em) 300px, 40vw" className="chart-image" />
    </div>
  );
}

export function Board() {
  const { data } = useSite();
  const href = useHref();
  const mounted = useMounted();
  const [on, setOn] = useState(0);
  const services = data.services;
  if (!services.length) return null;
  const current = Math.min(on, services.length - 1);
  const cta = text(data.values, 'home.primaryCta') || 'Request a quote';
  return (
    <section className="board-section" id="the-board" aria-labelledby="board-title">
      <div className="board-head">
        <p className="label">The board · {services.length} {services.length === 1 ? 'circuit' : 'circuits'}</p>
        <h2 id="board-title" className="display board-title">
          {text(data.values, 'board.title') || 'One board, every kind of job.'}
        </h2>
        {text(data.values, 'board.intro') ? <p className="board-intro">{text(data.values, 'board.intro')}</p> : null}
      </div>
      <div className="board">
        <span className="board-screw board-screw--tl" aria-hidden="true" />
        <span className="board-screw board-screw--tr" aria-hidden="true" />
        <span className="board-screw board-screw--bl" aria-hidden="true" />
        <span className="board-screw board-screw--br" aria-hidden="true" />
        <div className="board-rail">
          <a className="way way--main" href={href('/quote/')}>
            <span className="way-label">
              <span className="way-no">Main</span>
              <span className="way-name">{cta}</span>
            </span>
            <span className="way-body" aria-hidden="true">
              <span className="way-lever" />
            </span>
          </a>
          <ul className="board-ways" role="list" aria-label={mounted ? 'Circuits: switch one on to see that service' : 'Services'}>
            {services.map((s, i) => {
              const label = (
                <>
                  <span className="way-label">
                    <span className="way-no">{circuitNo(i)}</span>
                    <span className="way-name">{shortName(s.slug, s.name)}</span>
                  </span>
                  <span className="way-body" aria-hidden="true">
                    <span className="way-lamp" />
                    <span className="way-lever" />
                  </span>
                </>
              );
              return (
                <li key={s.slug} className={`way-slot${i === current ? ' is-on' : ''}`}>
                  {mounted ? (
                    <button type="button" className="way" aria-pressed={i === current} aria-controls="board-chart" onClick={() => setOn(i)}>
                      {label}
                      <span className="visually-hidden"> ({s.name})</span>
                    </button>
                  ) : (
                    <a className="way" href={href(`/services/${s.slug}/`)}>
                      {label}
                      <span className="visually-hidden"> ({s.name})</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <Chart service={services[current]!} index={current} />
    </section>
  );
}
