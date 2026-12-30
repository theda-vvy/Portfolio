import type { Project } from '@/lib/portfolio';
import { Full, half, pictures, Say, ShowPage, third, Three, Two } from '@/components/show/kit';
import { Float, type Thing } from '@/components/show/motion';
import { AfriforgeLogo, Rebar, Seamless } from '@/components/earlier/afriforge';
import { Lines, Pineapple, PunchinLogo, Sun } from '@/components/earlier/punchin';
import { Echo, Flow, GidiLogo, Turntable } from '@/components/earlier/gidigroove';
import { Current, WattLogo } from '@/components/earlier/wattflex';
import { Breathe, Compound, Fold, Forms, NabataLogo } from '@/components/earlier/nabata';

type Props = { project: Project; next?: Project };
const cut = (slug: string, name: string, w: number, h: number, x: number, y: number, size: number, turn = 0, deep = 1): Thing => ({ src: `/projects/${slug}/cut/${name}.webp`, w, h, x, y, size, turn, deep });

const Af = pictures('afriforge', 'guide/');
export function AfriforgeCase({ project, next }: Props) {
  return (
    <ShowPage project={project} next={next} name="af" logo={<AfriforgeLogo />} deck="Identity for a business that helps African founders build companies that last."
      about={[
        'Afriforge backs African founders. It wants their businesses to be resilient, sustainable and ready to shape the continent’s progress.',
        'The voice is bold and supportive, and it stays grounded. Founders shouldn’t have to build alone, so the photographs show people deciding, making and working together.',
        'The visual language comes from construction. The mark is made of three pillars, one pattern copies the steel bars that go inside concrete, another repeats the pillars, and the main shapes are modelled in 3D with a concrete and marble finish.',
      ]}>
      <Full><Af first name="billboard" alt="A wide billboard against the sky with a group of founders around a laptop. We provide the structure for African founders to scale confidently." /></Full>

      <Say>Three pillars stand for structure, strategy and support. The mark only holds when they lock together.</Say>
      <Two>
        <Rebar />
        <Seamless />
      </Two>
      <Two>
        <Af name="tomorrow" sizes={half} className="sh-wide" alt="Peach artwork with orange blocks around a glass cube. Shape Tomorrow." />
        <Af name="test" sizes={half} className="sh-wide" alt="Lilac artwork with floating purple blocks. Turn uncertainty into opportunities that stand the test of time." />
      </Two>

      <Say>The rest of the shapes come from a building site too, given weight in concrete and marble.</Say>
      <Full>
        <Float className="af-float" label="Four sculptural forms floating on lilac: orange blocks, a purple marble cube, two pale slabs and an orange sphere." things={[
          cut('afriforge', 'monolith', 1349, 1400, 29, 47, 31, -4, 1.4), cut('afriforge', 'sphere', 1400, 1400, 55, 70, 17, 0, 0.8),
          cut('afriforge', 'slabs', 1400, 1379, 52, 27, 20, 6, 0.6), cut('afriforge', 'blocks', 1351, 1400, 77, 48, 30, 3, 1.2),
        ]} />
      </Full>
      <Two>
        <Af name="pieces" sizes={half} className="sh-wide" alt="Close view of the purple and orange stone forms beside stickers in a clear pouch." />
        <Af name="pins" sizes={half} className="sh-wide" alt="Three enamel pins in lilac, white and orange on dark cloth." />
      </Two>

      <Say>The headlines talk to founders plainly, and lean into italics where the promise is.</Say>
      <Full><Af name="alone" alt="Two founders in orange and blue beside the line Founders shouldn’t have to build alone." /></Full>
      <Two>
        <Af name="future" sizes={half} className="sh-wide" alt="A man in glasses and a patterned shirt. To forge a future where African businesses are sustainable." />
        <Af name="structure" sizes={half} className="sh-wide" alt="A smiling man under a violet panel. We provide the structure for African founders to scale confidently." />
        <Af name="bigger" sizes={half} className="sh-wide" alt="A woman in a grey blazer framed by the steel bar pattern. Build bigger. Forge forward." />
        <Af name="committed" sizes={half} className="sh-wide" alt="A woman in white framed by the pattern on orange. We’re committed to helping your business stay sustainable." />
      </Two>

      <Say>In the city, it has to hold its own against concrete, steel and traffic.</Say>
      <Full><Af name="shelter" alt="A bus shelter with three panels: a man in a suit, an orange message and a woman in an orange shirt." /></Full>
      <Two>
        <Af name="station" sizes={half} className="sh-wide" alt="An orange poster on a station wall as a train passes." />
        <Af name="smarter" sizes={half} className="sh-wide" alt="A framed poster in a concrete hall. Build smarter, stronger structure with systems that grow with you." />
        <Af name="banners" sizes={half} className="sh-wide" alt="Three banners hanging in the dark, each with a different form. Shape Tomorrow." />
        <Af name="night" sizes={half} className="sh-wide" alt="Two lit posters under a concrete roof at night." />
      </Two>
      <Full><Af name="hanging" alt="Three tall banners in a dark hall. Beyond profits, build for legacy." /></Full>

      <Say>Up close, the same few pieces are enough.</Say>
      <Full><Af name="cards" alt="Stacks of violet and grey business cards with purple stone blocks." /></Full>
      <Two>
        <Af name="lanyard" sizes={half} className="sh-wide" alt="A cream lanyard with the orange logo and the bar pattern." />
        <Af name="shirts" sizes={half} className="sh-wide" alt="Front and back of a lilac T-shirt with the purple marble cube." />
        <Af name="tote-one" sizes={half} className="rv-square" alt="A white tote bag with orange handles. Shape Tomorrow." />
        <Af name="tote-two" sizes={half} className="rv-square" alt="A white tote bag with orange blocks printed across the bottom." />
      </Two>
      <Full><Af name="phone" alt="A phone on a black step showing the line We are helping African founders build sustainable brands." /></Full>
    </ShowPage>
  );
}

