import { homeConfig, siteConfig } from '../lib/content';

export function ContactSection() {
  const mailHref = `mailto:${siteConfig.email}`;

  return (
    <section className="page-section contact-band" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <span className="mono">{homeConfig.contactSection.index}</span>
        <h2 id="contact-h">{homeConfig.contactSection.heading}</h2>
        <p>{homeConfig.contactSection.body}</p>
        <div className="mail-row">
          <a className="mail-link" href={mailHref}>
            {siteConfig.email}
          </a>
          {siteConfig.emailPlaceholder && <span className="ph">placeholder email</span>}
        </div>
      </div>
    </section>
  );
}
