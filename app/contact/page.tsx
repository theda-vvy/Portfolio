/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { BookingLink } from '@/components/booking-link';
import { MoreRow, PageTitle, SheetHead } from '@/components/sheet';
import { content, founder } from '@/lib/site-content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Contact', '/contact', `Start a conversation with ${founder.name}, an independent designer and creative director based in Lagos.`);

export default function Contact() {
  return (
    <main id="main" className="pg pg-contact">
      <PageTitle title="Contact"><p>{content.contact.body}</p></PageTitle>
      <section className="dw" aria-labelledby="ct-title">
        <SheetHead no="Sheet 02" id="ct-title" title="Start a conversation" note={content.contact.location} />
        <div className="ct-ways">
          <div>
            <h3 className="meta meta-upper">Write to me</h3>
            <a className="ct-email" href={`mailto:${founder.email}`}>{founder.email}</a>
            <p>{content.contact.invitation}</p>
          </div>
          <div>
            <h3 className="meta meta-upper">Prefer a conversation?</h3>
            <p>Tell me what you’re working on and where you need a hand.</p>
            <BookingLink />
            <p className="meta">30 minutes · A conversation about your project</p>
          </div>
        </div>
        <MoreRow label="Before you write" href="/work">View selected work</MoreRow>
      </section>
    </main>
  );
}
