(() => {
  'use strict';
  // Integer micrometers prevent a converted display value from changing a boundary.
  function fit({w,d,mw,md,rw,rd},kw,kd) {
    const span=Math.max(kw,rw), width=span+mw, depth=Math.max(kd+rd,md);
    const x=w-width,y=d-depth;
    const result=x<0?(y<0?'both_short':'width_short'):y<0?'depth_short':x*y===0?'exact':'fits';
    return {kw,kd,span,width,depth,x,y,result,ok:x>=0&&y>=0};
  }
  const by=id=>document.getElementById(id);
  const form=by('desk-form'),model=by('model'),unit=by('unit'),rest=by('rest');
  const models=Array.from(by('sizes').rows,(row,id)=>{
    const [layout,name,w,d]=Array.from(row.cells,c=>c.textContent.replace(' ↗',''));
    const title=layout+' · '+name;
    model.add(new Option(title,id),model.options[id]);
    return {title,layout,kw:Math.round(+w*1000),kd:Math.round(+d*1000)};
  });
  model.options[3].defaultSelected=true;
  model.value='3';
  const fields=['w','d','mw','md','rw','rd','kw','kd'];
  const factors={mm:1000,in:25400};
  const raw={};
  function parse(value,u) {
    const str=value.trim();
    if (!/^(?:\d{1,6}(?:[.,]\d{1,6})?|[.,]\d{1,6})$/.test(str)) return null;
    const n=Number(str.replace(',','.'))*factors[u];
    return n<=10000000 && (n===0||n>=1)?Math.round(n):null;
  }
  function format(n) {
    return String(+(n/factors[unit.value]).toFixed(unit.value==='mm'?3:6));
  }
  const measure=n=>format(n)+' '+unit.value;
  const dims=(x,y)=>format(x)+' × '+measure(y);
  function reset() {
    for (const id of fields) raw[id]=parse(by(id).defaultValue,'mm');
  }
  function sync() {
    by('extra').hidden=!rest.checked;
    by('custom').hidden=model.value!=='own';
    for (const id of fields) by(id).removeAttribute('aria-invalid');
    by('error').textContent='';
    form.removeAttribute('data-fit');
  }
  function draw(v,f) {
    const width=Math.max(v.w,f.width),depth=Math.max(v.d,f.depth);
    const rect=(x,y,w,h,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'"/>';
    const pad=width*.02;
    const legend=(color,text)=>'<span><i style="background:'+color+'"></i>'+text+'</span>';
    const mint='#56dfc1',purple='#baa4ff',gold='#ffc66c';
    by('drawing').innerHTML='<svg role="img" aria-label="Scale plan. Dashed outline marks the available desk." viewBox="'+[-pad,-pad,width+2*pad,depth+2*pad].join(' ')+'">'+
      rect(0,0,width,depth,'#723b46')+rect(0,0,v.w,v.d,'#2a4057')+
      rect((f.span-f.kw)/2,0,f.kw,f.kd,mint)+rect((f.span-v.rw)/2,f.kd,v.rw,v.rd,gold)+
      rect(f.span,0,v.mw,v.md,purple)+
      '<rect width="'+v.w+'" height="'+v.d+'" stroke="white" stroke-width="2" stroke-dasharray="6 4" fill="none" vector-effect="non-scaling-stroke"/></svg>'+
      '<div class="dc-key">'+legend(mint,'Keyboard '+dims(f.kw,f.kd))+(v.rw?legend(gold,'Rest '+dims(v.rw,v.rd)):'')+
      (v.mw?legend(purple,'Mouse '+dims(v.mw,v.md)):'')+'</div><p>Dashed line = usable desk · '+dims(v.w,v.d)+'. Mouse shown on the right. Mirror the setup for left-handed use.</p>';
  }
  function render(example) {
    sync();
    const v={...raw};
    if (!rest.checked) v.rw=v.rd=0;
    const own=model.value==='own';
    const chosen=own?{title:'Custom keyboard',kw:v.kw,kd:v.kd}:models[+model.value];
    function fail(id,message) {
      by(id).setAttribute('aria-invalid','true');
      by('error').textContent=message;
      by(id).focus();
      by('plan').hidden=true;
    }
    for (const id of fields) {
      if ((!own&&id.startsWith('k'))||(!rest.checked&&id.startsWith('r'))) continue;
      if (v[id]===null||(!v[id]&&!id.startsWith('m'))) return fail(id,'Enter a positive length up to 10 meters. Use up to six decimal places.');
    }
    if ((v.mw===0)!==(v.md===0)) return fail(!v.mw?'mw':'md','Enter both mouse dimensions or set both to zero.');
    const f=fit(v,chosen.kw,chosen.kd);
    const verdict=f.result==='exact'?'Exact fit · no margin':f.ok?'Fits your desk':'More space needed';
    const metric=(n,axis)=>'<div>'+axis+(n<0?' short':' left')+'<strong>'+measure(Math.abs(n))+'</strong></div>';
    by('plan').hidden=false;
    by('status').innerHTML='<div class="dc-kicker">'+(example?'EXAMPLE':'YOUR PLAN')+' · '+chosen.title+'</div><h2 class="'+(f.result==='fits'?'dc-ok':'dc-warn')+'">'+verdict+'</h2><p>Minimum area · '+dims(f.width,f.depth)+'</p><div class="dc-split">'+metric(f.x,'Width')+metric(f.y,'Depth')+'</div>';
    draw(v,f);
    const scene=by('scene').value;
    const scenarios={
      work:'Keep room for a long drag across a document. If you share the surface with a notebook, subtract its width first.',
      play:'Try your widest turn at your usual sensitivity. Keep the full sweep when testing smaller boards.',
      code:'Test your debugger and arrow shortcuts. The 75% and TKL examples retain the function row.',
      numbers:'Check numpad reach after centering the letter keys. The 96% and full-size examples include a number pad.'
    };
    const fits=models.filter((m,i)=>fit(v,m.kw,m.kd).ok&&(scene!=='numbers'||i>=4)&&(scene!=='code'||i>=2)).sort((a,b)=>a.kw-b.kw);
    const note=(f.x<0&&v.rw+v.mw>v.w?'The rest and mouse alone exceed your width. A narrower board alone cannot fix it. ':'')+
      (f.y<0&&v.md>v.d?'Your mouse zone alone exceeds the available depth. ':'')+
      (f.y<0&&f.kd+v.rd>v.d?'The keyboard and any rest extend too far forward. ':'')+
      (f.result==='exact'?'Check real clearances before ordering. ':'');
    by('advice').innerHTML='<p>'+note+scenarios[scene]+'</p><h3>Fits for this use case</h3><p>'+(fits.length?fits.map(m=>m.layout).join(' · ')+' from the examples below.':'No matching example fits. Check the clear area or try a custom case.')+'</p><a href="/guide-layouts.html#layout-visualizer">Compare the keys you keep →</a>';
    if (!example) {
      const width=v.w-v.mw,depth=v.d-v.rd;
      if(width>0&&depth>0&&width>=v.rw&&v.d>=v.md){
        const link=document.createElement('a');
        link.href='/keyboard-finder.html#desk-fit';
        link.textContent='Find boards up to '+dims(width,depth)+' →';
        const wrap=document.createElement('p');
        wrap.append(link);
        by('advice').append(wrap);
        link.addEventListener('click',e=>{
          try{
            sessionStorage.setItem('mkh-desk-limits',JSON.stringify({width,depth,rest:!!v.rw,at:Date.now()}));
          } catch {
            e.preventDefault();
            wrap.textContent='Storage is unavailable. Enter '+(width/1000)+' × '+(depth/1000)+' mm manually in Keyboard Finder.';
          }
        });
      } else {
        by('advice').insertAdjacentHTML('beforeend','<p>Adjust mouse or wrist rest space before searching for keyboards.</p>');
      }
      form.dataset.fit=f.result;
      by('plan').focus({preventScroll:true});
      if (innerWidth<900) by('plan').scrollIntoView({block:'start'});
    }
  }
  form.addEventListener('input',e=>{
    if (fields.includes(e.target.id)) raw[e.target.id]=parse(e.target.value,unit.value);
    if (e.target===unit) for (const id of fields) if (raw[id]!==null) by(id).value=format(raw[id]);
    sync();
    by('status').textContent='Setup changed. Select “Check desk fit” to refresh the plan.';
    by('drawing').replaceChildren();
    by('advice').replaceChildren();
  });
  form.onsubmit=e=>{ e.preventDefault();render(false); };
  form.onreset=event=>{
    event.preventDefault();
    model.value="3";
    unit.value="mm";
    by("scene").value="work";
    rest.checked=false;
    for (const id of fields) by(id).value=by(id).defaultValue;
    reset();
    render(true);
  };
  reset();
  render(true);
  const fromLayout=['60','65','75','tkl','96','full'].indexOf(location.hash.slice(6));
  if(location.hash.startsWith('#case-') && fromLayout>=0){
    model.value=String(fromLayout);
    render(true);
  }
  by('workspace').hidden=false;
})();
