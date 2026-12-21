import { ContactSection } from '../components/ContactSection';
import { MarkdownBody } from '../components/MarkdownBody';
import { aboutContent } from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';

export function AboutPage() {
  usePageMeta('About', aboutContent.subtitle || 'Background, education, and experience.');

  return (
    <>
      <section className="page-section" aria-labelledby="about-page-h">
        <div className="wrap">
          <div className="sec-head sh-bold">
            <span className="mono">03 / {aboutContent.meta}</span>
            <h1 id="about-page-h">{aboutContent.title}</h1>
          </div>

          <div className="about-grid pt-8">
            <span className="mono meta">{aboutContent.meta}</span>
            <div>
              {aboutContent.subtitle && (
                <p className="about-lead mb-6">
                  {aboutContent.subtitle}
                </p>
              )}
              <MarkdownBody content={aboutContent.body} />
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
