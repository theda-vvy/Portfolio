/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { LinkArrow } from '@/components/link-arrow';
import { PageTitle, SheetHead, TitleBlock, pad } from '@/components/sheet';
import { founder } from '@/lib/site-content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('For hiring teams', '/hire', 'Oluwaseyi David is a Lagos-based brand designer and strategist with experience across independent practice, in-house design and building a business. Open to full-time brand design roles.');

const experience = [
  { date: '2022–present', title: 'Independent Brand Strategist & Designer', company: 'Independent practice', scope: 'Working with founders and growing businesses from discovery and positioning through identity systems, campaigns and final delivery.' },
  { date: '2022–2024', title: 'In-house Designer', company: 'MyShopLauncher', scope: 'Brand and marketing design for an e-commerce SaaS platform, across campaigns, email, social content and customer-facing communication.' },
  { date: '2023', title: 'Co-founder · Brand & Product Lead', company: 'Deliveryguy', scope: 'Brand strategy, visual identity and product experience for a logistics platform, including rider discovery and delivery coordination.' },
];

const toolkit = [
  { title: 'Disciplines', body: 'Brand strategy, visual identity, creative and art direction, brand systems, campaigns, motion, digital and presentation design.' },
  { title: 'Tools', body: 'Illustrator, Photoshop, InDesign, After Effects, Premiere Pro and Figma. Generative AI creative tools where they support the work.' },
  { title: 'Education', body: 'B.Eng. Marine & Offshore Engineering. Federal University of Petroleum Resources, Effurun · 2021' },
];

export default function HirePage() {
  return (
    <main id="main" className="pg">
      <PageTitle title="Hire"><p>Open to full-time brand design roles. Freelance enquiries are welcome too.</p></PageTitle>

      <section className="dw" aria-labelledby="hr-who">
        <SheetHead no="Sheet 02" id="hr-who" title="For hiring teams" />
        <div className="pg-row">
          <TitleBlock rows={[['Name', founder.name], ['Experience', '7+ years'], ['Based in', `${founder.city}, ${founder.country}`], ['Open to', 'Full-time and freelance']]} />
          <div className="pg-main">
            <p className="pg-lead">Thoughtful decisions. Work that holds together.</p>
            <div className="pg-copy">
              <p>I’m a brand designer and strategist with 7+ years of experience, working from positioning through visual identity and everyday applications. I bring experience from independent practice, an in-house team and co-founding a business, with a close understanding of the decisions behind the work.</p>
            </div>
            <div className="hire-actions">
              <a className="pill-link" href="/downloads/oluwaseyi-david-cv.pdf" download>Download my CV <span aria-hidden="true"><LinkArrow /></span></a>
              <a className="text-link" href={`mailto:${founder.email}`}>Email me <span aria-hidden="true"><LinkArrow /></span></a>
              <a className="text-link" href={founder.bookingUrl} target="_blank" rel="noopener noreferrer">Book a conversation <span aria-hidden="true"><LinkArrow /></span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="dw" aria-labelledby="hr-experience">
        <SheetHead no="Sheet 03" id="hr-experience" title="Experience" note={`Roles 01–${pad(experience.length)}`} />
        <ol className="pg-rows">
          {experience.map((role) => (
            <li key={role.company}><span className="meta">{role.date}</span><h3>{role.title}<span className="meta">{role.company}</span></h3><p>{role.scope}</p></li>
          ))}
        </ol>
      </section>

      <section className="dw" aria-labelledby="hr-how">
        <SheetHead no="Sheet 04" id="hr-how" title="How I contribute" link={{ label: 'See Schlepp', href: '/work/schlepp' }} />
        <p className="pg-lead pg-lead-open">From the first question to the finished system.</p>
        <div className="pg-halves">
          <div><h3>What I lead</h3><p>In my independent practice, I lead projects from discovery and positioning through visual identity, design systems and delivery. I present the thinking directly to founders and decision-makers.</p></div>
          <div><h3>How I collaborate</h3><p>I also work within an existing direction and alongside other specialists. For Schlepp, Boxless Studio developed the verbal identity; I translated it into the visual identity and guidelines.</p></div>
        </div>
      </section>

      <section className="dw" aria-labelledby="hr-tools">
        <SheetHead no="Sheet 05" id="hr-tools" title="Practice and tools" link={{ label: 'See the work', href: '/work' }} />
        <p className="pg-lead pg-lead-open">A clear idea. Across different formats.</p>
        <ol className="pg-rows">
          {toolkit.map(({ title, body }, index) => (
            <li key={title}><span className="meta">{pad(index + 1)}</span><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
      </section>

      <section className="dw" aria-labelledby="hr-talk">
        <SheetHead no="Sheet 06" id="hr-talk" title="Tell me about your team" />
        <div className="pg-row">
          <p className="pg-lead pg-side">I’d like to hear about the role.</p>
          <div className="pg-main pg-copy">
            <p>I’m based in Lagos, Nigeria. If you’re looking for a designer who can connect the thinking with the making, tell me about it.</p>
            <a className="text-link" href={`mailto:${founder.email}`}>{founder.email} <span aria-hidden="true"><LinkArrow /></span></a>
          </div>
        </div>
      </section>
    </main>
  );
}
