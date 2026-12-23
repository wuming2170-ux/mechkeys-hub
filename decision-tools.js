(() => {
  'use strict';
  const form = document.getElementById('decision-form');
  if (!form) return;
  const output = document.getElementById('decision-output');
  const { shortcuts, sources, versions } = {"shortcuts":[{"profile":"rk61","mode":"standard","target":"Home","chord":["Fn","J"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"End","chord":["Fn","M"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"Delete","chord":["Fn","N"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"Delete","chord":["Fn","Backspace"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"Insert","chord":["Fn","H"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"PageUp","chord":["Fn","K"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"PageDown","chord":["Fn",","],"action":"hold"},{"profile":"rk61","mode":"standard","target":"PrintScreen","chord":["Fn","Y"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"Pause","chord":["Fn","I"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"ScrollLock","chord":["Fn","U"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"arrowsOn","chord":["Fn","Enter"],"action":"toggle"},{"profile":"rk61","mode":"arrows","target":"arrowsOff","chord":["Fn","Enter"],"action":"toggle"},{"profile":"rk61","mode":"arrows","target":"Up","chord":["/"],"action":"tap"},{"profile":"rk61","mode":"arrows","target":"?","chord":["Fn","Right Shift","/"],"action":"hold"},{"profile":"rk61","mode":"standard","target":"?","chord":["Right Shift","/"],"action":"hold"},{"profile":"k617","mode":"default","target":"Up","chord":["Fn","W"],"action":"hold"},{"profile":"k617","mode":"default","target":"Left","chord":["Fn","A"],"action":"hold"},{"profile":"k617","mode":"default","target":"Down","chord":["Fn","S"],"action":"hold"},{"profile":"k617","mode":"default","target":"Right","chord":["Fn","D"],"action":"hold"},{"profile":"k617","mode":"default","target":"F1","chord":["Fn","1"],"action":"hold"},{"profile":"k617","mode":"default","target":"F2","chord":["Fn","2"],"action":"hold"},{"profile":"k617","mode":"default","target":"F3","chord":["Fn","3"],"action":"hold"},{"profile":"k617","mode":"default","target":"F4","chord":["Fn","4"],"action":"hold"},{"profile":"k617","mode":"default","target":"F5","chord":["Fn","5"],"action":"hold"},{"profile":"k617","mode":"default","target":"F6","chord":["Fn","6"],"action":"hold"},{"profile":"k617","mode":"default","target":"F7","chord":["Fn","7"],"action":"hold"},{"profile":"k617","mode":"default","target":"F8","chord":["Fn","8"],"action":"hold"},{"profile":"k617","mode":"default","target":"F9","chord":["Fn","9"],"action":"hold"},{"profile":"k617","mode":"default","target":"F10","chord":["Fn","0"],"action":"hold"},{"profile":"k617","mode":"default","target":"F11","chord":["Fn","-"],"action":"hold"},{"profile":"k617","mode":"default","target":"F12","chord":["Fn","="],"action":"hold"},{"profile":"k617","mode":"default","target":"PageDown","chord":["Fn","/"],"action":"hold"},{"profile":"mini","mode":"default","target":"secondary","chord":["SteelSeries"],"action":"hold"},{"profile":"mini","mode":"Mini Arrow Key","target":"Up","chord":["Right Shift"],"action":"tap"},{"profile":"mini","mode":"Mini Arrow Key","target":"Right","chord":["Right Control"],"action":"tap"},{"profile":"mini","mode":"Mini Arrow Key","target":"Down","chord":["SteelSeries Meta"],"action":"tap"},{"profile":"mini","mode":"Mini Arrow Key","target":"Left","chord":["Right Windows"],"action":"tap"}],"versions":[{"id":"BT001US","model":"DARK MOUNT","switchId":"bq-linear","widthMm":456,"depthMm":174,"withRestDepthMm":256},{"id":"BT002US","model":"DARK MOUNT","switchId":"bq-tactile","widthMm":456,"depthMm":174,"withRestDepthMm":256},{"id":"BT003US","model":"LIGHT MOUNT","switchId":"bq-linear","widthMm":461,"depthMm":132,"withRestDepthMm":212},{"id":"BT004US","model":"LIGHT MOUNT","switchId":"bq-tactile","widthMm":461,"depthMm":132,"withRestDepthMm":212}],"sources":{"rk":"https://rkgamingstore.com/blogs/community/rk61-key-combinations","red":"https://redragonshop.com/blogs/community/the-king-of-budget-60-keyboards-redragon-fizz-k617-keyboard-review","pdf":"https://media.s-bol.com/m05BEOKGYEA3/original.pdf","redH":"https://redragonshop.com/blogs/product-download/fizz-k617-magnetic-switch","ss":"https://support.steelseries.com/hc/en-us/articles/7087804544013-How-do-I-access-the-secondary-functions-on-my-60-keyboard-Apex-Pro-Mini","gg":"https://steelseries.com/ja-jp/blog/how-to-enable-arrow-keys-on-apex-pro-mini","BT001US":"https://www.bequiet.com/en-us/products/dark-mount-silent-linear-us-ansi","BT002US":"https://www.bequiet.com/en-us/products/dark-mount-silent-tactile-us-ansi","BT003US":"https://www.bequiet.com/en-us/products/light-mount-silent-linear-us-ansi","BT004US":"https://www.bequiet.com/en-us/products/light-mount-silent-tactile-us-ansi"}};
  const esc = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const source = (key,label) => '<a href="'+esc(sources[key])+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
  const label = key => esc(form.elements[key].selectedOptions[0].textContent);
  const manual = {
    rk61: ['rk','Royal Kludge shortcut chart'],
    k617: ['pdf','K617 wired manual copy'],
    k617he: ['redH','K617 magnetic downloads'],
    mini: ['ss','SteelSeries secondary keys']
  };
  function lookup({device,command}){
    const hits = shortcuts.filter(row => row.profile===device && row.target===command);
    const title = '<h3>'+label('device')+' · '+label('command')+'</h3>';
    const refs = '<p class="minor">'+source(...manual[device])+
      (device==='mini'?' · '+source('gg','GG arrow profile'):device==='k617'?' · '+source('red','Redragon wired arrows'):'')+'</p>';
    if(!hits.length){
      const why = device==='k617he'?'This magnetic model uses separate firmware. Do not apply the wired mechanical Fizz shortcuts.':
        'Check the secondary legends and the manual for your revision. A shortcut from another keyboard may perform a different action.';
      return ['empty',title+'<strong>No verified mapping for this combination.</strong><p>'+why+'</p>'+refs];
    }
    const keys = hits.map(row => {
      const layer = {standard:'Arrow mode off',arrows:'Arrow mode on',default:'Default layer','Mini Arrow Key':'GG · Mini Arrow Key profile'}[row.mode];
      const action = {tap:'Tap',hold:'Hold the first key',toggle:'Press once to toggle'}[row.action];
      return '<p class="minor">'+layer+' · '+action+'</p><div>'+row.chord.map(k=>'<kbd>'+esc(k)+'</kbd>').join(' + ')+'</div>';
    }).join('');
    const note = {
      rk61:'Fn + Enter switches arrow mode on and off. Match the legends on your revision before using this chart.',
      k617:'Hold Fn while pressing the other key, then release. F-row and Page Down mappings come from the wired manual copy.',
      mini:command==='secondary'?'Keep the SteelSeries key down and press the key with the side legend you need.':'Activate Mini Arrow Key in SteelSeries GG first. Switch back to your original profile to restore the four modifiers.'
    }[device];
    return ['shortcut',title+keys+'<p>'+note+'</p>'+refs];
  }
  function choose({board,feel,region}){
    const intro = '<h3>'+label('board')+' · '+label('feel')+'</h3>';
    if(region!=='us')return ['empty',intro+'<strong>Check your local article number.</strong><p>Only US ANSI versions are verified here. Confirm the regional layout and switch description with the manufacturer before ordering.</p>'];
    const hits = versions.filter(v=>(board==='both'||v.model===board)&&(feel==='both'||v.switchId==='bq-'+feel));
    return ['version',intro+'<div class="versions">'+hits.map(v=>{
      const linear = v.switchId==='bq-linear';
      return '<div><span class="sku">'+v.id+'</span><h3>'+v.model+'</h3><p>'+(linear?'Silent linear · Orange<br>Smooth travel without a bump.':'Silent tactile · Black<br>A bump without a click mechanism.')+'</p><p class="minor">US ANSI · '+v.widthMm+' mm wide<br>Depth: '+v.depthMm+' mm bare, '+v.withRestDepthMm+' mm with palm rest</p>'+source(v.id,'Check '+v.id)+'</div>';
    }).join('')+'</div><p>Verify all three details on the listing: article number, switch feel and US ANSI layout. Neither feel guarantees a quieter spacebar.</p>'];
  }
  form.addEventListener('change',()=>{
    output.replaceChildren();
    delete output.dataset.outcome;
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const read = form.dataset.tool==='shortcut_lookup'?lookup:choose;
    const [outcome,html] = read(Object.fromEntries(new FormData(form)));
    output.innerHTML = html;
    const link=document.createElement('a');
    const shortcut=form.dataset.tool==='shortcut_lookup';
    link.href=shortcut?'/guide-layouts.html#sizes-60-65-custom-mm':'/keyboard-finder.html#quiet-'+form.elements.feel.value;
    link.textContent=shortcut?'Need dedicated arrows? Compare 60% and 65% →':'Find quiet keyboards by feel · verify your region separately →';
    if(shortcut||outcome==='version')output.append(link);

    output.dataset.outcome = outcome;
    output.focus({preventScroll:true});
    output.scrollIntoView({block:'nearest'});
  });
  if(form.elements.feel && ['#silent-versions-linear','#silent-versions-tactile'].includes(location.hash)){
    form.elements.feel.value=location.hash.split('-').pop();
    document.getElementById('silent-versions').scrollIntoView();
  }
  form.hidden=false;
})();
