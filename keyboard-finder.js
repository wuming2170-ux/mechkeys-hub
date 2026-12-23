(()=>{
'use strict'
// Convert each physical length once, before subtraction or comparison.
// A micrometre is the calculation grid, not a measurement accuracy claim.
function um(mm) {
  if(!Number.isFinite(mm) || mm<0)return NaN
  const u=Math.round(mm*1000)
  return Number.isSafeInteger(u)?u:NaN
}
function fitsLimit(mm,limit){return um(mm)<=um(limit)}
function finder(db,evidence) {
 const extras=new Map(evidence.profiles.map(p=>[p.asin,p]))
 const safe=r=>r.origin==='search'&&r.grade==='B'&&r.basic===true&&r.flags.length===0
 const pool=db.catalog.filter(safe)
 const ambiguous=new Set(['B0FMFBZCVT','B0D1G3HPSH'])
 const choices={withRest:[true],layout:['60%','65%','75%','TKL','96%','Full Size'],feel:['linear','tactile','clicky'],swap:['yes','no','partial'],connection:['wired','bt','radio','usbC'],pins:[3,5],silent:[true,false],arrows:[true,false],frow:[true,false],numpad:[true,false],brand:[...new Set(pool.map(r=>r.brand))]}
 const modes={office:{silent:4,arrows:2,bt:1},gaming:{wired:3,compact:2},portable:{bt:3,compact:2},coding:{frow:3,arrows:3,wired:1},numbers:{numpad:5,wired:1},neutral:{}}
 function value(r,k){
   const p=extras.get(r.asin)
   const c=r.connection||''
   switch(k){
    case 'layout':return ambiguous.has(r.asin)?null:r.layout
    case 'keys':return ambiguous.has(r.asin)?null:p?p.keys:r.keys
    case 'swap':return (p?.swap??r.swap)==='unknown'?null:p?.swap??r.swap
    case 'feel':case 'brand':return r[k]
    case 'width':case 'depth':return p?.sizeStatus==='model'?p.dimensionsMm[k==='width'?0:1]:null
    case 'withRest':return p?.sizeStatus==='model'&&um(p.withRestDepthMm)>=um(p.dimensionsMm[1])?true:null
    case 'silent':return p?.silent??r.silent
    case 'pins':{
      if(p?.pins.length)return p.pins
      if(r.swap==='no'||r.swap==='partial'||p?.swap==='no')return []
      if(r.swap==='yes'&&['Hot-swappable with 3-pin and 5-pin mechanical switches.','Hot-swappable with 3-pin and 5-pin mechanical MX-style switches.','Mechanical v3 supports 3-pin and 5-pin mechanical switches. Optical switches do not fit.','3-pin and 5-pin mechanical hot-swap. Magnetic PRO parts are incompatible.'].includes(r.scope))return [3,5]
      return null
    }
    case 'arrows':case 'frow':case 'numpad':return p?.[k]??null
    case 'wired':return /\bwired\b/i.test(c)||null
    case 'usbC':return /USB-C wired/i.test(c)||null
    case 'bt':return /Bluetooth/i.test(c)||null
    case 'radio':return /2\.4 GHz/i.test(c)||null
    case 'compact':return value(r,'width')==null?null:value(r,'width')<=335
    case 'budget':return null // No market-specific, time-valid USD offers in this snapshot.
    default:return null
   }
 }
 function match(r,k,want,filters){
   if(k==='withRest'){
     if(value(r,k)!==true)return 'unknown'
     return filters.depth==null||fitsLimit(extras.get(r.asin).withRestDepthMm,filters.depth)?'pass':'fail'
   }
   const val=value(r,k==='connection'?want:k)
   if(val==null)return 'unknown'
   const ok=k==='connection'?val===true:k==='pins'?val.includes(want):['width','depth'].includes(k)?fitsLimit(val,want):val===want
   return ok?'pass':'fail'
 }
 function run(filters={},mode='neutral'){
   if(typeof mode!=='string'||!Object.hasOwn(modes,mode)||!filters||typeof filters!=='object'||Array.isArray(filters))throw TypeError('invalid request')
   const keys=Object.keys(filters)
   for(const k of keys){
     const v=filters[k]
     if(Object.hasOwn(choices,k)?!choices[k].includes(v):!(['width','depth','budget','keys'].includes(k)&&Number.isFinite(v)&&v>0&&(k!=='keys'||Number.isInteger(v))))throw RangeError(k)
     if((k==='width'||k==='depth')&&!(um(v)>0))throw RangeError(k)
   }
   const audit=pool.map(r=>{
     const miss=[],unknown=[]
     for(const k of keys){const s=match(r,k,filters[k],filters);if(s==='fail')miss.push(k);if(s==='unknown')unknown.push(k)}
     return {r,miss,unknown,blocked:[...miss,...unknown]}
   })
   const hits=audit.filter(x=>!x.blocked.length).map(({r})=>{
     const reasons=[],gaps=[];let score=0
     for(const [k,w] of Object.entries(modes[mode])){
       if(value(r,k)===true){score+=w;reasons.push(k)}
       else gaps.push(k)
     }
     return {r,score,reasons,gaps,profile:extras.get(r.asin)}
   }).sort((a,b)=>b.score-a.score||a.r.asin.localeCompare(b.r.asin,'en'))
   const relax=[]
   // A dropped depth limit also changes the wrist-rest predicate.
   function countWithout(drop){
     const remain=keys.filter(k=>!drop.includes(k))
     const subset=Object.fromEntries(remain.map(k=>[k,filters[k]]))
     return pool.filter(r=>remain.every(k=>match(r,k,subset[k],subset)==='pass')).length
   }
   if(!hits.length){
     for(const k of keys)relax.push({remove:[k],count:countWithout([k])})
     if(!relax.some(x=>x.count))for(const [i,k] of keys.entries())for(const j of keys.slice(i+1)){
       const count=countWithout([k,j])
       if(count)relax.push({remove:[k,j],count})
     }
     relax.sort((a,b)=>b.count-a.count)
   }
   return {count:hits.length,items:hits,unknownOnly:audit.filter(x=>!x.miss.length&&x.unknown.length).length,conflicts:audit.filter(x=>x.miss.length).length,relax,breakdown:keys.map(k=>({key:k,missing:audit.filter(x=>x.unknown.includes(k)).length,fail:audit.filter(x=>x.miss.includes(k)).length}))}
 }
 return {run,value,choices}
}
const db=window.MKHFinderData,pq=window.ProductQuarantine
if(!db||!pq)return
db.catalog=db.catalog.filter(r=>pq.isAllowed(r))
if(!db.catalog.length)return
const f=finder(db,db),get=k=>document.getElementById(k)
const form=get('finder'),area=get('results'),picks=new Map()
const names={brand:'brand',layout:'layout',feel:'switch feel',swap:'hot-swap',pins:'socket type',arrows:'arrow keys',frow:'function row',numpad:'number pad',width:'width',depth:'depth',withRest:'wrist rest',keys:'key count',silent:'silent switches',connection:'connection',bt:'Bluetooth',wired:'wired input',compact:'width ≤ 335 mm'}
const h=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const spec=(r,k)=>f.value(r,k)
const key='mkh-finder-picks-v1'
let last=[],limit=5
for(const k of ['layout','feel','brand']){
 const select=form.elements[k]
 select.add(new Option('Any',''))
 for(const v of f.choices[k])select.add(new Option(v.charAt(0).toUpperCase()+v.slice(1),v))
}
const total=f.run().count
const sized=f.run({width:10000,depth:10000}).count
const rested=f.run({withRest:true}).count
get('coverage').textContent=sized+' of '+total+' keyboards have verified case dimensions. Strict size filters exclude unknowns.'
get('rest-info').textContent=rested?'Verified combined depths: '+rested+'.':'No supplied wrist rest has a verified combined depth yet. Requiring one will return no confirmed matches.'
function acceptHandoff(){
 const status=get('handoff'),inputs=form.elements
 const note=msg=>{status.textContent=msg;status.hidden=false}
 if(location.hash==='#desk-fit'){
   try{
     const key='mkh-desk-limits'
     const data=JSON.parse(sessionStorage.getItem(key))
     sessionStorage.removeItem(key)
     if(!data||!Number.isFinite(data.at)||Date.now()-data.at>600000||data.at>Date.now()||
        typeof data.rest!=='boolean'||![data.width,data.depth].every(n=>Number.isSafeInteger(n)&&n>0&&n<=10000000))throw Error()
     inputs.width.value=data.width/1000
     inputs.depth.value=data.depth/1000
     get('extra').open=true
     note('Desk limits applied in mm. Mouse space is already reserved.'+(data.rest?' Your separate rest is already included. Leave the supplied-rest filter off.':'')+' Review, then find keyboards.')
   }catch{note('Desk limits unavailable. Recalculate or enter the case limits manually.')}
 }
 const pref=/^#(quiet|feel)-(linear|tactile|clicky|both)$/.exec(location.hash)
 if(pref){
   if(pref[2]!=='both')inputs.feel.value=pref[2]
   inputs.silent.checked=pref[1]==='quiet'
   get('extra').open=inputs.silent.checked
   note('Switch preferences applied. Confirm the model, switch option and regional layout separately.')
 }
}
function shortlist(){
 get('tray').hidden=!picks.size
 get('picks').innerHTML=[...picks.values()].map(r=>'<div class="row"><span>'+h(r.name)+'</span><button data-remove="'+r.asin+'" aria-label="Remove '+h(r.name)+'">Remove</button></div>').join('')
 get('hint').textContent=picks.size===1?'Add one more to compare.':picks.size===3?'Three selected. Remove one to make room.':picks.size+' selected across searches.'
 get('compare').hidden=picks.size<2
 for(const b of area.querySelectorAll('[data-add]')){
  b.disabled=!picks.has(b.dataset.add)&&picks.size===3
  b.textContent=picks.has(b.dataset.add)?'View shortlist ↑':b.disabled?'Shortlist full':'Add to shortlist'
 }
}
function cards(){
 const list=last.slice(0,limit)
 get('cards').innerHTML=list.map(({r,reasons,gaps,profile})=>{
 const id=r.asin,w=spec(r,'width'),keys=spec(r,'keys'),swap=spec(r,'swap')
 const tags=[spec(r,'layout')||'Layout unconfirmed',keys&&keys+' keys',w&&w+' × '+spec(r,'depth')+' mm',spec(r,'silent')&&'Silent switches'].filter(Boolean)
 const refs=(profile?.refs||[]).map(k=>db.sources[k]).filter(Boolean)
 return '<article class="box">'+tags.map(t=>'<span class="tag">'+h(t)+'</span>').join('')+
 '<h3>'+h(r.name)+'</h3><p class="meta">'+h(r.parts.join(' / '))+(r.parts.length?' · ':'')+'ASIN '+id+'</p>'+
 '<p>'+h(r.switchLabel||'Switch unconfirmed')+' · '+h(r.connection||'Connection unconfirmed')+' · '+({yes:'Hot-swappable',no:'Fixed switches',partial:'Selected keys only'}[swap]||'Swap status unconfirmed')+'</p>'+
 (profile?.withRestDepthMm?'<p>Depth with wrist rest: '+profile.withRestDepthMm+' mm</p>':'')+
 (reasons.length?'<b>Fits your routine</b><p>'+reasons.map(k=>names[k]).join(' · ')+'</p>':'')+
 (gaps.length?'<p class="meta">Missing or unconfirmed: '+gaps.map(k=>names[k]).join(', ')+'</p>':'')+
 (r.scope?'<p class="meta">'+h(r.scope)+'</p>':'')+
 '<div class="row">'+(r.compare?'<button data-add="'+id+'">Add to shortlist</button>':'<small>Not in comparison catalog</small>')+
 refs.map((url,i)=>'<a rel="noopener noreferrer" target="_blank" href="'+h(url)+'">Source '+(i+1)+'</a>').join('')+'</div></article>'
 }).join('')
 get('more').hidden=limit>=last.length
 shortlist()
}
function show(html){
 area.innerHTML=html
 area.focus({preventScroll:true})
 area.scrollIntoView({block:'start'})
}
function start(){
 delete form.dataset.outcome
 area.innerHTML='<div class="box"><h2>Start with one decision</h2><p>Choose a routine or set a must-have. We’ll check '+db.catalog.length+' keyboards against your answers.</p><div class="row"><button data-mode="office">Office work</button><button data-mode="coding">Programming</button><button data-mode="gaming">Gaming</button><button data-mode="numbers">Spreadsheets</button></div><p class="meta">Presets only change the daily routine. Your filters stay in place.</p></div>'
}
function apply(){
 const filters={},mode=form.elements.mode.value
 for(const [k,v] of new FormData(form)){
  if(!v||k==='mode')continue
  filters[k]=['keys','pins','width','depth'].includes(k)?Number(v):v==='on'?true:v
 }
 let a
 delete form.dataset.outcome
 try{a=f.run(filters,mode)}catch{show('<p role="alert">Check measurements and whole key counts.</p>');return}
 last=a.items;limit=5
 const intro='<div class="box">'+(filters.width||filters.depth?'<p class="meta">Case coverage · '+sized+' / '+total+'. Unknown measurements are excluded.</p>':'')+'<h2>'+a.count+' match'+(a.count===1?'':'es')+'</h2><p>'+a.conflicts+' conflict with a requirement · '+a.unknownOnly+' lack enough data.</p>'
 if(!a.count){
  const reason=filters.withRest&&!rested?'The combined depth is unverified for every supplied rest. This is a data gap.':filters.width||filters.depth?'Only '+sized+' keyboards have confirmed case dimensions. Unknown sizes may still fit.':''
  const quietHelp=filters.silent&&['linear','tactile'].includes(filters.feel)?
    '<p>The shortlist only includes verified catalog matches. <a href="/silent-linear-vs-silent-tactile.html#silent-versions-'+filters.feel+'">Check US ANSI silent '+filters.feel+' versions separately →</a></p>':''
  show(intro+'<h3>No confirmed match</h3>'+quietHelp+'<p>'+reason+'</p><p>Only the filters you choose to drop will change.</p><div class="row">'+a.relax.filter(x=>x.count).slice(0,5).map(x=>'<button data-drop="'+x.remove.join(',')+'">Drop '+x.remove.map(k=>names[k]).join(' + ')+' · '+x.count+' matches</button>').join('')+'<button data-clear>Reset filters</button></div></div>')
  form.dataset.outcome='empty'
  return
 }
 show(intro+'<p class="meta">'+(mode==='neutral'?'Sorted by catalog ID':'Ordered by routine, then catalog ID')+' · No sponsored ranking</p><a href="#finder">Edit filters ↑</a></div><div id="cards"></div><button id="more">Show more matches</button>')
 cards()
 form.dataset.outcome='matches'
}
form.addEventListener('invalid',()=>get('extra').open=true,true)
form.addEventListener('submit',e=>{e.preventDefault();apply()})
form.addEventListener('reset',()=>{start();get('handoff').hidden=true})
form.addEventListener('input',()=>{get('handoff').hidden=true;if(form.dataset.outcome)start()})
area.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.mode){form.elements.mode.value=b.dataset.mode;form.requestSubmit()}
 if(b.hasAttribute('data-clear')){form.reset();form.elements.mode.focus()}
 if(b.dataset.drop){
  for(const k of b.dataset.drop.split(',')){
   const el=form.elements[k]
   if(el.type==='checkbox')el.checked=false
   else el.value=''
  }
  form.requestSubmit()
 }
 if(b.id==='more'){const prev=limit;limit+=5;cards();const next=get('cards').children[prev];next.tabIndex=-1;next.focus()}
 if(b.dataset.add){
  const r=last.find(x=>x.r.asin===b.dataset.add)?.r
  if(!r?.compare)return
  const reviewing=picks.has(r.asin)
  if(picks.size<3)picks.set(r.asin,r)
  shortlist()
  if(picks.size>=2||reviewing)get('tray').scrollIntoView({block:'start'})
 }
})
get('picks').addEventListener('click',e=>{if(e.target.dataset.remove){picks.delete(e.target.dataset.remove);shortlist()}})
get('compare').addEventListener('click',e=>{
 try{sessionStorage.setItem(key,JSON.stringify({at:Date.now(),ids:[...picks.keys()]}))}
 catch{e.preventDefault();get('hint').textContent='Browser storage is unavailable. Open Compare from the menu and select these models manually.'}
})
start()
acceptHandoff()
get('load').hidden=true
get('app').hidden=false
})()
