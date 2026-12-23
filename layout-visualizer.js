(() => {
  'use strict';
  const root = document.getElementById('layout-visualizer');
  if (!root) return;
  const get = id => document.getElementById('lv-'+id);
  const models = new Map([...document.querySelectorAll('#size-reference [data-layout]')].map(row => {
    const [size,model,count,width,depth] = [...row.cells].map(c=>c.textContent.trim());
    return [row.dataset.layout,{id:row.dataset.layout,size,model,count:+count,width:+width,depth:+depth,
      source:row.querySelector('a').href}];
  }));
  const paths = {60:'60_percent.html',65:'65_percent.html',75:'75_percent.html',tkl:'tkl.html',96:'guide-layouts.html#compact-number-pad',full:'full-size.html'};
  const profiles = {
    fps:['60','65','Low-sensitivity gaming','Set aside your full mouse sweep first. On the 60%, try moving the cursor in chat with Fn + WASD. Keep the 65% if reaching for Fn interrupts play.'],
    code:['75','tkl','Programming','Both keep F5 and F10. Try Shift + End and Ctrl + Home in your editor. TKL separates the navigation block, while the 75% saves space beside your mouse.'],
    edit:['65','75','Study & writing','Both have arrows for selecting text. If you use F2 to rename files or F7 for spelling, the 75% keeps a direct function row. Check where Delete sits before you switch.'],
    data:['96','full','Spreadsheet work','Enter 1,000.00, then use Home and End. A 96% keeps a number pad but moves navigation keys. Full size gives the arrows and editing keys their own space. Check the zero key width.'],
    desk:['tkl','96','Shared office','Try entering several invoice numbers. A TKL leaves room for paper or a mouse. A compact number pad helps if you enter figures throughout the day.']
  };
  const attrs = m => [m.id!=='60',!['60','65'].includes(m.id),['tkl','full'].includes(m.id),['96','full'].includes(m.id)];
  const features=['Dedicated arrows','Function row','Separate six-key navigation block','Number pad'];
  const colors=['#65e3d0','#c0abff','#ffc575','#86bdff'];
  const fmt=x=>String(Math.round(x*1000)/1000);
  const size=m=>get('unit').value==='in'? (m.width/25.4).toFixed(2)+' × '+(m.depth/25.4).toFixed(2)+' in':fmt(m.width)+' × '+fmt(m.depth)+' mm';
  const unit=n=>get('unit').value==='in'?(n/25.4).toFixed(2)+' in':fmt(n)+' mm';

  // Representative ANSI-style key groups. Only the case outline is a scale drawing.
  function drawing(m,scale) {
    const [arrows,fn,nav,pad]=attrs(m);
    const compact=arrows&&!nav, narrow=m.id==='96';
    const width=nav?(pad?23:18.5):narrow?20:compact?16:15;
    const y0=fn?1.35:0;
    let keys='';
    function key(x,y,w=1,h=1,group=-1,label=''){
      const color=colors[group]||'#b8c8da';
      const cx=x+w/2,cy=y+h/2;
      keys+='<rect x="'+(x+.052)+'" y="'+(y+.052)+'" width="'+(w-.104)+'" height="'+(h-.104)+'" rx=".14" fill="'+color+'"/>';
      if (label) keys+='<text x="'+cx+'" y="'+(cy+.145)+'" text-anchor="middle" font-size=".43" font-weight="700" fill="#142641">'+label+'</text>';
    }
    function row(y,widths){let x=0;for(const w of widths){key(x,y+y0,w);x+=w}}
    const ones=n=>Array(n).fill(1);
    row(0,[...ones(13),2]);
    row(1,[1.5,...ones(12),1.5]);
    row(2,[1.75,...ones(11),2.25]);
    row(3,[2.25,...ones(10),compact?1.75:2.75]);
    row(4,compact?[1.25,1.25,1.25,6.25,1,1,1]:[1.25,1.25,1.25,6.25,1.25,1.25,1.25,1.25]);
    if(fn){
      key(0,0);
      for(let i=0;i<12;i++)key((narrow?1.25:1.75)+i+Math.floor(i/4)*(narrow ? .28 : .44),0,1,1,1,'F'+(i+1));
      if(nav)for(let i=0;i<3;i++)key(15.5+i,0);
      if(m.id==='75')key(15,0,1,1,2);
      if(narrow)for(let i=0;i<6;i++)key(14+i,0,1,1,i<2?2:-1);
    }
    if(nav)for(let i=0;i<6;i++)key(15.5+i%3,y0+Math.floor(i/3),1,1,2,['Ins','Hm','Pg↑','Del','End','Pg↓'][i]);
    if(compact&&!narrow)for(let i=0;i<4;i++)key(15,y0+i,1,1,2);
    if(arrows){
      const left=nav?15.5:13;
      key(left+1,y0+3,1,1,0,'↑');
      ['←','↓','→'].forEach((label,i)=>key(left+i,y0+4,1,1,0,label));
    }
    if(pad){
      const x=width-4;
      for(let i=0;i<4;i++)key(x+i,y0,1,1,3);
      for(let i=0;i<9;i++)key(x+i%3,y0+1+Math.floor(i/3),1,1,3,String(7+i%3-3*Math.floor(i/3)));
      key(x+3,y0+1,1,2,3,'+');key(x+3,y0+3,1,2,3,'↵');
      key(x,y0+4,2,1,3,'0');key(x+2,y0+4,1,1,3,'.');
      if(nav)for(let i=0;i<4;i++)key(x+i,0);
    }
    const title=m.size+' · '+m.model+' · '+m.count+' keys · '+size(m);
    return '<div class="lv-board"><div class="lv-meta"><strong>'+m.size+' · '+m.count+' keys</strong><span>'+size(m)+'</span></div>'+
      '<svg role="img" aria-label="'+title+'" viewBox="0 0 '+m.width+' '+m.depth+'" style="width:'+m.width/scale*100+'%">'+
      '<title>'+title+'</title><rect width="100%" height="100%" rx="6" fill="#324862"/><g transform="translate(6 6) scale('+((m.width-12)/width)+' '+((m.depth-12)/(5+y0))+')">'+keys+'</g></svg>'+
      '<a href="'+m.source+'" target="_blank" rel="noopener noreferrer">'+m.model+' specs ↗</a></div>';
  }
  const a=get('first'), b=get('second'), scene=get('scene');
  function linkState(){return '#sizes-'+a.value+'-'+b.value+'-'+scene.value+'-'+get('unit').value}
  function render(){
    const one=models.get(a.value),two=models.get(b.value);
    const scale=Math.max(one.width,two.width);
    const dw=two.width-one.width,dd=two.depth-one.depth;
    const diff=(n,pos,neg)=>n===0?'equal':unit(Math.abs(n))+' '+(n>0?pos:neg);
    get('summary').textContent=two.size+' vs '+one.size+' · '+diff(dw,'wider','narrower')+' · '+diff(dd,'deeper','shallower');
    get('pictures').innerHTML=drawing(one,scale)+drawing(two,scale);
    const first=attrs(one),second=attrs(two);
    get('diff').innerHTML='<tr><th scope="col">Key group</th><th scope="col">'+one.size+'</th><th scope="col">'+two.size+'</th></tr>'+
      features.map((name,i)=>'<tr class="'+(first[i]!==second[i]?'lv-change':'')+'"><th scope="row"><i style="background:'+colors[i]+'"></i>'+name+'</th><td>'+(first[i]?'Yes':'No')+'</td><td>'+(second[i]?'Yes':'No')+'</td></tr>').join('');
    const profile=profiles[scene.value];
    get('advice').textContent=profile?profile[3]:'Try your most-used shortcut first. If you need a missing group every few minutes, test its Fn combination before trading it for mouse room.';
    get('next').innerHTML=[one,two].map(m=>'<a href="/'+paths[m.id]+'">'+m.size+' guide →</a><a href="/desk-space-calculator.html#case-'+m.id+'">Check '+m.size+' desk fit →</a>').join('');
    get('share').hidden=true;
    get('message').textContent='';
    get('result').dataset.ready='yes';
  }
  function preset(){
    const p=profiles[scene.value];
    if(p){a.value=p[0];b.value=p[1]}
  }
  for(const el of [a,b,scene,get('unit')])el.addEventListener('change',()=>{
    if(el===scene)preset();
    if(el===a||el===b){
      if(a.value===b.value)(el===a?b:a).value=el.dataset.before;
      scene.value='custom';
    }
    update();
  });
  function update(){a.dataset.before=a.value;b.dataset.before=b.value;render()}
  get('swap').addEventListener('click',()=>{const left=a.value;a.value=b.value;b.value=left;update()});
  get('copy').addEventListener('click',async()=>{
    const url=location.origin+location.pathname+linkState();
    const field=get('share');
    field.value=url;
    field.hidden=false;
    field.select();
    try{
      await navigator.clipboard.writeText(url);
      if (!field.hidden && field.value===url) get('message').textContent='Share this comparison link:';
    } catch {
      if (!field.hidden && field.value===url) get('message').textContent='Copy the selected link:';
    }
  });
  function restore(){
    const [,x,y,p,u]=location.hash.split('-');
    if(location.hash.startsWith('#sizes-')&&models.has(x)&&models.has(y)&&x!==y){
      a.value=x;b.value=y;
      scene.value=Object.hasOwn(profiles,p)&&[x,y].every(v=>profiles[p].slice(0,2).includes(v))?p:'custom';
      get('unit').value=u==='in'?'in':'mm';
      update();root.scrollIntoView({block:'start'});
    }
  }
  update();
  root.hidden=false;
  restore();window.addEventListener('hashchange',restore);
})();
