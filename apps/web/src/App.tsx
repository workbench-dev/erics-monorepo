import { Planet, SpaPod, TreatmentIcon } from './SpaArt';
import { spaPreview, type SpaContent } from './spaContent';

const spaName = "Grande Spa's";
const previewNote = 'Booking is disabled in this preview.';

function VisitAction({ action, noteId }: { action: SpaContent['action']; noteId: string }) {
  if (action.kind === 'preview') {
    return <button className="spa-button" type="button" aria-describedby={noteId} disabled>Book a visit</button>;
  }

  return (
    <a className="spa-button" href={action.href}>
      {action.kind === 'booking' ? 'Book a visit' : 'Contact us'}
    </a>
  );
}

export function App({ content = spaPreview }: { content?: SpaContent }) {
  const { action, intro, treatments } = content;
  const isPreview = action.kind === 'preview';

  return (
    <div className="spa-page" id="top">
      <a className="spa-skip" href="#main">Skip to content</a>
      <header className="spa-header">
        <div className="spa-wrap spa-nav">
          <a className="spa-wordmark" href="#top"><Planet />{spaName}</a>
          <nav aria-label="Main navigation"><a href="#treatments">Treatments</a></nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="spa-hero" aria-labelledby="hero-title">
          <div className="spa-wrap spa-hero-inner">
            <div>
              <p className="spa-eyebrow"><span aria-hidden="true">✦</span> Your out-of-this-world spa</p>
              <h1 id="hero-title">Relax in <span>another orbit.</span></h1>
              <p className="spa-intro">{intro}</p>
              <div className="spa-actions">
                <VisitAction action={action} noteId="hero-booking-note" />
                <a className="spa-secondary" href="#treatments">Explore treatments</a>
              </div>
              {isPreview && <p className="spa-booking-note" id="hero-booking-note">{previewNote}</p>}
            </div>
            <figure className="spa-hero-art" aria-hidden="true">
              <SpaPod />
              <figcaption>Fig. 01 · The relaxation pod</figcaption>
            </figure>
          </div>
        </section>

        <p className="spa-strip">Spa day, with a side of space <span aria-hidden="true">✦</span></p>

        <section className="spa-treatments" id="treatments" aria-labelledby="treatments-title" tabIndex={-1}>
          <div className="spa-wrap">
            <p className="spa-eyebrow"><span aria-hidden="true">✦</span> The treatment menu</p>
            <h2 id="treatments-title">Pick your escape.</h2>
            <p className="spa-section-lead">Find your way to take a breather.</p>
            <ul className="spa-cards" role="list">
              {treatments.map(({ name, description, icon, tag }, index) => (
                <li className={`spa-card spa-card--${icon}`} key={name}>
                  <div className="spa-card-top">
                    <TreatmentIcon icon={icon} />
                    <span className="spa-card-tag" aria-hidden="true">{String(index + 1).padStart(2, '0')} / {tag}</span>
                  </div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="spa-visit" aria-labelledby="visit-title">
          <div className="spa-wrap spa-visit-panel">
            <div>
              <p className="spa-eyebrow"><span aria-hidden="true">✦</span> Plan your visit</p>
              <h2 id="visit-title">Ready for liftoff?</h2>
              {isPreview && <p className="spa-booking-note" id="visit-booking-note">{previewNote}</p>}
            </div>
            <VisitAction action={action} noteId="visit-booking-note" />
            {isPreview && (
              <div className="spa-sample-contact">
                <strong>Fictional sample contact details — not monitored</strong>
                <span>{action.samplePhone}</span>
                <span>{action.sampleEmail}</span>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="spa-wrap spa-footer">
        <p>{isPreview ? 'Draft preview only · Treatments and contact details are examples.' : spaName}</p>
      </footer>
    </div>
  );
}