const Pu = pictures('punchin', 'guide/');
export function PunchinCase({ project, next }: Props) {
  return (
    <ShowPage project={project} next={next} name="pu" logo={<PunchinLogo />} deck="Identity for a Caribbean-inspired punch mixer that comes ready to pour."
      about={[
        'Punchin’ makes punch in a pouch. The recipes take care, and drinking it shouldn’t take any effort at all.',
        'The brand starts from a simple belief: life doesn’t get simpler, you learn how to enjoy it anyway. So the tone is warm and a little cheeky, and it never sounds like an instruction manual.',
        'The lettering looks back to bar signs, old party posters and hand-written drink menus. The sun does the talking when words would be too much.',
      ]}>
      <Full><Pu first name="moment" alt="A bright orange poster with the wordmark and a sun in sunglasses. Drink the moment. Punch in." /></Full>

      <Say>The sun is the host. Give it a wave and it waves back.</Say>
      <Two>
        <Sun />
        <div className="pu-poster pu-poster-cream"><Pu name="poster-cream" sizes={half} alt="A cream poster with a green wordmark and the walking sun. Relax, fun is allowed." /></div>
      </Two>
      <Full><Pu name="moving" alt="A pale green poster with the walking sun. Life keeps moving. So should you." /></Full>

      <Say>The words keep moving. They are short, and they don’t ask for much.</Say>
      <Full><Lines /></Full>
      <Two>
        <Pu name="just-punch" sizes={half} className="sh-wide" alt="No permission, just punch, in large orange type with the sun and a round blue sticker." />
        <Pu name="repeat" sizes={half} className="sh-wide" alt="The walking sun on cream. Punch. Sip. Repeat." />
      </Two>

      <Say>The pattern is pineapple skin, drawn with one repeated curve.</Say>
      <Full><Pineapple /></Full>
      <Full><Pu name="thinking" alt="A laughing woman with braids in front of large orange curves. We did the thinking for you." /></Full>

      <Say>One wordmark, three flavours: rum, Guinness and fruit.</Say>
      <Full><Pu name="pouches" alt="Three clear drink pouches with the wordmark in orange, green and blue." /></Full>
      <Two className="pu-menus">
        <Pu name="menu-orange" sizes={half} alt="An orange drinks menu with the sun and the three punches." />
        <Pu name="menu-cream" sizes={half} alt="A cream drinks menu with the sun in sunglasses." />
      </Two>

      <Say>In photographs, people are already enjoying themselves.</Say>
      <Full><Pu name="punch-in" alt="A woman in a grey jumper laughs with a drink in her hand on a pale blue ground. Punch innnn." /></Full>
      <Two>
        <Pu name="excuses" sizes={half} className="sh-wide" alt="A man in glasses leans in and shouts happily. No excuses, punch in." />
        <Pu name="laugh" sizes={half} className="sh-wide" alt="Black and white photograph of a woman with curly hair laughing." />
      </Two>
      <Two>
        <div className="pu-poster pu-poster-blue"><Pu name="poster-blue" sizes={half} alt="A blue poster with the sun, arms wide. This is the moment. Sip easy." /></div>
        <div className="pu-poster pu-poster-white"><Pu name="poster-responsibly" sizes={half} alt="A pale blue poster in large type. Drink responsibly." /></div>
      </Two>
    </ShowPage>
  );
}

