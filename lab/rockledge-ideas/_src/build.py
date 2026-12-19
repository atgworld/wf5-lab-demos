import json, pathlib, shutil, html
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / '_src'
IDEAS = [
 dict(n='01', slug='01-road-in', name='The Road In', fam='(c) journey', zone='Hero', diff=3,
  pitch='Scroll drives a camera down Route 106, over the small bridge, to the barn end with the farm name; the doors open on the Gallery and its hours.',
  north='When the visitor scrolls, the road from Route 106 becomes the walk up to the barn, and the barn doors open on the Gallery.',
  facts=['"Only 75 yards off Vermont Route 106." (Visit Us)', '"Turn right on Ascutney Basin Road, immediately cross a small bridge. You will see us on the left." (Visit Us)', '"The name Rockledge Farm is on the end of the barn facing the road, which houses our Gallery." (Visit Us)'],
  beats=['Route 106. Copy: "Watch for our sign on the corner". The sign is the first thing the visitor sees, and it is the real landmark.', 'The turn. The sign grows and the road narrows: the scroll is the turn onto Ascutney Basin Road.', 'The small bridge. Rails slide past either side; the barn appears small on the left, exactly where the directions say.', 'Arrival. The barn end with the farm name fills the view. Address line: 58 Ascutney Basin Road.', 'The doors open (pinned for one screen). The warm interior and shelves of wood things show inside.', 'Inside the Gallery. The hours card is the end state: Closed Monday, 9 to 4 Tuesday to Saturday, 12 to 4 Sunday. CTA: Visit Us.'],
  why='The farm is a place first. The directions page already tells this story in words; the hero turns directions into the hero. A visitor who has "arrived" is already half-planning the drive.',
  watch='Needs one illustration set at 3 depths (sky, hills, road, barn); no photographs of the road exist in the base, so a shoot of the real approach (30 seconds of walking video) would replace the concept art. Phone: 6 layers, cheap.'),
 dict(n='02', slug='02-four-seasons', name='One View, Four Seasons', fam='(f) narrative / sequence', zone='Non-hero (mid-page band)', diff=2,
  pitch='A locked view of the hill farm changes through autumn, winter, spring and summer as the visitor scrolls, and each season ends on its own shelf of gifts.',
  north='When the visitor scrolls, one hill farm turns through the four seasons, and each season sets out its own shelf of gifts.',
  facts=['"We are located on our 200 year old hill farm." (About)', '"Enjoy our beautiful 19th century farm and meet the artisans themselves on our scenic location in the hills of Vermont." (Home)', 'The shop sells 8 gift lines (boards, utensils, bowls, clocks, peg racks and more).'],
  beats=['Autumn. The locked view: barn, two maples, hills.', 'Winter. Same camera. Snow on the roof, a lit window; copy: the same hill in winter.', 'Spring. Same camera. Pale greens and blossom.', 'Summer. Same camera. Full green.', 'The season sets a shelf. The view shrinks to the top half and four gifts stand on a walnut shelf with their real names (a concept pairing for a seasonal curation, not a farm claim).', 'Season chips stay as the control. Tapping a chip changes the shelf. The gallery hours close the band.'],
  why='The brief says the shop is seasonal and the farm a place; this ties both. A visitor who sees the farm in snow knows that a visit in January is a real option, and the gifts feel timed rather than listed.',
  watch='Needs 4 matching photographs of one view, the cheapest real reshoot in the set (the annual subscription story for this client). The season-to-gift pairing is OUR suggestion and must be confirmed by the farm before it ships.'),
 dict(n='03', slug='03-rings-of-the-farm', name='Rings of the Farm', fam='(b) reveal / write-on', zone='Non-hero (history / about)', diff=3,
  pitch='The farm history is written as the growth rings of a cut log, one ring per era, each ring stroked on as the visitor scrolls.',
  north='When the visitor scrolls, a cut log grows one ring at a time, and each ring writes one chapter of the farm\'s history.',
  facts=['"Our family first homesteaded farms in this area in the late 1700s." (History)', '"In the 1930s the great-great-grandparents ... returned from New York to their Vermont roots, purchasing Rockledge Farm." (History)', '"In the 1940s they acquired a water-powered Grist Mill ... Rockledge Farm Stone Ground Wheat Flour." (History)'],
  beats=['The pith: the late 1700s, the family homesteads.', 'Early 1800s: the first home and barns.', 'Mid-1800s: a thin ring where the family branch leaves for Massachusetts, New York and New Jersey (thin ring is our metaphor, not a farm claim).', '1930s: a wide ring; the great-great-grandparents return and start the mail-order business.', '1940s: the Grist Mill ring.', 'Today: the bark. The final ring is the workshop, the wood storage and the Gallery.'],
  why='The History page is 700 words nobody reads. Rings turn it into a thing a visitor can lay a finger on, and the log is the farm\'s own material.',
  watch='Pure SVG or canvas, no photos; rings must stay sharp on phones. Accessibility: the whole history stays as real HTML text beside the picture (calm twin is simply the text list).'),
 dict(n='04', slug='04-plane-the-board', name='Plane the Board', fam='(e) interaction', zone='Hero', diff=3,
  pitch='A rough-sawn board lies in the hero; the visitor drags a finger or pointer and the finished figured grain appears under it, then picks the wood.',
  north='When the visitor drags a finger across a rough board, it is planed to finished Vermont hardwood under the finger, and the board becomes a cutting board with its price.',
  facts=['"Birdseye and Curly Maple, Black Walnut, Cherry, Flame Birch." (About)', '"Single plank Cutting/Serving boards made from figured woods." (History)', '8″ × 11″ Cutting Board $70.00 – $80.00 (Shop)'],
  beats=['The rough-sawn board in the dark. Hint: "Drag across the board".', 'The first pass: a stripe of finished grain and shaving curls ahead of the finger.', 'Half planed: the plane sits at the edge; the reveal follows the pointer.', 'Fully finished. The wood name appears, with chips for Birdseye Maple, Curly Maple, Black Walnut, Cherry and Flame Birch.', 'Pick Birdseye Maple: the same board re-grains, eyes and all.', 'The board lifts off as an 8″ × 11″ cutting board with its real price range and a shop link.'],
  why='Touch is the one thing a brochure site cannot do. Planing is what these makers actually do, and the reveal teaches wood species without a spec list.',
  watch='Two textures per wood (rough and finished), ideally from real macro photographs of one board before and after planing (a 2-hour shoot). Phone: one canvas with a mask; test touch-action so the page still scrolls. Calm twin: static finished board with chips.'),
 dict(n='05', slug='05-folding-rule', name='The Folding Rule', fam='(h) data / shop', zone='Non-hero (the shop)', diff=2,
  pitch='The shop is a shelf and a carpenter\'s folding rule: slide to your budget and only the gifts you can give stand up; the rule is the filter.',
  north='When the visitor slides a folding rule to their budget, the gifts they can afford step forward on the shelf and the rest fall back.',
  facts=['Cherry Cheese Spreader $16.00; Cherry Coffee Spoon $40.00 (Shop)', '6″ × 9″ Cutting Board $55.00 – $60.00; Divided Carrier $195.00 – $215.00; Cherry Burl Peg Rack $395.00 (Shop)', '"Our Carriers with intricately figured Birdseye Maple." (History)'],
  beats=['Rest state: all gifts on the shelf, a folded rule at the bottom, copy "Slide the rule to your budget".', 'Slide to $40: spreader and spoon step forward, the rest stay in shadow.', 'Slide to $100: the cutting boards and the bowl (from $45) join.', 'Slide to $300: carrier and lazy susan join.', 'Slide to $400: the whole shelf, peg rack included.', 'Tap one: a card with the real name and price range, and the ordering link.'],
  why='Gift buyers shop by budget before they shop by material. The shop page today is 40 cards of the same size; this makes the order flow the entertainment.',
  watch='Prices are copied from the farm\'s shop and will drift; the board must read the live catalogue, not a copy. Pieces marked SOLD must be hidden. A keyboard-friendly range input is the real control (the rule is its skin). Needs 8 clean item shots (we have cut-outs).'),
 dict(n='06', slug='06-wood-letters', name='Words Cut from Wood', fam='(g) type-led', zone='Hero', diff=2,
  pitch='The hero headline is the object: each word is cut from a different Vermont wood, and the same letters become the species list and then the menu.',
  north='When the visitor scrolls, the headline is cut word by word from Vermont woods, and the same letters become the species list and then the navigation.',
  facts=['"Made one at a time in Vermont" (site headline).', '"One-of-a-Kind, One-at-a-Time, hand crafted heirloom." (About)', '"Birdseye Maple, Curly Maple, Black Walnut, Cherry, Oak just to name a few." (Home)'],
  beats=['A single glowing kerf (saw cut) line in the dark: "One cut at a time".', '"Made one": two words appear, cherry and curly maple.', '"Made one at a time": walnut joins.', 'Full line: "Made one at a time in Vermont", with the farm\'s own one-line description beneath.', 'The species specimen: each wood name set in its own wood.', 'The words settle into the menu: Furniture, Gifts, Visit, Hours, Contact.'],
  why='This is the cheapest and most robust idea: no photograph is needed, it loads in a few KB, and it says the business\'s own promise in the business\'s own material.',
  watch='Wood fills must stay legible: contrast needs a pass (light woods on dark ground). Real text must remain live HTML with the fill as CSS background-clip, so the title is selectable and read aloud. Text only, so the calm twin is trivial.')
]
CSS = """*{box-sizing:border-box}body{margin:0;background:#171310;color:#efe7d8;font:16px/1.5 system-ui,sans-serif}a{color:#f3c26b}
header{padding:28px clamp(16px,4vw,48px) 10px;max-width:1500px;margin:auto}.tag{display:inline-block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;border:1px solid #6a5a46;border-radius:99px;padding:3px 10px;margin:0 6px 6px 0;color:#d8cdb8}
h1{font:600 clamp(28px,5vw,52px)/1.1 Georgia,serif;margin:10px 0}h2{font:600 22px Georgia,serif;margin:36px 0 10px;color:#f3c26b}
.north{font:italic 600 clamp(18px,2.4vw,26px)/1.35 Georgia,serif;border-left:4px solid #f3c26b;padding:6px 16px;margin:14px 0;max-width:60ch}
main{max-width:1500px;margin:auto;padding:0 clamp(16px,4vw,48px) 60px}.notice{background:#2a231d;border:1px solid #4a3d30;padding:10px 14px;font-size:14px;border-radius:6px;color:#d8cdb8}
ul.facts{padding-left:20px;color:#d8cdb8;max-width:80ch}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.fr{margin:0}.fr canvas{width:100%;height:auto;display:block;border-radius:6px;background:#000}.fr figcaption{font-size:14px;color:#d8cdb8;margin-top:6px}.fr b{color:#f3c26b}
.strip{display:flex;gap:14px;overflow-x:auto;padding-bottom:12px;scroll-snap-type:x mandatory}.strip .fr{flex:0 0 min(390px,86vw);scroll-snap-align:start}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:24px}.cols p{margin:6px 0}nav.top{font-size:14px;margin-bottom:6px}
.demo canvas{width:100%;height:auto;display:block;border-radius:6px;touch-action:pan-y;background:#000}.demo input[type=range]{width:100%}
@media(max-width:900px){.grid{grid-template-columns:1fr 1fr}.cols{grid-template-columns:1fr}}@media(max-width:560px){.grid{grid-template-columns:1fr}}"""
DEMO04 = """<h2>Try it (live, CONCEPT)</h2><p class="notice">A working stand-in of the interaction. Drag across the board with a finger or the mouse. Textures are procedural.</p>
<div class="demo"><canvas id="live" width="900" height="360"></canvas></div>
<script>(function(){const cv=document.getElementById('live'),c=cv.getContext('2d'),W=900,H=360;
const rough=document.createElement('canvas');rough.width=W;rough.height=H;const r=rough.getContext('2d');K.grain(r,0,0,W,H,'oak',{seed:31,rough:1});r.fillStyle='rgba(40,25,14,.5)';r.fillRect(0,0,W,H);
const fine=document.createElement('canvas');fine.width=W;fine.height=H;const f=fine.getContext('2d');K.grain(f,0,0,W,H,'curly',{seed:8});K.shade(f,0,0,W,H,.15);
const mask=document.createElement('canvas');mask.width=W;mask.height=H;const m=mask.getContext('2d');m.lineCap='round';m.strokeStyle='#000';m.lineWidth=70;
const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;const t=tmp.getContext('2d');
function paint(){c.drawImage(rough,0,0);t.globalCompositeOperation='copy';t.drawImage(fine,0,0);t.globalCompositeOperation='destination-in';t.drawImage(mask,0,0);c.drawImage(tmp,0,0);K.txt(c,'Drag to plane the board',W/2,H-14,16,{al:'center',col:'#f3c26b',f:'system-ui,sans-serif'});}
paint();let last=null;function pt(e){const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]}
cv.addEventListener('pointerdown',e=>{last=pt(e);cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointerup',()=>last=null);
cv.addEventListener('pointermove',e=>{if(!last)return;const p=pt(e);m.beginPath();m.moveTo(last[0],last[1]);m.lineTo(p[0],p[1]);m.stroke();last=p;paint()});})();</script>"""
DEMO05 = """<h2>Try it (live, CONCEPT)</h2><p class="notice">Slide the rule. Prices are the real ones from the farm's shop page; art is procedural.</p>
<div class="demo"><canvas id="live" width="1000" height="460"></canvas><label>Budget <input id="bud" type="range" min="0" max="400" step="5" value="100" aria-label="Budget in dollars"> <output id="bo">$100</output></label></div>
<script>(function(){const cv=document.getElementById('live'),c=cv.getContext('2d'),b=document.getElementById('bud'),o=document.getElementById('bo');function d(){const v=+b.value;o.textContent='$'+v;RL_draw(c,1000,460,v,null)}b.addEventListener('input',d);d();})();</script>"""
TPL = """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Idea {n}: {name} | Rockledge Farm concept board</title><style>{css}</style><script src="kit.js"></script><script src="scene.js"></script></head><body>
<header><nav class="top"><a href="../../index/site/index.html">All six ideas</a></nav><span class="tag">Rockledge Farm Woodworks</span><span class="tag">Idea {n} of 06</span><span class="tag">Family {fam}</span><span class="tag">{zone}</span><span class="tag">Difficulty {diff} of 5</span>
<h1>{name}</h1><p class="north">{north}</p></header>
<main><p class="notice">CONCEPT board. Every picture below is a stand-in we drew with code (no photograph of the farm, no generated photo). Business text and prices are the farm's own, quoted from rockledgefarm.com; nothing here is a claim by the farm. Unofficial redesign concept.</p>
<h2>From the farm's own words</h2><ul class="facts">{facts}</ul>
<h2>Storyboard, desktop</h2><div class="grid" id="dg"></div>
<h2>Storyboard, phone (390 wide)</h2><div class="strip" id="pg"></div>
<div class="cols"><div><h2>Why a visitor feels it</h2><p>{why}</p></div><div><h2>Watch-outs</h2><p>{watch}</p></div></div>
{demo}
</main><script>
const B={beats};const dg=document.getElementById('dg'),pg=document.getElementById('pg');
B.forEach((t,i)=>{const mk=(host,W,H)=>{const f=document.createElement('figure');f.className='fr';K.mount(f,W,H,SCENES['{n}'],i,host===pg?1.2:1.4);const cap=document.createElement('figcaption');cap.innerHTML='<b>Beat '+(i+1)+'.</b> '+t;f.appendChild(cap);host.appendChild(f)};mk(dg,800,500);mk(pg,390,760)});
</script></body></html>"""
def build():
    for it in IDEAS:
        d = ROOT / it['slug'] / 'site'; d.mkdir(parents=True, exist_ok=True)
        shutil.copy(SRC / 'kit.js', d / 'kit.js'); shutil.copy(SRC / (it['n'] + '.js'), d / 'scene.js')
        demo = DEMO04 if it['n'] == '04' else DEMO05 if it['n'] == '05' else ''
        page = TPL
        rep = dict(n=it['n'], name=html.escape(it['name']), fam=html.escape(it['fam']), zone=it['zone'], diff=it['diff'], north=html.escape(it['north']),
                   facts=''.join('<li>%s</li>' % html.escape(f) for f in it['facts']), why=html.escape(it['why']), watch=html.escape(it['watch']), css=CSS,
                   beats=json.dumps([html.escape(b) for b in it['beats']]), demo=demo)
        for k, v in rep.items(): page = page.replace('{' + k + '}', str(v))
        (d / 'index.html').write_text(page, encoding='utf-8')
    # index
    cards = ''
    for it in IDEAS:
        cards += '<article><canvas data-n="%s" data-i="%d"></canvas><div><span class="tag">%s</span><span class="tag">%s</span><span class="tag">Difficulty %d</span><h3><a href="../../%s/site/index.html">%s %s</a></h3><p>%s</p></div></article>' % (it['n'], 3 if it['n'] not in ('05','03') else (4 if it['n']=='05' else 5), html.escape(it['fam']), it['zone'], it['diff'], it['slug'], it['n'], html.escape(it['name']), html.escape(it['pitch']))
    scripts = ''.join('<script src="../../%s/site/scene.js"></script>' % it['slug'] for it in IDEAS)
    idx = """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rockledge Farm: six ideas</title><style>%s
article{display:grid;grid-template-columns:minmax(0,420px) 1fr;gap:18px;margin:0 0 22px;align-items:start}article canvas{width:100%%;height:auto;border-radius:6px}article h3{font:600 22px Georgia,serif;margin:6px 0}
.base{background:#2a231d;padding:14px 16px;border-radius:6px;margin-bottom:24px}@media(max-width:700px){article{grid-template-columns:1fr}}</style></head><body>
<header><span class="tag">Rockledge Farm Woodworks</span><span class="tag">Idea round, 20 Dec 2026</span><h1>Six northstars for one farm</h1><p class="notice">CONCEPT boards, all pictures drawn by code. The farm is a place first (the road, the barn, the seasons, the history) and a gift shop second. Each board has a six-beat storyboard at desktop and at 390 wide.</p></header>
<main><div class="base"><b>Baseline (round 1, not one of the six):</b> a walnut slab waiting in a dark barn is lit by a slow beam until its grain wakes, and the eight gifts lift off it. Family (d) light and material. Built and judged already: <a href="../../rockledge-06-stack/site/index.html">06 stack</a>, <a href="../../rockledge-07-relight-concept/site/index.html">07 relight concept</a>.</div>
%s</main>%s<script src="../../01-road-in/site/kit.js"></script><script>
document.querySelectorAll('article canvas').forEach(cv=>{const W=640,H=400;K.cur={W,H};cv.width=W;cv.height=H;const c=cv.getContext('2d');SCENES[cv.dataset.n](c,W,H,+cv.dataset.i);K.stamp(c,W,H)});</script></body></html>""" % (CSS, cards, '')
    # kit must load before scenes: place kit first
    idx = idx.replace('</main><script src="../../01-road-in/site/kit.js"></script>', '</main><script src="../../01-road-in/site/kit.js"></script>' + scripts)
    d = ROOT / 'index' / 'site'; d.mkdir(parents=True, exist_ok=True); (d / 'index.html').write_text(idx, encoding='utf-8')
build()
