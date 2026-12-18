let serial=0;
function mount(stage,item){
 const {id}=item,uid='grad'+(++serial),p=opts(item),[a,b,c]=p.v,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.body.classList.contains('motion');
 stage.style.setProperty('--tone',tones[item.tone][0]);stage.style.setProperty('--wash',tones[item.tone][1]);
 stage.innerHTML='<div class="unit"></div>';
 const box=stage.firstChild,q=s=>box.querySelector(s),all=s=>Array.from(box.querySelectorAll(s));
 const ctrl=new AbortController(),on=(el,ev,fn,o={})=>el.addEventListener(ev,fn,{...o,signal:ctrl.signal});
 let demo,live=true,run=0,locked=false,flip=false,stopFrame=0,el;const timers=new Set;
 const duration=ms=>Math.max(1,(reduced?1:ms)/speed);
 const later=(fn,ms)=>{const timer=setTimeout(()=>{timers.delete(timer);if(live)fn()},ms/speed);timers.add(timer);return timer};
 const anim=(el,frames,ms=p.ms,e=p.ease,extra={})=>el.animate(frames,{duration:duration(ms),easing:curves[e]||e||"linear",...extra});
 const frames=(el,values,ms,extra)=>anim(el,values.map(transform=>({transform})),ms,p.ease,extra);
 const move=(el,value,ms=p.ms,curve=p.ease)=>{const old=getComputedStyle(el).transform;el.style.transform=value;anim(el,[{transform:old},{transform:value}],ms,curve)};
 const pop=(el,ms=p.ms)=>frames(el,['scale(.78)','scale(1)'],ms);
 const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
 const status=t=>{let node=q('.status');if(node)node.textContent=t};
 const note=(text='')=>`<span class="status" aria-live="polite">${text}</span>`;
 const button=(cls,content,label=item.tip)=>`<button class="${cls}" type="button" aria-label="${label}">${content}</button>`;
 const scene='<span class="land"><i></i><i></i><i></i></span>';
 const dataCard=`<span class="dot">${I('music-2')}</span><span class="lines"><strong>Morning Mix</strong><small>12 เพลง</small></span>`;
 const bones='<span class="dot"></span><span class="lines"><b></b><b></b></span>';
 const html=markup=>{box.innerHTML=markup;return q('button')};
 const btn=(cls,content)=>html(button(cls,content));
 const action=(target,fn)=>{demo=fn;on(target,'click',ev=>fn(ev))};
 const apply=(el,styles,ms=p.ms)=>{const prev={};for(let key in styles)prev[key]=getComputedStyle(el)[key];Object.assign(el.style,styles);anim(el,[prev,styles],ms)};
 const cycle=(fn,ms=p.ms)=>{cancelAnimationFrame(stopFrame);let start=performance.now(),dur=duration(ms);function tick(now){if(!live)return;let t=clamp((now-start)/dur,0,1);fn(t);if(t<1)stopFrame=requestAnimationFrame(tick)}stopFrame=requestAnimationFrame(tick)};
 const wrap=(el,rx,ry)=>{let r=el.getBoundingClientRect();return [(rx-r.left)/r.width-.5,(ry-r.top)/r.height-.5]};
 const track=(el,fn,out)=>{on(stage,'pointermove',e=>{if(e.pointerType==='touch'&&!e.buttons)return;fn(...wrap(el,e.clientX,e.clientY))});on(stage,'pointerdown',e=>fn(...wrap(el,e.clientX,e.clientY)));on(stage,'pointerleave',out);on(stage,'pointercancel',out);on(stage,'pointerup',e=>{if(e.pointerType!=='mouse')out()})};
 const gesture=(el,drag,end,tap,start=()=>{})=>{
  let x,y,t,vx,prev,active=false,moved=false,dx=0,dy=0;
  on(el,'pointerdown',e=>{if(e.button!==0||active)return;active=true;moved=false;dx=dy=vx=0;x=prev=e.clientX;y=e.clientY;t=performance.now();el.setPointerCapture(e.pointerId);start()});
  on(el,'pointermove',e=>{if(!active)return;let now=performance.now(),ratio=box.offsetWidth/box.getBoundingClientRect().width;dx=(e.clientX-x)*ratio;dy=(e.clientY-y)*ratio;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;vx=(e.clientX-prev)*ratio/Math.max(5,now-t);prev=e.clientX;t=now;if(moved)drag(dx,dy)});
  const finish=e=>{if(!active)return;active=false;if(e.type==="pointercancel"){end(0,0,0);return}if(moved)end(dx,dy,performance.now()-t>100?0:vx);else tap()};
  on(el,'pointerup',finish);on(el,'pointercancel',finish);on(el,'click',e=>{if(e.detail===0)tap()});demo=tap;
 };
 function burst(n,power,ms,heart=false){
   if(reduced)return;
   const colors=['#7265fc','#fc397f','#fda71a','#10caa2','#2a99fe','#fc6247'];
   for(let j=0;j<n;j++){
    let s=document.createElement('i'),theta=(j+Math.random())/n*Math.PI*2,r=heart?45+Math.random()*24:power*(.5+Math.random()*.94),dx=Math.cos(theta)*r*1.31,dy=heart?Math.sin(theta)*r:(Math.sin(theta)*.45-.83)*r;
    s.className='particle';s.style.cssText=`height:${heart?6:11}px;width:6px;border-radius:${heart?6:1.5}px;background:${heart?'#ff4074':colors[j%6]}`;box.append(s);
    const part=anim(s,Array.from({length:24},(_,k)=>{const t=k/23;return {transform:`translate(${dx*(1-(1-t)**2)}px,${dy*(heart?t:t*2.4)+(heart?0:385*t*t)}px) rotate(${600*t}deg) scale(${1-t*.4})`,opacity:Math.min(1,(1-t)*3)}}),ms*(.8+Math.random()*.35),'linear');part.onfinish=()=>s.remove();
   }
 }

 switch(id){
 case 'toggle':{
  el=btn('sunset',`<svg class="clouds" viewBox="0 0 158 76" width="158" height="76">
  <path fill="#fff" opacity=".72" d="M74 79q-1-14 14-14 4-16 17-12 9-20 28-12Q146 15 165 32v48Z"/>
  <path fill="#f7fbff" d="M52 80q4-14 20-9 7-13 25-5 11-17 30-10 7-12 16-6 11-14 20-7v36Z"/>
  <path fill="#fff" d="M76 31a6 6 0 0 1 6-6 10 10 0 0 1 19-2 7 7 0 0 1 9 8Z"/>
  <path fill="white" opacity=".75" d="M116 17q0-4 4-4 4-10 10 0 5-1 6 4Z"/></svg>
  <div class="night"><svg width="158" height="76" viewBox="0 0 158 76" fill="white">${Array.from({length:13},(_,i)=>`<circle cx="${14+(i*27)%80}" cy="${12+(i*43)%54}" r="${i%3*.5+.65}"/>`).join('')}<path d="m46 16 1.7 6L54 24l-6.3 2-1.7 6-2-6-6-2 6-2zm23 29 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z"/></svg></div>
  <span class="orb" style="width:${a}px;height:${a}px;left:${38-a/2}px"><i></i></span>`);
  el.setAttribute('role','switch');el.setAttribute('aria-checked','false');
  action(el,()=>{flip=!flip;el.setAttribute('aria-checked',flip);move(q('.orb'),`translateX(${flip?82:0}px)`);for(let part of [q('.night'),q('.orb i')])apply(part,{opacity:flip?'1':'0'});apply(q('.orb'),{boxShadow:flip?'0 0 18px #eeeaff96':'0 0 18px #ffe372cc'})});break}
 case 'press':{
  el=btn('heartbtn',`<svg viewBox="0 0 54 50"><defs><linearGradient id="${uid}" x2=".2" y2="1"><stop stop-color="#ff829d"/><stop offset=".43" stop-color="#ff406b"/><stop offset="1" stop-color="#ef1246"/></linearGradient></defs><path d="M27 47C20 42 2 31 2 17 2 2 19-2 27 9 36-2 52 2 52 17 52 31 34 43 27 47Z" fill="url(#${uid})" stroke="#ff3d69" stroke-width=".8"/><path d="M7 14Q10 5 19 8" stroke="#ffcee0" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/></svg>`);
  const down=()=>move(el,`scale(${1-a/100})`,p.ms,'out'),up=()=>move(el,'scale(1)',p.ms*1.5);
  on(el,'pointerdown',down);on(el,'pointerup',up);on(el,'pointercancel',up);on(el,'pointerleave',up);
  el.setAttribute('aria-pressed','true');
  action(el,(e)=>{if(!e?.detail){down();later(up,p.ms)}flip=!flip;el.classList.toggle('off',flip);el.setAttribute('aria-pressed',!flip);burst(11,1,p.ms*3,true)});break}
 case 'magnet':{
  el=btn('mag',I('sparkles')+'Hover me'+`<svg class="fakeCursor" width="35" height="37" viewBox="0 0 35 37"><path stroke="white" stroke-width="2.5" stroke-linejoin="round" fill="#222331" d="M4 3Q3 1 6 2L31 18Q33 20 30 21L19 22 13 32Q11 35 10 31Z"/></svg>`);
  const point=(x,y)=>{q('.fakeCursor').style.opacity=0;move(el,`translate(${clamp(x*2,-1,1)*a}px,${clamp(y*2,-1,1)*a}px)`,p.ms,'out')};
  const home=()=>{q('.fakeCursor').style.opacity=1;move(el,'translate(0,0)')};track(box,point,home);
  action(el,()=>{point(.5,-.36);later(home,p.ms+120)});break}
 case 'confetti':{
  el=btn('party',`<svg viewBox="0 0 124 124">
  <defs><linearGradient id="${uid}" x1="0" y1="0" x2=".9" y2=".9"><stop stop-color="#e67308"/><stop offset=".43" stop-color="#ffec59"/><stop offset=".7" stop-color="#ffac1f"/><stop offset="1" stop-color="#f47103"/></linearGradient>
  <linearGradient id="${uid}p" x1="0" x2=".9" y1="0" y2=".9"><stop stop-color="#e61251"/><stop offset=".45" stop-color="#ff709c"/><stop offset=".9" stop-color="#d60943"/></linearGradient></defs>
  <path fill="url(#${uid})" d="M43 46 19 104Q16 113 25 110L85 87Z"/>
  <path fill="url(#${uid}p)" d="M26 87 30 77Q38 92 51 100L42 104Q31 98 26 87M35 65 40 54Q53 78 76 91L64 95Q44 85 35 65"/>
  <ellipse rx="30" ry="12" cx="64" cy="66" transform="rotate(44 64 66)" fill="#941449" stroke="#ffb02b" stroke-width="4"/>
  <g fill="none" stroke-width="4.8" stroke-linecap="round"><path d="M59 56Q72 36 59 33C48 31 52 46 62 36Q70 28 60 15" stroke="#ff3b86"/><path d="M73 67Q83 53 96 60Q104 65 100 70C94 76 85 62 105 55" stroke="#6e48ff"/><path stroke="#3385fa" d="M66 61Q69 46 82 45"/><path stroke="#22caa0" d="m46 35-4-10M93 82l12 2"/></g>
  <path d="m92 16 3 9 10 3-10 4-3 9-3-9-10-4 10-3Z" fill="#ffac11"/><path d="m21 49 3 7 7 2-7 3-3 7-3-7-7-3 7-2Z" fill="#ffc72c"/><circle cx="33" cy="38" r="3.7" fill="#7547fc"/><circle cx="112" cy="41" r="3.7" fill="#ff4373"/><path d="m75 9 6 2-3 7-6-2Z" fill="#18c896"/><path d="m84 50 4-7 6 3-4 7Z" fill="#fc5a28"/></svg>`);
  action(el,()=>{burst(a,b,p.ms);frames(el,['scale(1)','translate(-7px,8px) rotate(-12deg) scale(.88)','scale(1.08)','scale(1)'],Math.min(500,p.ms))});break}
 case 'morph':{
  el=btn('morph',[-11,0,11].map(y=>`<i style="height:${a}px;transform:translateY(${y}px)"></i>`).join(''));
  action(el,()=>{flip=!flip;all('i').forEach((l,i)=>move(l,flip?(i===1?'scaleX(0)':`rotate(${(1-i)*45}deg)`):`translateY(${(i-1)*11}px)`))});break}
 case 'counter':{
  let n=128;
  el=btn('digits',Array.from('128').map(x=>`<i><span>${x}</span></i>`).join(''));
  action(el,()=>{let next=(n+a)%1000;const old=String(n).padStart(3,'0');all('i').forEach((l,i)=>{let end=String(next).padStart(3,'0')[i],steps=Math.min(10,Math.floor((n+a)/10**(2-i))-Math.floor(n/10**(2-i)));if(!steps)return;
    l.innerHTML=Array.from({length:steps+1},(_,j)=>`<span style="transform:translateY(${(j-steps)*100}%)">${j? (10+Number(end)-steps+j)%10:old[i]}</span>`).join('');
    Array.from(l.children).forEach((node,j)=>frames(node,[`perspective(180px) translateY(${j*100}%) rotateX(${j*35}deg)`,`perspective(180px) translateY(${(j-steps)*100}%) rotateX(${(j-steps)*35}deg)`],p.ms));
  });n=next;el.setAttribute('aria-label',`เพิ่มค่า ตอนนี้ ${n}`)});break}
 case 'hover':{
  el=btn('pill ink',I('layers')+'Hover me');
  const enter=()=>apply(el,{transform:`translateY(${-a}px)`,boxShadow:`0 ${a*2}px ${a*3+5}px #13164145`});
  const leave=()=>apply(el,{transform:'translateY(0)',boxShadow:'0 4px 7px #13164120'});
  on(el,'pointerenter',enter);on(el,'pointerleave',leave);action(el,()=>{enter();later(leave,p.ms+320)});break}
 case 'ripple':{
  el=btn('pill ripple',I('waves')+'Tap anywhere');
  action(el,e=>{const [x,y]=e?.detail?wrap(el,e.clientX,e.clientY):[0,0];let r=document.createElement('i');el.append(r);r.style.cssText=`width:${a*2}px;height:${a*2}px;left:calc(${50+x*100}% - ${a}px);top:calc(${50+y*100}% - ${a}px)`;anim(r,[{transform:'scale(0)',opacity:1},{transform:'scale(1)',opacity:0}]).onfinish=()=>r.remove()});break}
 case 'scale':el=btn('gold tile',I('star'));action(el,()=>{flip=!flip;move(el,`scale(${flip?a/100:1})`)});break;
 case 'focus':{
  html(`<input aria-label="ชื่อของคุณ" placeholder="ชื่อของคุณ">`);el=q('input');
  on(el,'focus',()=>apply(el,{outline:'0 solid transparent',boxShadow:`0 0 0 ${b}px #fff,0 0 0 ${a+b}px #4266ff`}));
  on(el,'blur',()=>apply(el,{boxShadow:'0 0 0 1px #c2cce2'}));demo=()=>{el.blur();el.focus()};break}
 case 'haptic':{
  el=html(`<div class="stack">${button('tile',I('smartphone'))}${note('แตะเพื่อลองสั่น')}</div>`);
  action(el,e=>{let ok=false;try{ok=!!(e?.isTrusted&&navigator.vibrate?.(Array.from({length:b*2-1},(_,j)=>j%2?60:a)))}catch{}
    status(ok?'ส่งสัญญาณสั่นแล้ว':'แสดงภาพจำลองการสั่น');frames(el,['rotate(0deg)','rotate(9deg)','rotate(-9deg)','rotate(0deg)'],p.ms/b,{iterations:b})});break}
 case 'state':{
  const original=I('bookmark')+'บันทึก';el=btn('pill',original);el.style.width='154px';
  action(el,()=>{if(locked)return;locked=true;el.setAttribute('aria-busy','true');el.innerHTML=I('loader-circle')+'กำลังบันทึก';frames(q('svg'),['rotate(0deg)','rotate(360deg)'],640,{iterations:Math.ceil(a/640)});later(()=>{el.innerHTML=I('check')+'บันทึกแล้ว';el.style.background='#059b74';pop(el);el.setAttribute('aria-busy','false');later(()=>{el.style.background='';el.innerHTML=original;locked=false},1000+p.ms)},a)});break}
 }


 switch(id){
 case 'page':{
  el=btn('mini',`<section>${I('sun')}Day</section><section class="b" style="transform:translateX(100%)">${I('moon')}Night</section>`);
  action(el,()=>{flip=!flip;all('section').forEach((s,i)=>{const entering=i===Number(flip), sign=flip?1:-1;s.style.transform=entering?'none':`translateX(${-sign*100}%)`;anim(s,[{transform:`translateX(${entering?sign*a:0}%)`,opacity:entering?0:1},{transform:`translateX(${entering?0:-sign*a}%)`,opacity:entering?1:0}])})});break}
 case 'shared':{
  el=btn('pad line',`<div style="border-radius:9px;width:56px;height:56px">${scene}</div><span>เชียงดาว<br><small>เชียงใหม่</small></span>`);
  action(el,()=>{flip=!flip;q('button>span').hidden=flip;el.style.padding=flip?'6px':'12px';apply(q('button>div'),{width:flip?a+'px':'56px',height:flip?'115px':'56px'})});break}
 case 'layout':
 case 'flip':{
  const layout=id==='layout',colors=['#4868ff','#f96999','#1ac6a0','#f8ae30'];
  el=btn(layout?'layout':'flips',colors.slice(0,layout?4:3).map((color,i)=>`<i style="background:${color}">${layout?'':'ABC'[i]}</i>`).join(''));el.style.gap=a+'px';
  action(el,()=>{const set=all('i'),before=set.map(n=>n.getBoundingClientRect());flip=!flip;
    if(layout)el.style.gridTemplateColumns=flip?'1fr':'1fr 1fr';else el.append(el.firstChild);
    const k=el.offsetWidth/el.getBoundingClientRect().width;
    set.forEach((s,i)=>{let from=before[i],to=s.getBoundingClientRect();s.style.transformOrigin='0 0';frames(s,[`translate(${(from.x-to.x)*k}px,${(from.y-to.y)*k}px) scale(${from.width/to.width},${from.height/to.height})`,'none'])})});break}
 case 'stagger':{
  el=btn('stagger',[32,56,86,66,44,74,52].map(n=>`<i style="height:${n}px"></i>`).join(''));
  action(el,()=>all('i').forEach((n,i)=>anim(n,[{transform:`translateY(${b}px) scaleY(.3)`,opacity:0},{transform:'none',opacity:1}],p.ms,p.ease,{delay:reduced?0:i*a/speed,fill:'backwards'})));break}
 case 'fade':case 'reveal':case 'slide':{
  el=btn('mini',scene+(id==='slide'?'<span class="drawer"><b></b><b></b><b></b></span>':''));
  action(el,()=>{flip=!flip;if(id==='slide')move(q('.drawer'),`translateX(${flip?-a:0}%)`);else if(id==='fade'){apply(q('.land'),{opacity:flip?String(a/100):'1'});el.style.background='#fff url("mark.svg") center / 40px no-repeat'}else anim(q('.land'),[{clipPath:`circle(0% at ${a}% 50%)`},{clipPath:`circle(120% at ${a}% 50%)`}])});break}
 case 'scroll':case 'parallax':{
  const par=id==='parallax';el=btn('mini simScroll',par?scene:I('box')+'<i class="bar"></i>');
  let pos=0,start=0;
  function render(v){pos=clamp(v,0,1);if(par)all('i').forEach((layer,j)=>layer.style.transform=`translateY(${-pos*a*(j+1)/4}px)`);else{q('svg').style.transform=`rotate(${a*pos}deg) scale(${1+pos*.65})`;q('.bar').style.width=(pos*100)+'%'}}
  on(el,'wheel',e=>{if((e.deltaY>0&&pos<1)||(e.deltaY<0&&pos>0)){e.preventDefault();cancelAnimationFrame(stopFrame);render(pos+e.deltaY/350)}},{passive:false});
  gesture(el,(_,y)=>render(start-y/88),()=>{},()=>{const from=pos;const to=pos>.5?0:1;cycle(t=>render(from+(to-from)*easeAt(p.ease,t)))},()=>{cancelAnimationFrame(stopFrame);start=pos});render(.18);break}
 case 'choreo':{
  el=btn('skel pad',dataCard);
  action(el,()=>[el,q('.dot'),q('.lines')].forEach((n,i)=>anim(n,[{transform:i?'translateY(16px)':'scale(.7)',opacity:0},{transform:'none',opacity:1}],p.ms,p.ease,{delay:reduced?0:a*i/speed,fill:'backwards'})));break}
 case 'view':{
  el=html(`<div class="stack">${button('pill ink',I('grid-2x2')+'Gallery')}${note(document.startViewTransition?'View Transitions API':'ภาพเคลื่อนไหวสำรอง')}</div>`);
  action(el,()=>{if(locked)return;flip=!flip;function update(){el.innerHTML=flip?I('list')+'List view':I('grid-2x2')+'Gallery';el.style.background=flip?'#4965ed':''}
    if(!document.startViewTransition||reduced){update();frames(el,[`translateY(${a}px)`,'none']);return}
    locked=true;el.style.viewTransitionName='sample';const tr=document.startViewTransition(update);
    tr.ready.then(()=>{for(const which of ['old','new']){const isNew=which==='new';document.documentElement.animate([{opacity:isNew?0:1,transform:`translateY(${isNew?a:0}px)`},{opacity:isNew?1:0,transform:`translateY(${isNew?0:-a}px)`}],{duration:duration(p.ms),easing:curves[p.ease],pseudoElement:`::view-transition-${which}(sample)`})}}).catch(()=>{});
    tr.finished.finally(()=>{el.style.viewTransitionName='';locked=false})});break}
 case 'skeleton':case 'shimmer':{
  el=btn('pad skel',bones);
  action(el,()=>{if(locked)return;locked=true;
   if(id==='skeleton'){el.innerHTML=bones;anim(el,[{opacity:1},{opacity:.45},{opacity:1}],a,'linear');later(()=>{el.innerHTML=dataCard;anim(el,[{opacity:0},{opacity:1}]);locked=false},a)}
   else{let shine=document.createElement('i');shine.className='shine';el.append(shine);shine.style.width=a+'%';frames(shine,['translateX(-100%)',`translateX(${10000/a}%)`],p.ms,{iterations:2}).onfinish=()=>{shine.remove();locked=false}}
  });break}
 case 'optimistic':{
  el=html(`<div class="stack">${button('pill ink',I('heart')+' 128')}${note('ลองกดถูกใจ')}</div>`);
  const paint=()=>{el.innerHTML=I('heart')+(128+Number(flip));if(flip)q('svg').style.cssText='fill:#ff5b82;color:#ff5b82';pop(q('svg'))};
  action(el,()=>{if(locked)return;locked=true;flip=!flip;paint();status('กำลังส่ง…');later(()=>{if(b){flip=!flip;paint()}status(b?'ส่งไม่สำเร็จ คืนค่าเดิมแล้ว':'บันทึกแล้ว');locked=false},a)});break}
 case 'toast':{
  el=btn('pill ink',I('copy')+'คัดลอก');action(el,()=>{let n=++run;q('.msg')?.remove();box.insertAdjacentHTML('beforeend',`<div role="status" class="msg">${I('circle-check')}คัดลอกแล้ว</div>`);const m=q('.msg');anim(m,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}]);later(()=>{if(n===run)anim(m,[{opacity:1},{opacity:0}]).onfinish=()=>m.remove()},a+p.ms)});break}
 case 'snack':{
  el=html(`${button('pad',I('trash-2')+'ลบรูปภาพ')}<div class="snack" hidden>ลบรูปแล้ว${button('',"เลิกทำ","เลิกทำ")}</div>`);
  const m=q('.snack');function reset(){run++;flip=false;m.hidden=true;el.innerHTML=I('trash-2')+'ลบรูปภาพ';pop(el)}
  action(el,()=>{if(flip)return reset();flip=true;el.innerHTML=I('plus')+'เพิ่มรูปภาพ';const r=++run;m.hidden=false;frames(m,['translateY(25px)','none']);later(()=>{if(r===run)m.hidden=true},a+p.ms)});on(m.querySelector('button'),'click',reset);break}
 case 'validation':{
  html(`<div class="stack"><input placeholder="ชื่อผู้ใช้" aria-label="ชื่อผู้ใช้" autocomplete="off">${note('อย่างน้อย '+a+' ตัวอักษร')}</div>`);el=q('input');
  function validate(){let left=a-Array.from(el.value.trim()).length;status(left>0?'เหลืออีก '+left+' ตัวอักษร':'✓ ใช้ชื่อนี้ได้');q('.status').className='status '+(left>0?'error':'ok');el.setAttribute('aria-invalid',left>0);pop(q('.status'))}
  on(el,'input',validate);demo=()=>{el.value=el.value?'':'Motion';validate()};break}
 case 'success':{
  el=btn('check',`<svg viewBox="0 0 50 50"><path d="M7 26L19 38L43 12" fill="none" stroke="#fff" stroke-width="${a}" pathLength="1" stroke-dasharray="1" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
  action(el,()=>{pop(el);anim(q('path'),[{strokeDashoffset:'1'},{strokeDashoffset:'0'}])});break}
 case 'error':{
  el=html(`<div class="stack">${button('pad',I('lock-keyhole')+'ส่งรหัส')}${note('ทดสอบรหัสผิด')}</div>`);action(el,()=>{q('.status').classList.add('error');status('รหัสไม่ถูกต้อง ลองอีกครั้ง');frames(el,[0,-a,a,-a*.67,a*.67,-a*.33,0].map(n=>`translateX(${n}px)`))});break}
 case 'empty':{
  el=btn('pad stack',I('inbox')+'ยังไม่มีรายการ<span class="ok">+ เพิ่มรายการ</span>');
  const orig=el.innerHTML;action(el,()=>{flip=!flip;el.innerHTML=flip?I('file-text')+'บันทึกใหม่<span class="error">ลบรายการ</span>':orig;anim(el,[{opacity:0,transform:`translateY(${a}px)`},{opacity:1,transform:'none'}])});break}
 case 'progress':{
  el=btn('progress',`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#d7dff9" stroke-width="8"/><circle cx="50" cy="50" r="44" stroke="#4165ff" fill="none" pathLength="100" stroke-width="8" stroke-dasharray="100" stroke-linecap="round"/></svg><span></span>`);
  const draw=x=>{const n=Math.round(x*a);q('circle:last-child').style.strokeDashoffset=100-n;q('span').textContent=n+'%'};draw(.63);action(el,()=>cycle(t=>draw(clamp(easeAt(p.ease,t),0,1))));break}
 case 'undo':{
  el=html(`<div class="stack"><span class="swatch"></span><div class="line">${button('pill tiny','เปลี่ยนสี')}${button('tiny ink','เลิกทำ','เลิกทำ')}</div></div>`);
  const colors=['#ffa949','#ee6c87','#35c293','#8456f9','#4165ff'],undo=all('button')[1],hist=[0];
  const paint=()=>{apply(q('.swatch'),{backgroundColor:colors[hist.at(-1)]});undo.disabled=hist.length<2;undo.textContent=`เลิกทำ (${hist.length-1})`};
  action(el,()=>{hist.push((hist.at(-1)+1)%5);if(hist.length>a+1)hist.shift();paint()});on(undo,'click',()=>{hist.pop();paint()});paint();break}
 }


 switch(id){
 case 'drag':{
  el=html(`<div class="dragzone">${button('drags',I('box'))}<span class="target" style="width:${a}px;height:${a}px">${I('plus')}</span></div>`);const to=214-a/2-26;let x=0;
  const place=v=>{x=v;move(el,`translateX(${x}px)`);el.style.background=v?'#11b288':''};
  gesture(el,(dx,y)=>el.style.transform=`translate(${clamp(dx+x,-12,176)}px,${clamp(y,-66,66)}px)`,(dx,y)=>place(Math.abs(x+dx-to)<=a/2&&Math.abs(y)<=a/2?to:0),()=>place(x?0:to));break}
 case 'reorder':{
  html(`<div class="stack" style="gap:${a}px">`+['Explore','Design','Build'].map(t=>button('reorder',I('grip-vertical')+t,'ย้าย '+t)).join('')+'</div>');
  all('button').forEach(node=>{
    const row=()=>all('button').indexOf(node),h=()=>node.offsetHeight+a;
    const shift=(dy,drop=false)=>{const arr=all('button'),i=row(),to=clamp(i+Math.round(dy/h()),0,2);
      if(drop){arr.splice(i,1);arr.splice(to,0,node);const prev=arr.map(el=>el.getBoundingClientRect().top);
        arr.forEach(el=>{node.parentNode.append(el);el.style.transform='';el.style.zIndex=''});
        arr.forEach((el,k)=>frames(el,[`translateY(${(prev[k]-el.getBoundingClientRect().top)*el.offsetHeight/el.getBoundingClientRect().height}px)`,'none']));return}
      arr.forEach((n,j)=>{if(n===node){n.style.transform=`translateY(${clamp(dy,-i*h()-10,(2-i)*h()+10)}px)`;n.style.zIndex=2}
       else n.style.transform=`translateY(${(j<i&&j>=to?1:j>i&&j<=to?-1:0)*h()}px)`})};
    gesture(node,(_,y)=>shift(y),(_,y)=>shift(y,true),()=>shift((row()===2?-2:1)*h(),true));
  });demo=()=>q('button').click();break}
 case 'swipe':{
  html(`<div class="swipebox">${button('del',I('trash-2'),'ลบรายการ')}${button('swipe pad',I('mail')+'ข้อความใหม่')}</div>`);
  el=q('.swipe');const set=open=>{flip=open;move(el,`translateX(${open?-68:0}px)`);q('.del').disabled=!open};
  const orig=el.innerHTML;let gone=false;
  gesture(el,x=>{if(!gone)el.style.transform=`translateX(${clamp(x-(flip?68:0),-75,0)}px)`},x=>set(!gone&&x-(flip?68:0)<=-a),()=>{if(gone){el.innerHTML=orig;gone=false;set(false)}else set(!flip)});
  q('.del').disabled=true;on(q('.del'),'click',()=>{gone=true;set(false);el.innerHTML=I('undo-2')+'คืนข้อความ'});break}
 case 'refresh':{
  el=html(`<div class="stack">${button("pull pad",I('refresh-cw')+'<b>Feed 01</b>')}${note('ดึงลงเพื่อโหลดใหม่')}</div>`);
  function refresh(){if(locked)return;locked=true;status('กำลังโหลด…');move(el,'translateY(10px)');frames(q('svg'),['rotate(0deg)','rotate(360deg)'],b);later(()=>{q('b').textContent='Feed '+String(++run+1).padStart(2,'0');status('อัปเดตแล้ว');move(el,'none');locked=false},b)}
  gesture(el,(_,y)=>{if(locked)return;el.style.transform=`translateY(${clamp(y*.5,0,45)}px)`;q('svg').style.transform=`rotate(${y*3}deg)`;status(y>=a?'ปล่อยเพื่อโหลด':'ดึงต่ออีกนิด')},(_,y)=>{q('svg').style.transform='';if(y>=a)refresh();else{move(el,'none');status('ดึงลงเพื่อโหลดใหม่')}},refresh);break}
 case 'rubber':case 'spring':{
  let spring=id==='spring';el=btn(spring?'ball rubber spring':'rubber',spring?'':I('move'));
  const drag=(x,y)=>{const factor=spring?1:1/(1+Math.hypot(x,y)*a/5600);el.style.transform=`translate(${clamp(x*factor,-82,82)}px,${clamp(y*factor,-55,55)}px)`};
  function release(x,y){if(!spring){move(el,'translate(0,0)');return}
   let k=1,v=0,positions=[1];for(let i=0;i<1100;i++){v+=(-a*k-b*v)/c/120;k+=v/120;positions.push(k);if(Math.abs(k)<.001&&Math.abs(v)<.02)break}
   let X=clamp(x,-82,82),Y=clamp(y,-55,55);el.style.transform='none';anim(el,positions.map(t=>({transform:`translate(${X*t}px,${Y*t}px)`})),positions.length*1000/120,'linear')}
  gesture(el,drag,release,()=>{drag(90,-35);later(()=>release(90,-35),100)},()=>el.getAnimations().forEach(an=>an.cancel()));break}
 case 'snap':case 'inertia':{
  const snap=id==='snap',gap=170/(a-1);
  el=btn('track',(snap?Array.from({length:a},(_,i)=>`<b style="left:${15+i*gap}px"></b>`).join(''):'')+'<span class="ball"></span>');
  let pos=snap?0:35,origin=0;
  const paint=x=>{pos=clamp(x,0,170);q('.ball').style.transform=`translateX(${pos}px)`};paint(pos);
  const go=v=>{if(snap){pos=clamp(Math.round(pos/gap)*gap,0,170);move(q('.ball'),`translateX(${pos}px)`);return}
    const from=pos,dx=clamp(v,-2,2)*p.ms/(2+a/9);
    cycle(t=>{const x=(from+dx*(1-(1-t)**(2+a/20)))%340;paint(170-Math.abs(Math.abs(x)-170))})};
  gesture(el,x=>paint(origin+x),(x,y,v)=>go(v),()=>{if(snap)pos=pos>=169?0:pos+gap;go(pos<90 ? .78 : -.78)},()=>{origin=pos;cancelAnimationFrame(stopFrame)});break}
 case 'tracking':case 'spotlight':case 'tilt':{
  let trail=id==='tracking',spot=id==='spotlight';
  if(trail)el=btn('trailbox',Array.from({length:a},(_,i)=>`<i class="trail" style="opacity:${1-i/a*.88};scale:${1-i/a*.78};transform:translate(${i*7-18}px,${i*4-12}px)"></i>`).join(''));
  else if(spot)el=btn('spot',`<i style="width:${2*a}px;height:${2*a}px"></i><span>Spotlight</span>`);
  else el=btn('tilt',I('layers'));
  el.style.touchAction='none';
  const draw=(x,y)=>{x=clamp(x,-.56,.56);y=clamp(y,-.56,.56);if(trail)all('i').forEach((node,i)=>move(node,`translate(${x*177}px,${y*95}px)`,p.ms*(i+1)/a));
    else if(spot)move(q('i'),`translate(${x*200}px,${y*118}px)`);else move(el,`perspective(460px) rotateX(${-2*y*a}deg) rotateY(${2*x*a}deg)`)};
  const home=()=>draw(0,0);track(box,draw,home);action(el,()=>{draw(.45,-.4);later(()=>draw(-.42,.3),p.ms);later(home,p.ms*2)});break}
 case 'gradient':{
  el=btn('grad',I('sparkles'));el.style.background=`linear-gradient(${a}deg,#ffac55,#ff4591,#7857ff,#18c7ef,#14daae,#ffc960) 0% 0% / 350% 350%`;
  action(el,()=>anim(el,[{backgroundPosition:'0% 0%'},{backgroundPosition:'100% 100%'},{backgroundPosition:'0% 0%'}]));break}
 case 'liquid':{
  el=btn('blob','');const rad=t=>`${50+t}% ${50-t}% ${50+t/2}% ${50-t/2}% / ${50-t/3}% ${50+t}% ${50-t}% ${50+t/3}%`;
  el.style.borderRadius=rad(a*.62);action(el,()=>anim(el,[0,1,2,3,4].map(j=>({borderRadius:rad(a*(j%2?-.7:.62)),transform:`rotate(${j*90}deg)`}))));break}
 }

 return {play:(e)=>demo?.(e),destroy(){live=false;cancelAnimationFrame(stopFrame);ctrl.abort();timers.forEach(clearTimeout);box.getAnimations({subtree:true}).forEach(x=>x.cancel())}};
}