const Gi = pictures('gidigroove', 'guide/');
export function GidigrooveCase({ project, next }: Props) {
  return (
    <ShowPage project={project} next={next} name="gi" logo={<GidiLogo />} deck="Identity for a platform that helps people find the music, events and nightlife of Lagos."
      about={[
        'Gidigroove brings together events, services and stories, starting with Lagos. Locals, visitors and people coming home use it to find a night out and sort the practical things around it.',
        'The brand had to carry the energy of the city and still be easy to follow. Its three shapes all come from sound: a wave, an echo and a form that can stretch around a photograph.',
        'The headlines are set in Behind the Nineties. For concerts, a second and much louder typeface takes over. “Live It Up” signs off.',
      ]}>
      <Full><Gi first name="backstage" alt="A long billboard on a white brick wall at night. Your backstage pass to nightlife in Gidi." /></Full>

      <Say>The first shape is a sound wave. It curls into a G, and it turns.</Say>
      <Two>
        <Turntable ground="#2F0068" ink="#B98CFF" />
        <Gi name="pin" sizes={half} className="rv-square" alt="The curled G as a black enamel pin with a gold edge." />
      </Two>
      <Full><Gi name="compass" alt="A wide orange billboard with a photograph inside three ovals. Your compass for the best vibes in Lagos." /></Full>

      <Say>The second is an echo, a row of ovals that keeps time.</Say>
      <Full><Echo /></Full>
      <Two>
        <Gi name="rhythm" sizes={half} className="sh-wide" alt="Orange artwork with the oval pattern. Stay in rhythm with the city of Lagos." />
        <Gi name="plug" sizes={half} className="sh-wide" alt="An orange billboard among trees. Your plug for a good nightlife experience." />
      </Two>

      <Say>The third stretches around whatever is happening in the picture.</Say>
      <Two>
        <Flow src="/projects/gidigroove/guide/crowd-m.webp" ground="#EDE1F5" label="Friends dancing at a night event, seen through a shape made of three soft ovals." />
        <Float className="gi-stickers" label="Four stickers: a blue arch that says Groove Mode, a lilac card with the oval shape, an orange circle and a blue square that says Live It Up." things={[
          { src: '/projects/gidigroove/original/sticker-4.svg', w: 306, h: 500, x: 29, y: 30, size: 27, turn: -7 }, { src: '/projects/gidigroove/original/sticker-3.svg', w: 302, h: 500, x: 72, y: 28, size: 25, turn: 6 },
          { src: '/projects/gidigroove/original/sticker-2.svg', w: 500, h: 500, x: 30, y: 73, size: 36, turn: 8 }, { src: '/projects/gidigroove/original/sticker-1.svg', w: 389, h: 500, x: 72, y: 74, size: 28, turn: -5 },
        ]} />
      </Two>
      <Three>
        <Gi name="poster-beat" sizes={third} className="gi-poster" alt="Lilac poster with a man in glasses inside the spiral. Every beat. Every vibe. Every groove." />
        <Gi name="poster-ball" sizes={third} className="gi-poster" alt="Dark red poster with a large disco ball. Live It Up." />
        <Gi name="poster-vibe" sizes={third} className="gi-poster" alt="Blue poster with soft ovals. Catch the vibe, not the stress." />
      </Three>

      <Say>A danfo, the Ikoyi bridge, a suitcase, a glass. The city, packed for a night out.</Say>
      <Full>
        <Float className="gi-float" label="A lilac danfo bus, a pale blue bridge tower, an orange suitcase, a disco ball, a cocktail glass, a beach ball and a wristband floating on lilac." things={[
          cut('gidigroove', 'bus', 1400, 917, 46, 58, 34, 0, 1.4), cut('gidigroove', 'bridge', 617, 1400, 20, 48, 13, 0, 0.7), cut('gidigroove', 'disco', 1082, 1400, 74, 32, 15, 0, 1.1),
          cut('gidigroove', 'drink', 855, 1400, 90, 60, 13, 5, 0.9), cut('gidigroove', 'case', 979, 1400, 7, 62, 12, -6, 1), cut('gidigroove', 'ball', 1222, 1226, 32, 22, 9, 0, 0.6), cut('gidigroove', 'band', 1400, 1270, 55, 19, 11, 8, 0.8),
        ]} />
      </Full>
      <Two>
        <div className="gi-pair"><Gi name="poster-wagon" sizes={third} alt="Maroon poster with the bus. Hop on the Groove Wagon." /><Gi name="poster-plug" sizes={third} alt="Blue and orange poster with a cocktail glass. Your plug for a good nightlife experience." /></div>
        <Gi name="sticker" sizes={half} className="rv-square" alt="The curled G as a lilac sticker in a clear pouch." />
      </Two>
      <Full><Gi name="vibes" alt="Blue artwork with the Ikoyi bridge tower. Catch the Lagos vibes, not the stress." /></Full>

      <Say>For concerts the type gets louder.</Say>
      <Two className="gi-posters">
        <Gi name="poster-asake" sizes={half} alt="A blue and pink concert poster in heavy block letters. Grooooove with Asake." />
        <Gi name="poster-asake-red" sizes={half} alt="The same concert poster in orange and black and white." />
      </Two>
      <Full><Gi name="street" alt="A lit street poster at night with a couple laughing. Skip the FOMO, Gidigroove knows where." /></Full>
      <Two>
        <Gi name="trio" sizes={half} className="sh-wide" alt="Three posters on a dark wall in orange, lilac and blue." />
        <Gi name="stories" sizes={half} className="sh-wide" alt="Three phone stories: two photographs and a lilac card. Good music. Good people. Gidigroove." />
        <Gi name="cards" sizes={half} className="sh-wide" alt="A fan of lilac business cards." />
        <Gi name="pass" sizes={half} className="sh-wide" alt="A blue staff pass and the badge hanging on its lanyard." />
        <Gi name="rollups" sizes={half} className="sh-wide" alt="Two roll-up banners, one blue and one orange." />
        <Gi name="shirt" sizes={half} className="sh-wide" alt="A folded grey T-shirt with three small ovals. Live It Up." />
      </Two>
      <Full><Gi name="tote" alt="A blue denim-like tote bag lying on rough stones. Move different. Groove different." /></Full>
    </ShowPage>
  );
}

