/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { LinkArrow } from '@/components/link-arrow';
import { PageTitle, SheetHead, TitleBlock, pad } from '@/components/sheet';
import { founder } from '@/lib/site-content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('CV', '/hire', 'Oluwaseyi David is an art director in Lagos with experience across independent practice, in-house design and building a business.');

const experience = [
  { date: '2022–present', title: 'Independent Art Director', company: 'Independent practice', scope: 'Working with founders and growing businesses from the first idea to final delivery, directing visual identities, campaigns, product images and motion.' },
  { date: '2022–2024', title: 'In-house Designer', company: 'MyShopLauncher', scope: 'Brand and marketing design for an e-commerce SaaS platform, across campaigns, email, social content and customer-facing communication.' },
  { date: '2023', title: 'Co-founder · Brand & Product Lead', company: 'Deliveryguy', scope: 'Brand strategy, visual identity and product experience for a logistics platform, including rider discovery and delivery coordination.' },
];

const toolkit = [
  { title: 'Disciplines', body: 'Art direction, visual identity, brand systems, campaigns, motion, brand strategy, digital and presentation design.' },
  { title: 'Tools', body: 'Illustrator, Photoshop, InDesign, After Effects, Premiere Pro and Figma. Generative AI creative tools where they support the work.' },
  { title: 'Education', body: 'B.Eng. Marine & Offshore Engineering. Federal University of Petroleum Resources, Effurun · 2021' },
];

export default function CvPage() {
  return (
    <main id="main" className="pg">
      <PageTitle title="CV"><p>Where I’ve worked, how I contribute and what I work with.</p></PageTitle>

      <section className="dw" aria-labelledby="hr-who">
        <SheetHead no="Sheet 02" id="hr-who" title="In brief" />
        <div className="pg-row">
          <TitleBlock rows={[['Name', founder.name], ['Role', founder.shortRole], ['Experience', '7+ years'], ['Based in', `${founder.city}, ${founder.country}`]]} />
          <div className="pg-main">
            <p className="pg-lead">More than seven years of working closely with people on their brands.</p>
            <div className="pg-copy">
              <p>I sit down with the people who run a business, work out how their brand should look and feel, and look after it through the identity, campaigns and images. I’ve worked independently, in an in-house team and as a co-founder.</p>
            </div>
            <div className="hire-actions">
              <a className="pill-link" href="/downloads/oluwaseyi-david-cv.pdf" download>Download my CV <span aria-hidden="true"><LinkArrow /></span></a>
              <a className="text-link" href={`mailto:${founder.email}`}>Email me <span aria-hidden="true"><LinkArrow /></span></a>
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
        <p className="pg-lead pg-lead-open">Leading a project, or joining one.</p>
        <div className="pg-halves">
          <div><h3>What I lead</h3><p>In my independent practice, I lead projects from the first conversation to delivery and look after how everything looks along the way. I present the work directly to founders and decision-makers.</p></div>
          <div><h3>How I collaborate</h3><p>I also work within an existing direction and alongside other specialists. For Schlepp, Boxless Studio developed the verbal identity; I translated it into the visual identity and guidelines.</p></div>
        </div>
      </section>

      <section className="dw" aria-labelledby="hr-tools">
        <SheetHead no="Sheet 05" id="hr-tools" title="Practice and tools" link={{ label: 'See the work', href: '/work' }} />
        <p className="pg-lead pg-lead-open">What I use, and what I studied.</p>
        <ol className="pg-rows">
          {toolkit.map(({ title, body }, index) => (
            <li key={title}><span className="meta">{pad(index + 1)}</span><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
      </section>
    </main>
  );
}
