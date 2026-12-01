import { useMounted, useSite } from '../site/context';
import { text } from '../site/model';
import { Faq, PageHead, SafetyNotice } from '../components/Blocks';
import { telHref } from '../components/Layout';
import { QuoteForm, QuoteSkeleton } from '../quote/QuoteForm';

export function QuotePage() {
  const { data, env } = useSite();
  const mounted = useMounted();
  const b = data.business;
  return (
    <>
      <PageHead eyebrow={text(data.values, 'home.primaryCta') || 'Request a quote'} title="Describe the job" intro="Five short steps — the job, the property, where and when, and how to reach you. About four minutes." />
      <div className="quote-layout">
        <aside className="quote-aside" aria-label="About requesting a quote">
          <section>
            <h2 className="aside-title">A request, not a booking</h2>
            <p>Sending this form asks for a quotation. Nothing is booked, and you are not agreeing to any work or price.</p>
          </section>
          <section>
            <h2 className="aside-title">What happens next</h2>
            <ol className="next-steps">
              <li>We reply with a question or two, ask for a photo of the consumer unit, or arrange a survey.</li>
              <li>You receive a written quotation: the scope, the certificate the work needs and the price.</li>
              <li>You decide. Work is booked only if you accept the quotation.</li>
            </ol>
          </section>
          <SafetyNotice id="quote-safety" compact headingLevel={2} />
          {b.phone || b.email ? (
            <section>
              <h2 className="aside-title">Rather talk?</h2>
              <ul className="plain-list contact-alt">
                {b.phone ? (
                  <li>
                    <a href={telHref(b.phone)}>{b.phone}</a>
                  </li>
                ) : null}
                {b.email ? (
                  <li>
                    <a href={`mailto:${b.email}`}>{b.email}</a>
                  </li>
                ) : null}
              </ul>
            </section>
          ) : null}
        </aside>
        <div className="quote-main">
          {mounted && env.engine ? (
            <QuoteForm engine={env.engine} turnstileSiteKey={env.turnstileSiteKey ?? null} />
          ) : (
            <div className="quote-card" aria-busy="true">
              <QuoteSkeleton className="js-only" />
              <p className="js-only visually-hidden" role="status">
                Loading the form…
              </p>
              <div className="nojs-only">
                <p>The request form needs JavaScript, which is switched off in this browser.</p>
                {b.phone || b.email ? (
                  <p>
                    You can ask for a quotation by {b.phone ? <a href={telHref(b.phone)}>phone ({b.phone})</a> : null}
                    {b.phone && b.email ? ' or ' : null}
                    {b.email ? <a href={`mailto:${b.email}`}>email ({b.email})</a> : null}.
                  </p>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
      <Faq headingId="quote-faq-title" />
    </>
  );
}