const Wf = pictures('wattflex', 'guide/');
export function WattflexCase({ project, next }: Props) {
  return (
    <ShowPage project={project} next={next} name="wf" logo={<WattLogo />} deck="Brand identity for lighting and home appliances made to last in Nigerian homes."
      about={[
        'WattFlex makes everyday products, from sockets and bulbs to blenders and irons. It started out of frustration with fragile, poorly made products on the Nigerian market.',
        'The logo is by Pentifier. This work built the rest around it: the pattern, colours, type, packaging, photography and voice.',
        'The voice is clear and warm, with the odd pun on “watt”. The line that holds it together is “Expect more”.',
      ]}>
      <Full><Wf first name="brick" alt="A violet billboard on a brick wall: a man ironing a shirt. What you use daily should serve you beautifully." /></Full>

      <Say>The logo is a wave of energy. Keep it going and it becomes the pattern.</Say>
      <Full><Current /></Full>
      <Two>
        <Wf name="bag-flat" sizes={half} className="rv-square wf-bag-flat" alt="Drawing of a yellow tote bag covered in the wave pattern." />
        <Wf name="bag" sizes={half} className="rv-square" alt="The yellow tote bag hanging on a wooden chair." />
      </Two>

      <Say>The boxes say what is inside, how strong it is and why it lasts.</Say>
      <Full>
        <Float className="wf-float" label="A blender, an iron, an air fryer, a light bulb and a kettle floating on violet." things={[
          cut('wattflex', 'fryer', 1120, 1334, 49, 53, 23, 0, 1.3), cut('wattflex', 'blender', 677, 1400, 27, 49, 16, -5, 1), cut('wattflex', 'kettle', 1197, 1400, 71, 55, 20, 4, 1.1),
          cut('wattflex', 'iron', 1400, 1035, 89, 32, 17, 12, 0.7), cut('wattflex', 'bulb', 560, 1020, 10, 44, 10, -14, 0.8),
        ]} />
      </Full>
      <Two className="wf-boxes">
        <Wf name="fryer-box" still sizes={half} alt="Black and turquoise air fryer box." />
        <Wf name="kettle-box" still sizes={half} alt="Black and turquoise electric kettle box." />
      </Two>
      <Full className="wf-white"><Wf name="bulbs" still alt="Four sides of the light bulb boxes in turquoise and violet with the wave pattern." /></Full>
      <Two className="wf-boxes wf-boxes-wide">
        <Wf name="blender-box" still sizes={half} alt="Side and front of the blender box, white with green details." />
        <Wf name="iron-box" still sizes={half} alt="Side and front of the steam iron box in turquoise and black." />
      </Two>
      <Full><Wf name="van" alt="The open back of a delivery van stacked with WattFlex boxes." /></Full>

      <Say>The pictures show people getting on with their day, with the product already at work.</Say>
      <Full><Wf name="daily" alt="Violet artwork with a man ironing in a kitchen and a round turquoise sticker. What you use daily should serve you beautifully." /></Full>
      <Three>
        <Wf name="card-one" sizes={third} className="wf-card" alt="A man pours a drink in his kitchen. You know watt’s best." />
        <Wf name="card-two" sizes={third} className="wf-card" alt="Black and turquoise card. Designed to look good. Built to perform." />
        <Wf name="card-four" sizes={third} className="wf-card" alt="A woman in a denim apron with a black kettle." />
        <Wf name="card-five" sizes={third} className="wf-card" alt="Violet card. Tiny product, but a big flex." />
        <Wf name="card-three" sizes={third} className="wf-card" alt="White and turquoise card. The standard, rewritten." />
        <Wf name="card-six" sizes={third} className="wf-card" alt="White and violet card. This is watt quality looks like." />
      </Three>
      <Full><Wf name="bench" alt="A pale yellow billboard over a bench with an air fryer and a blender. With us, you can expect more." /></Full>
      <Two>
        <Wf name="daily-wall" sizes={half} className="sh-wide" alt="A framed billboard on a tiled wall: a woman fills a kettle in her kitchen." />
        <Wf name="passing" sizes={half} className="sh-wide" alt="Someone walks past two dark posters on a street hoarding." />
        <Wf name="station" sizes={half} className="sh-wide" alt="Kettle and air fryer posters in a station." />
        <Wf name="wall" sizes={half} className="sh-wide" alt="Three posters pasted on a wall as someone walks past." />
      </Two>

      <Full><Wf name="coffee" alt="A woman holds a coffee jug beside the line With us, you can expect more from your coffee maker." /></Full>

      <Say>It stays recognisable on the people who deliver it.</Say>
      <Two>
        <Wf name="jacket" still sizes={half} className="wf-four" alt="A turquoise and grey rain jacket with a small logo on the chest." />
        <Wf name="badge" sizes={half} className="wf-four" alt="A violet staff badge on a dark table." />
      </Two>
      <Full><Wf name="letter" alt="A letterhead with the wave along its top edge, in a lilac folder." /></Full>
    </ShowPage>
  );
}

