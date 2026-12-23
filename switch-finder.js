(() => {
  // Nominal actuation from the technical tables. Akko publishes gf.
  const models = [
    ['Red','Linear',45,2,4,'Standard','A smooth baseline for mixed use. No bump to tell you when the key has registered.'],
    ['Brown','Tactile',45,2,4,'Standard','A bump without a click. Crossing it can feel heavier than the actuation number suggests.'],
    ['Speed Silver','Linear',45,1.2,3.4,'Standard','Less movement before a strafe registers. Resting a finger on a key may trigger it early.'],
    ['Silent Red','Linear',45,1.9,3.7,'Damped','Light and cushioned for long calls. Expect a softer stop than Red.'],
    ['Black','Linear',60,2,4,'Standard','Extra resistance for heavy fingers. Repeated holds may tire your hand.'],
    ['Blue','Clicky',50,2.2,4,'Click','An audible cue for each press. A nearby microphone may pick it up.'],
    ['Penguin','Tactile',50*0.980665,2,3.3,'Damped','A bump with a short, padded finish. The 58 ± 5 gf tactile peak comes before actuation.','penguin-switch-silent'],
    ['Fairy','Linear',50*0.980665,2,3.3,'Damped','Smooth with a short landing. The cushioning may feel soft if you press to the floor.','fairy-switch-silent45pcs']
  ].map(([name,feel,force,pre,total,sound,note,slug],id)=>({
    id,name:slug?'Akko '+name:'CHERRY MX2A '+name,feel,force,pre,total,sound,note,akko:!!slug,
    url:slug?'https://en.akkogear.com/product/akko-v3-'+slug+'/':'https://www.cherry.de/en-us/product/mx2a-'+name.toLowerCase().replace(' ','-')
  }));
  function rank([scene,feel,weight,sound,travel,board]) {
    if (board==='blocked') return [];
    function score(x) {
      if (scene==='office') return (x.sound==='Damped'?10:x.sound==='Click'?-10:0)+(x.feel==='Tactile'?2:0);
      if (scene==='game') return (x.feel==='Linear'?5:0)-x.pre*2-x.force/15;
      if (scene==='code') return (x.feel==='Tactile'?8:0)+(x.pre>=2?2:0)+x.total;
      return x.total-(x.sound==='Click'?5:0)-x.force/20;
    }
    return models.filter(x=>(!feel||feel===x.feel)&&
      (!weight||(weight==='light'?x.force<=45:weight==='mid'?x.force>45&&x.force<=50:x.force>50))&&
      (!sound||(sound==='noclick'?x.sound!=='Click':sound===x.sound))&&
      (!travel||(travel==='short'?x.pre<2:x.pre>=2))&&
      !(board==='three'&&x.akko)).sort((a,b)=>score(b)-score(a));
  }
  const get=id=>document.getElementById('sf-'+id);
  const form=get('form'), out=get('result'), pair=[get('first'),get('second')];
  const fit={
    unknown:'Exploring feel only. Identify the exact keyboard revision and socket before ordering.',
    three:'Only consider a confirmed 3-pin SKU. Both Akko 5-pin models are excluded. Check the plate and socket too.',
    five:'Check the plate, LED clearance and exact SKU. A standard 5-pin MX hot-swap board generally accepts 3- and 5-pin MX switches.',
    blocked:'No direct swap confirmed. Soldered boards need rework. For optical, Hall effect or low-profile boards use the maker’s compatibility list. On partial hot-swap boards check the exact key position.'
  };
  const why={mixed:'Longer travel and lighter presses rank first for everyday use, with a penalty for audible clicks.',office:'Damping comes first, then a tactile cue for typing.',game:'Smooth presses, shorter pre-travel and lighter force rank higher. This does not measure keyboard latency.',code:'A tactile bump and more room before activation rank higher for shortcuts and editing.'};
  function card(x) {
    const force=x.akko?'≈49 cN · '+(x.id===6?'50 gf':'50 ± 5 gf'):x.force+' cN';
    const gauge=(label,value,n,max)=>'<div class="sf-meter">'+label+' <b>'+value+'</b></div><div class="sf-track"><i style="width:'+n/max*100+'%"></i></div>';
    return '<article><h3>'+x.name+'</h3><b>'+x.feel+' · '+x.sound+'</b>'+
      gauge('Actuation',force,x.force,60)+gauge('Pre-travel',x.pre.toFixed(1)+(x.akko?' ± 0.5':'')+' mm',x.pre,2.5)+gauge('Full travel',x.total.toFixed(1)+' mm',x.total,4)+
      '<p>'+x.note+'</p><strong>'+(x.akko?'5-pin MX':'MX · verify pin variant')+'</strong><br><a href="'+x.url+'">'+(x.akko?'Akko specs & sound tests':'CHERRY technical data')+' ↗</a></article>';
  }
  function compare() {
    const [a,b]=pair.map(el=>models[el.selectedIndex]);
    const gap=+(a.pre-b.pre).toFixed(1);
    get('diff').textContent=gap===0?'Same nominal pre-travel. Compare the force and feedback.':(gap<0?a.name:b.name)+' actuates '+Math.abs(gap)+' mm earlier by nominal travel.';
    get('cards').innerHTML=card(a)+card(b);
    get('pair').hidden=false;
  }
  pair.forEach((el,i)=>{
    el.innerHTML=models.map(x=>'<option>'+x.name+'</option>').join('');
    el.onchange=()=>{
      if (pair[1-i].selectedIndex===el.selectedIndex) pair[1-i].selectedIndex=(el.selectedIndex+1)%models.length;
      compare();
    };
  });
  const initial=()=>{
    out.textContent='Reference pair · Choose your preferences above for a shortlist.';
    pair[0].selectedIndex=0;pair[1].selectedIndex=1;compare();
    form.removeAttribute('data-outcome');
  };
  initial();
  form.onreset=initial;
  form.onchange=()=>{form.removeAttribute('data-outcome');out.textContent='Preferences changed. Find switches to update the shortlist.';get('pair').hidden=true};
  form.onsubmit=e=>{
    e.preventDefault();
    const values=Array.from(form.querySelectorAll('select'),el=>el.value);
    const [scene,,,,,board]=values, matches=rank(values);
    const outcome=board==='blocked'?'check_fit':matches.length?'matches':'empty';
    const warning=scene==='office'&&matches.length&&matches[0].sound!=='Damped'?' No damped match. Try a sample before taking it to work.':'';
    out.innerHTML='<strong>'+(outcome==='check_fit'?'Check your board first':matches.length?'Top choices · '+matches.slice(0,2).map(x=>x.name).join(' / '):'No exact match in these eight. Try clearing one preference.')+'</strong><p>'+fit[board]+'</p>'+
      (matches.length?why[scene]+warning:'')+' <a href="/guide-hot-swap.html">Check socket fit →</a>';
    get('pair').hidden=!matches.length;
    if (matches.length) {
      pair[0].selectedIndex=matches[0].id;
      pair[1].selectedIndex=matches[1]?.id??(matches[0].id===0?1:0);
      compare();
    }
    if(matches.length){
      const feel=matches[0].feel.toLowerCase();
      const quiet=matches[0].sound==='Damped';
      const dest=quiet?'/silent-linear-vs-silent-tactile.html#silent-versions-'+feel:'/keyboard-finder.html#feel-'+feel;
      out.insertAdjacentHTML('beforeend','<p><a href="'+dest+'">'+(quiet?'Check silent '+feel+' versions':'Find '+feel+' keyboards')+' →</a> · Matches feel only. Check the exact switch and board.</p>');
    }
    form.dataset.outcome=outcome;
    out.focus({preventScroll:true});
    out.scrollIntoView({block:'nearest'});
  };
  get('controls').hidden=false;
})();
