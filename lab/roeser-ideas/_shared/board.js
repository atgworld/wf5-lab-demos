// Shared concept-board builder. Each page calls board({...}). Frames are one scene at six states (--p 0..1).
function board(c){
  const $=(h)=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild};
  const app=document.getElementById('app');
  document.title="Roeser's Bakery - idea "+c.num+": "+c.title;
  app.innerHTML=`<p class="top"><a href="../../index/site/index.html">All six ideas</a> &middot; Roeser's Bakery &middot; concept board ${c.num}</p>
  <h1>${c.title}</h1>
  <div class="chips"><span>Family: ${c.family}</span><span class="alt">${c.where}</span><span class="alt">Difficulty ${c.diff}/5</span><span class="alt">Visuals: ${c.visuals}</span></div>
  <div class="ns"><small>Northstar</small>${c.north}</div>
  <h2>Storyboard, phone (390 layout, scaled)</h2><div class="strip ph" id="sp"></div>
  <h2>Storyboard, desktop (1440 layout, scaled)</h2><div class="strip dk" id="sd"></div>
  ${c.live?`<h2>${c.live.title}</h2><div class="live" id="live"></div>`:''}
  <h2>Decision notes</h2><div class="two"><article><h3>Why it is this way</h3><p class="note">${c.why}</p></article><article><h3>What could be better</h3><p class="note">${c.better}</p></article></div>
  <p class="note" style="margin-top:18px">Every picture on this page is either the bakery's own public photo or a synthesised stand-in (labelled CONCEPT). Business words are the bakery's own; nothing here is an invented claim, price or review. Unofficial redesign concept.</p>`;
  const mk=(kind,f,i)=>`<figure><div class="frame ${kind}"><div class="scene s${c.num}" style="--p:${f.p??0}">${c.scene(f,i,kind)}</div></div><figcaption><b>${i+1}.</b> ${f.cap}</figcaption></figure>`;
  c.frames.forEach((f,i)=>{sp.append($(mk('ph',f,i)));sd.append($(mk('dk',f,i)))});
  if(c.live){const L=document.getElementById('live');c.live.build(L)}
  if(c.after)c.after();
}