const Nb = pictures('nabata', 'guide/');
export function NabataCase({ project, next }: Props) {
  return (
    <ShowPage project={project} next={next} name="nb" logo={<NabataLogo />} deck="Identity for an African fashion house named after the Igbo word for welcome."
      about={[
        'Nábàtà means to welcome, to accept, to receive. The fashion house makes clothes that feel like being held, and reworks traditional textiles into modern shapes.',
        'The identity asks what welcome looks like when it isn’t decoration. The mark is an enclosure, folded around a centre the way cloth is wrapped around a child.',
        'Everything else grows from that one line. The patterns, the four small forms and the soft wordmark all curve the same way. “Held. Always.” is the whole message.',
      ]}>
      <Full><Nb first name="sunlit" alt="A framed poster on a sunlit ochre wall under tree shadows: a woman seated in a striped robe." /></Full>

      <Say>One line folds around a space and holds it. That is the logo.</Say>
      <Full><Forms /></Full>
      <Two>
        <Nb name="book" sizes={half} className="sh-wide" alt="A lookbook open on pale green, with small folded forms stuck to the pages." />
        <Nb name="cover-close" sizes={half} className="sh-wide" alt="Close view of a green lookbook cover lying on dark green cloth." />
      </Two>

      <Say>In Igbo culture a compound is a place you belong to from birth. The first pattern is built like one.</Say>
      <Full><Compound /></Full>
      <Full><Nb name="green" alt="A woman with copper hair in a pale green suit beside the compound pattern on deep green. Held. Always." /></Full>

      <Say>The second folds one line over itself, so it looks woven.</Say>
      <Full><Fold /></Full>

      <Say>The third breathes: open, hold, release, return.</Say>
      <Full><Breathe /></Full>
      <Two>
        <Nb name="tag" sizes={half} className="sh-wide" alt="A cream and brown garment tag with the wave. Clothing that creates comfort." />
        <Nb name="bags" sizes={half} className="sh-wide" alt="A red and a green shopping bag. You are already welcome." />
      </Two>

      <Say>The clothes are loud enough, so the words stay quiet.</Say>
      <Full><Nb name="steps" alt="A woman in a bright pink and black robe on pale stairs, beside the logo and the fold pattern." /></Full>
      <Two>
        <Nb name="print-one" sizes={half} className="nb-print" alt="A woman in a patterned dress raises her hand." />
        <Nb name="print-two" sizes={half} className="nb-print" alt="A woman in a curved, multicoloured print looks straight ahead." />
      </Two>
      <Full><Nb name="exactly" alt="A woman in a green top and wide black trousers. Designed to receive you exactly as you are." /></Full>
      <Two>
        <Nb name="robe" sizes={half} className="sh-wide" alt="A woman in a black robe with gold stripes. Held. Always." />
        <Nb name="held" sizes={half} className="sh-wide" alt="The seated woman in the striped robe, on deep red with the fold pattern." />
      </Two>
      <Three>
        <Nb name="card-one" sizes={third} className="nb-card" alt="Deep red card with the fold pattern along the top. Held. Always." />
        <Nb name="card-two" sizes={third} className="nb-card" alt="Plain deep red card with the logo." />
        <Nb name="card-three" sizes={third} className="nb-card" alt="Deep red card with the fold pattern along the bottom." />
      </Three>
      <Full><Nb name="wall" alt="A long billboard on a tiled wall as someone walks past. Designed to receive you exactly as you are." /></Full>
      <Two>
        <Nb name="platform" sizes={half} className="sh-wide" alt="A framed poster on a station platform as a train leaves." />
        <Nb name="night" sizes={half} className="sh-wide" alt="Two lit posters under a concrete roof at night." />
        <Nb name="screen" sizes={half} className="sh-wide" alt="The website on a desktop screen. To wear Nabata is to enter a space where nothing about you needs fixing." />
        <Nb name="lookbook" sizes={half} className="sh-wide" alt="Two lookbook covers, one green and one sand." />
      </Two>
      <Full><Nb name="brown" alt="A woman in a violet dress against a brown studio wall. Held. Always." /></Full>
    </ShowPage>
  );
}
