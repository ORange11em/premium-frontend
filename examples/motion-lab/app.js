const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const I=id=>`<svg viewBox="0 0 24 24" class="ic" aria-hidden="true">${icons[id]||''}</svg>`;
const read=(key,d)=>{try{return JSON.parse(localStorage.getItem('ml.'+key))??d}catch{return d}};
const save=(key,v)=>{try{localStorage.setItem('ml.'+key,JSON.stringify(v))}catch{}};
const fav=new Set(read('saved',[])),settings=read('prefs',{}),dialog=$('#details'),grid=$('#grid'),search=$('#search'),cards=new Map();
const curves={out:'cubic-bezier(.22,.68,.28,1)',linear:'linear',both:'ease-in-out',in:'ease-in',back:'cubic-bezier(.24,1.54,.48,1)'};
const labels={out:'Ease-out · ค่อย ๆ ชะลอ',linear:'Linear · ความเร็วคงที่',both:'Ease-in-out · เร่งแล้วผ่อน',in:'Ease-in · ค่อย ๆ เร่ง',back:'Overshoot · เด้งคืน'};
function easeAt(e,t){
 if(e==='linear')return t;
 const points={out:[.22,.68,.28,1],both:[.42,0,.58,1],in:[.42,0,1,1],back:[.24,1.54,.48,1]};
 const [x,y,w,z]=points[e];let lo=0,hi=1;
 const f=(u,a,b)=>3*u*(1-u)**2*a+3*u*u*(1-u)*b+u**3;
 for(let i=0;i<12;i++){const m=(lo+hi)/2;if(f(m,x,w)<t)lo=m;else hi=m}
 return f((lo+hi)/2,y,z)
}
let speed=1,section=0,opened=null,lab=null,lastRandom=null,previousFocus=null;
const opts=o=>settings[o.id]??={ms:o.ms,ease:o.curve,v:o.fields.map(f=>f[1])};
$$('[data-i]').forEach(el=>el.innerHTML=I(el.dataset.i));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function toggleDark(val){document.body.classList.toggle('dark',val);$('#theme').setAttribute('aria-checked',val);save('dark',val)}
toggleDark(read('dark',false));
$('#theme').onclick=()=>toggleDark(!document.body.classList.contains('dark'));
function menu(show){document.body.classList.toggle('navopen',show);$('#menu').setAttribute('aria-expanded',show);$('main').inert=show;$('.mobile').inert=show;if(!show&&matchMedia('(max-width:940px)').matches)$('#menu').focus({preventScroll:true})}
function find(){if(matchMedia('(max-width:940px)').matches)menu(true);search.focus();search.select()}
$('#menu').onclick=()=>{menu(true);$('#filters button').focus()};$('#lookup').onclick=find;$('#shade').onclick=()=>menu(false);
matchMedia('(max-width:940px)').addEventListener('change',()=>menu(false));
function filters(){
 $('#filters').innerHTML=groups.map(([ic,name],i)=>`${i===2?'<div class="section">หมวดหมู่</div>':''}<button data-filter="${i}" class="${section===i?'active':''}" aria-pressed="${section===i}">${I(ic)}${name}<span class="num">${i===0?items.length:i===1?fav.size:items.filter(o=>o.group===i).length}</span></button>`).join('');
}
function select(i){section=i;search.value='';menu(false);render();window.scrollTo(0,0)}
$('#filters').onclick=e=>{let btn=e.target.closest('[data-filter]');if(btn)select(+btn.dataset.filter)};
function filtered(){
 const terms=search.value.trim().toLowerCase().split(/\s+/);
 return items.filter(o=>(section===0||section===1&&fav.has(o.id)||section===o.group)&&terms.every(word=>[o.id,o.title,o.desc,o.tip,o.detail,groups[o.group][1],...o.fields.map(f=>f[0])].join(' ').toLowerCase().includes(word)))
}
const mark=o=>`<button class="book" data-book="${o.id}" aria-pressed="${fav.has(o.id)}" aria-label="บันทึก ${o.title}">${I('bookmark')}</button>`;
function render(){
 cards.forEach(card=>card.destroy());cards.clear();filters();const list=filtered(),term=search.value.trim();
 $('h1').textContent=section===0?'Microinteractions':groups[section][1];$('h1').classList.toggle('thai',!!section);
 $('#count').textContent=list.length+' ตัวอย่าง';$('.query').hidden=!term;$('.query span').textContent='ค้นหา “'+term+'”';
 $('#random').disabled=!list.length;
 $('#navresult').hidden=!term;$('#navresult').textContent='ดูผลการค้นหา ('+list.length+')';
 grid.innerHTML=list.map(o=>`<article class="card" id="card-${o.id}"><div class="stage"></div>${mark(o)}<div class="caption" data-detail="${o.id}"><div><h2>${o.title}</h2><p>${o.desc}</p></div><button class="tune" aria-label="ปรับค่า ${o.title}" title="ปรับค่า">${I('sliders-horizontal')}</button></div></article>`).join('');
 list.forEach(o=>cards.set(o.id,mount($('#card-'+o.id+' .stage'),o)));
 if(!list.length){grid.innerHTML=`<div class="empty">${I(term?'search-x':'bookmark')}<p>${term?'ไม่พบตัวอย่างที่ตรงกับคำค้นนี้':'ยังไม่มีรายการที่บันทึกไว้ กดที่คั่นมุมการ์ดเพื่อเก็บตัวอย่าง'}</p><button class="secondary">ดูตัวอย่างทั้งหมด</button></div>`;$('.empty button').onclick=()=>select(0)}
}
function bookmark(id){if(fav.has(id))fav.delete(id);else fav.add(id);save('saved',Array.from(fav));$$(`[data-book="${id}"]`).forEach(btn=>btn.setAttribute('aria-pressed',fav.has(id)));filters();if(section===1&&!dialog.open)render()}
grid.onclick=e=>{const m=e.target.closest('[data-book]'),d=e.target.closest('[data-detail]');if(m)bookmark(m.dataset.book);else if(d)details(items.find(o=>o.id===d.dataset.detail))};
search.oninput=()=>{section=0;render();window.scrollTo(0,0)};
$('#navresult').onclick=()=>{menu(false);search.blur()};
search.onkeydown=e=>{if(e.key==='Enter'){menu(false);search.blur()}};
$('.query button').onclick=()=>select(0);
$('#speed').onchange=e=>{speed=Number(e.target.value);$('#rateLabel').textContent=speed+'×'};
$('#random').onclick=()=>{const list=filtered();let choices=list.filter(o=>o!==lastRandom);if(!choices.length)choices=list;lastRandom=choices[Math.floor(Math.random()*choices.length)];if(lastRandom)details(lastRandom)};
function resetLab(o,play=false,e){
 lab?.destroy();lab=mount($('.preview .stage'),o);if(play)lab.play(e)
}
function controls(o){
 const p=opts(o);
 const range=(key,label,value,min,max,step,unit)=>`<label class="field"><span class="rlabel">${label}<output>${value} ${unit}</output></span><input aria-label="${label}" data-key="${key}" type="range" data-unit="${unit}" value="${value}" min="${min}" max="${max}" step="${step}"></label>`;
 const select=(key,label,value,values)=>`<label class="field"><span>${label}</span><div class="selectbox"><select data-key="${key}">${Object.entries(values).map(([key,name])=>`<option value="${key}" ${String(value)===key?'selected':''}>${name}</option>`).join('')}</select>${I('chevron-down')}</div></label>`;
 const hint={linear:'เคลื่อนที่ด้วยความเร็วคงที่',out:'เริ่มเร็วแล้วค่อย ๆ ชะลอเมื่อใกล้ถึงเป้าหมาย',in:'เริ่มช้าแล้วเร่งขึ้น เหมาะกับการเคลื่อนออก',both:'เร่งความเร็วช่วงกลาง แล้วค่อย ๆ ชะลอตอนจบ',back:'เคลื่อนเลยเป้าหมายเล็กน้อยแล้วเด้งคืน'};
 $('.controls').innerHTML=`<h3>ปรับแต่งค่า</h3>`+
 (o.ms?range('ms',o.id==='haptic'?'เวลาภาพจำลอง':o.id==='parallax'||o.id==='scroll'?'เวลาสาธิต':'ระยะเวลา · Duration',p.ms,50,Math.max(o.ms*2,1200),10,'ms'):'')+
 o.fields.map(([name,def,min,max,step,unit],i)=>Array.isArray(min)?select(i,name,p.v[i],min):range(i,name,p.v[i],min,max,step,unit)).join('')+
 (o.curve?select('ease','จังหวะ · Easing',p.ease,labels)+`<p class="hint">${hint[p.ease]}</p>`:'')+
 (speed===1?'':`<p class="hint">ความเร็วในการเล่น ${speed}×</p>`)+
 (reduced.matches?`<label class="hint"><input type="checkbox" id="allow" ${document.body.classList.contains('motion')?'checked':''}> แสดงการเคลื่อนไหวแม้ระบบเปิดโหมดลดการเคลื่อนไหว</label>`:'');
 $('.controls').oninput=e=>{
  let t=e.target,key=t.dataset.key;
  if(t.id==='allow'){document.body.classList.toggle('motion',t.checked);resetLab(o,t.checked);return}
  if(key==='ease'){p.ease=t.value;$('.hint').textContent=hint[p.ease]}
  else if(key==='ms')p.ms=+t.value;
  else p.v[key]=+t.value;
  if(t.type==='range')t.parentElement.querySelector('output').textContent=t.value+' '+t.dataset.unit;
  save('prefs',settings);
  if(t.type==='range')resetLab(o);else resetLab(o,!['focus','validation','haptic'].includes(o.id));
 };
 $('.controls').onchange=e=>{if(e.target.type==='range'&&!['focus','haptic','validation'].includes(o.id))resetLab(o,true)};
}
const closeBtn=`<button class="close" aria-label="ปิด">${I('x')}</button>`;
function open(){
 if(!dialog.open){previousFocus=document.activeElement;dialog.showModal()}
 dialog.scrollTop=0;$('.close').focus({preventScroll:true})
}
function details(o){
 opened=o;dialog.className='';
 dialog.innerHTML=`<div class="dhead"><h2 id="detailTitle">${o.title}</h2><div class="actions">${mark(o)}${closeBtn}</div></div>
 <div class="dbody"><div class="preview"><div class="stage"></div><p class="tip">${I('pointer')}<span>${o.tip}</span></p><p>${o.detail}</p></div>
 <div class="controls"></div></div><div class="dfooter"><button class="secondary" id="reset">${I('rotate-ccw')}คืนค่าเริ่มต้น</button><button class="primary" id="play">${I('play')}ลองเล่น</button></div>`;
 open();controls(o);resetLab(o);
 $('#reset').onclick=()=>{delete settings[o.id];save('prefs',settings);controls(o);resetLab(o)};
 $('#play').onclick=e=>{if(['state','optimistic','skeleton','shimmer'].includes(o.id))resetLab(o);lab.play(e);if(matchMedia('(max-width:780px)').matches)dialog.scrollTop=0};
}
dialog.onclick=e=>{const m=e.target.closest('[data-book]');if(m)bookmark(m.dataset.book);if(e.target.closest('.close'))dialog.close();if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
dialog.onclose=()=>{lab?.destroy();lab=null;dialog.innerHTML='';if(opened){const o=opened;opened=null;if(section===1||reduced.matches)render();else if(cards.has(o.id)){cards.get(o.id).destroy();cards.set(o.id,mount($('#card-'+o.id+' .stage'),o))}}previousFocus?.focus({preventScroll:true})};
$('#help').onclick=()=>{menu(false);dialog.className='guide';dialog.innerHTML=`<div class="dhead"><h2 id="detailTitle">วิธีใช้งาน Motion Lab</h2>${closeBtn}</div>
 <div class="help"><p><b>ลองเล่นจากการ์ด</b><br>แตะปุ่ม ชี้เมาส์ ลาก หรือเลื่อนในภาพตัวอย่าง ถ้าใช้จอสัมผัส ให้ลองแตะที่วัตถุเพื่อสาธิตได้</p>
 <p><b>ปรับค่าเฉพาะตัวอย่าง</b><br>กดชื่อหรือปุ่มรูปตัวเลื่อนบนการ์ดเพื่ออ่านวิธีเล่น ปรับค่า แล้วกด “ลองเล่น” ดูผล เลือก “คืนค่าเริ่มต้น” เพื่อเริ่มใหม่</p>
 <p><b>เปรียบเทียบความเร็ว</b><br>เลือก 0.5× ที่ด้านบนเพื่อดูภาพช้าลงครึ่งหนึ่ง ค่าความเร็วใช้กับการเล่นครั้งถัดไป เวลาสั่นจริงและการลากด้วยมือขึ้นกับอุปกรณ์</p>
 <p><b>บันทึกไว้ลองต่อ</b><br>กดที่คั่นมุมขวาบนของการ์ด รายการที่บันทึกและค่าที่ปรับจะอยู่ในเบราว์เซอร์นี้ ตัวอย่างการส่งข้อมูลทั้งหมดเป็นการจำลอง</p>
 <p><kbd>/</kbd> ค้นหา &nbsp; <kbd>Esc</kbd> ปิดหน้าต่าง &nbsp; <kbd>Tab</kbd> เลื่อนโฟกัส</p></div>`;open()};
document.addEventListener('keydown',e=>{if(dialog.open)return;if(e.key==='Escape'){if(document.body.classList.contains('navopen'))menu(false);else{search.blur();if(search.value)select(0)}}if(e.key==='/'&&!e.target.matches('input,select')){e.preventDefault();find()}});
window.addEventListener('scroll',()=>$('#top').hidden=scrollY<520,{passive:true});
$('#top').onclick=()=>window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
render()
