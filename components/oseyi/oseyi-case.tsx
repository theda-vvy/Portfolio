import type { Project } from '@/lib/portfolio';
import { Full, half, pictures, Say, ShowPage, Two } from '@/components/show/kit';
import { Cavalry, Colours, Equestrian, LegacyBind, OseyiLogo, Scarf } from '@/components/oseyi/oseyi-interactive';

const Pic = pictures('oseyi-adams');
const colours = [
  { name: 'House black', ground: '#0A0A0A', ink: '#FFFFFF' },
  { name: 'Deep stable green', ground: '#334F30', ink: '#FFECD6' },
  { name: 'Estate wine', ground: '#751D36', ink: '#FFECD6' },
  { name: 'Cavalry blue', ground: '#043872', ink: '#D4DEF2' },
  { name: 'Horizon blue', ground: '#A9C0EF', ink: '#04264D' },
  { name: 'Golden hour', ground: '#D6B896', ink: '#4D0016' },
];

export function OseyiCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <ShowPage project={project} next={next} name="oa" logo={<OseyiLogo />} deck="Identity for a menswear tailor making suits for weddings, celebrations and the other days that get remembered."
      about={[
        'Oseyi Adams makes suits and formal wear for men. The clothes are for the days that carry weight: standing before family, signing your name, waiting for a room to go quiet.',
        'The identity had to feel ceremonial and still be easy to live with. The horse gives it discipline and strength, the rope gives it continuity, and the colours come from stables, wine and evening light.',
        'The wordmark is a soft serif. Playfair Display sets the headlines and Geist handles the small text. The line that closes most pieces is “Build a legacy”.',
      ]}>
      <Full><Pic first name="window" alt="A lit street window at night. A man in a wine pinstripe suit and dark glasses smiles behind the Oseyi Adams logo." /></Full>

      <Say>A horse stands inside the O. It was chosen for nobility, discipline and strength.</Say>
      <Full><Colours list={colours} /></Full>
      <Two>
        <Pic name="stand" sizes={half} className="sh-wide" alt="Street stand with a black and white photograph of a man fixing his cuff, under the logo." />
        <Pic name="buttons" sizes={half} className="sh-wide" alt="Two close photographs of jacket buttons on a green patterned ground." />
      </Two>

      <Say>Put two of them back to back and they make a pattern for linings, ties and socks.</Say>
      <Full><Equestrian /></Full>
      <Two>
        <Pic name="tie" sizes={half} className="sh-wide" alt="A rolled tie and a pair of socks in navy with blue horses, with green and wine details." />
        <Pic name="tag" sizes={half} className="sh-wide" alt="A wine red garment tag with dark horses, hanging on a pale wool jacket in slatted light." />
      </Two>
      <Full><Pic name="portrait" alt="A man in a black dinner suit sits in a garden chair. The wordmark runs across the photograph, framed by green horses." /></Full>

      <Say>The rope stands for what is handed down. One strand is weak, and several twisted together hold. The small ovals come from cavalry uniforms and tailoring stripes.</Say>
      <Two>
        <LegacyBind />
        <Cavalry />
      </Two>
      <Full><Pic name="box" alt="A wine red sliding box with the logo, open to show a green patterned lining." /></Full>

      <Say>The rope and the horses meet on a silk scarf.</Say>
      <Two>
        <Scarf src="/projects/oseyi-adams/scarf.webp" srcSet="/projects/oseyi-adams/scarf-s.webp 960w, /projects/oseyi-adams/scarf.webp 1747w" />
        <Pic name="scarf-worn" sizes={half} className="rv-square" alt="The pink and wine scarf tied around the neck of someone in a purple coat." />
      </Two>

      <Say>The wordmark is large enough to lie across a photograph without hiding the cloth.</Say>
      <Full><Pic name="pocket" alt="A gold card holder in the pocket of a dark checked suit, with the wordmark across the lower half." /></Full>
      <Two>
        <Pic name="cards" sizes={half} className="sh-wide" alt="A stack of white business cards on the corner of a pale table." />
        <Pic name="giftcard" sizes={half} className="sh-wide" alt="Green gift card with horses fading in at the right edge." />
        <Pic name="pouch" sizes={half} className="sh-wide" alt="Green zip pouch printed with the small dotted pattern." />
        <Pic name="envelope" sizes={half} className="sh-wide" alt="An open pale green envelope around a white card with the logo." />
      </Two>
      <Full><Pic name="street" alt="A wide billboard on a dark street with a man in a dinner suit and the logo in white." /></Full>
      <Two>
        <Pic name="billboard" sizes={half} className="sh-wide" alt="A tall billboard against a blue sky with a man in a grey double-breasted suit." />
        <Pic name="laptop" sizes={half} className="sh-wide" alt="The shop’s website on a laptop, showing a collection of four suits." />
      </Two>
    </ShowPage>
  );
}
