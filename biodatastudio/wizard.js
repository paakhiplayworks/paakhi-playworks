/* Guided Biodata Studio wizard. Shared logic remains unchanged; mobile-only preview flow is enabled below. */
(function(){
 const $=id=>document.getElementById(id);
 const once=(k,n,p)=>{try{window.trackOnce&&trackOnce(k,n,p)}catch(e){}};
 const STEP_EVENTS=['step_1_details','step_2_layout','step_3_background','step_4_photo','step_5_language','step_6_heading','step_7_border_colours','step_8_preview_download'];
 const form=$('form'), gal=$('gal'), ctl=document.querySelector('.ctl'), trbox=document.querySelector('.trbox');
 const main=document.querySelector('main'), editor=document.querySelector('.panel.form'), preview=document.querySelector('.panel.prev');
 if(!form||!gal||!ctl||!editor||!preview)return;
 const mobile=window.matchMedia('(max-width: 860px)').matches;
 const steps=[
  ['Your details','Fill in all the biodata details first. Every field remains optional.'],
  ['Choose a layout','Select the template that best suits your style.'],
  ['Background','Choose artwork, a plain background or your own image.'],
  ['Photograph','Add your main photograph, choose its shape and add extra photos.'],
  ['Biodata language','Choose the language and optional bilingual or translation settings.'],
  ['Heading language','Choose how the title and section headings should appear.'],
  ['Border & colours','Finish the design with a border, palette or custom colours.'],
  ['Preview & download','Review the finished biodata, save it or download and share it.']
 ];
 const oldHeading=editor.querySelector('.layout-heading');
 const shell=document.createElement('div');shell.className='wizard-shell';
 const top=document.createElement('div');top.className='wizard-top';
 top.innerHTML='<div class="wizard-kicker">CREATE YOUR BIODATA</div><div class="wizard-progress"><span id="wizardProgress"></span></div><div class="wizard-step-count" id="wizardCount"></div><nav class="wizard-steps" aria-label="Biodata creation steps"></nav>';
 const body=document.createElement('div');body.className='wizard-body';
 const panes=steps.map((s,i)=>{const p=document.createElement('section');p.className='wizard-pane';p.dataset.step=String(i);p.hidden=i!==0;p.innerHTML='<h2>'+s[0]+'</h2><p class="wizard-desc">'+s[1]+'</p><div class="wizard-pane-content"></div>';body.appendChild(p);return p.querySelector('.wizard-pane-content')});
 const bottom=document.createElement('div');bottom.className='wizard-bottom';bottom.innerHTML='<button type="button" id="wizardBack">← Back</button><button type="button" class="pri" id="wizardNext">Continue →</button>';
 if(oldHeading)oldHeading.remove(); editor.insertBefore(shell,form);shell.append(top,body,bottom);
 const nav=top.querySelector('.wizard-steps');
 // On mobile, offer only the four core layouts requested. Hide their large SVG/image thumbnails.
 if(mobile){
  const filterCoreLayouts=()=>{
   const cards=Array.from(gal.children);
   cards.forEach(card=>{
    const label=(card.textContent||card.getAttribute('aria-label')||'').trim().toLowerCase();
    const keep=['classic','modern','royal','elegant'].some(name=>label.includes(name));
    card.hidden=!keep;
    card.querySelectorAll('img,svg').forEach(media=>media.style.display='none');
   });
  };
  filterCoreLayouts();
  new MutationObserver(filterCoreLayouts).observe(gal,{childList:true,subtree:true});
 }
 steps.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=(i+1)+'. '+s[0];b.dataset.go=String(i);nav.appendChild(b)});
 const put=(node,i)=>{if(node)panes[i].appendChild(node)};
 put(form,0); put(gal,1);
 const take=(selector,i)=>{const el=$(selector);if(!el)return;let node=el;while(node.parentElement&&node.parentElement!==ctl)node=node.parentElement;if(node.parentElement===ctl)put(node,i)};
 take('background',2); take('backgroundColor',2); take('customBackgroundImage',2);
 const bgUpload=$('customBackgroundUploadControl');if(bgUpload&&bgUpload.parentElement!==panes[2])put(bgUpload,2);
 take('photo',3);take('shape',3);take('more',3);
 take('lang',4);take('bi',4);take('tr',4);put(trbox,4);
 take('headingLang',5);take('headingChoice',5);
 take('bord',6);take('borderColor',6);take('pal',6);take('customInk',6);take('customAccent',6);take('customMuted',6);
 const group=(parent,cls)=>{if(parent)parent.classList.add(cls)};
 group($('background').parentElement,'wizard-control');group($('photo').parentElement,'wizard-control');group($('shape').parentElement,'wizard-control');
 group($('lang').parentElement,'wizard-control');group($('headingLang').parentElement,'wizard-control');group($('bord').parentElement,'wizard-control');
 const langrow=document.querySelector('.language-row');if(langrow)group(langrow,'wizard-control-wide');
 const headingrow=document.querySelector('.heading-row');if(headingrow)group(headingrow,'wizard-control-wide');
 const palette=$('pal').parentElement;if(palette)group(palette,'wizard-control');
 const colours=$('customColourRow');if(colours)group(colours,'wizard-control-wide');
 const bcol=$('borderColorControl');if(bcol)group(bcol,'wizard-control');
 const bgcol=$('backgroundColorControl');if(bgcol)group(bgcol,'wizard-control');
 const extra=$('more').parentElement;if(extra)group(extra,'wizard-control-wide');
 const photo=$('photo').parentElement;if(photo)group(photo,'wizard-control-wide');
 // Mobile-only quick colour palettes: background presets live with the
 // background step, and border presets live with Border & colours.
 if(mobile){
  // Circle swatches only (the native colour boxes are hidden on mobile). Each colour comes in four
  // shades; shades of one colour stack in a column.
  const BG_FAMILIES=[['Ivory',['#fffdf7','#fffaf2','#fff3e0','#fbe8c8']],['Rose',['#fff7f5','#ffeae4','#fddcd2','#f8cbbd']],['Sage',['#f7fbf6','#ebf4e8','#dcebd7','#cde2c6']],['Sky',['#f6faff','#e9f2fb','#d9e8f6','#c8ddf0']],['Lavender',['#fbf8fe','#f2ecf9','#e6ddf3','#dacdec']],['Grey',['#ffffff','#f6f6f6','#ececec','#e0e0e0']]];
  const BORDER_FAMILIES=[['Maroon',['#4a0d18','#6e1423','#9a2d40','#c0586a']],['Gold',['#7d5f1d','#b08d3c','#cba75a','#e0c783']],['Brown',['#4d3120','#8b5e3c','#a97d5b','#c9a285']],['Green',['#1c4034','#315f50','#4f8372','#86ad9f']],['Navy',['#1b2a47','#344767','#52709e','#86a3cb']],['Black',['#000000','#222222','#555555','#8c8c8c']]];
  const makeSwatches=(title,families,apply,input)=>{
   const box=document.createElement('div');box.className='mobile-colour-palette';
   const label=document.createElement('div');label.className='mobile-palette-label';label.textContent=title;box.appendChild(label);
   const row=document.createElement('div');row.className='mobile-palette-swatches';
   const buttons=[];
   for(let shade=0;shade<4;shade++)families.forEach(([fam,shades])=>{
    const colour=shades[shade],b=document.createElement('button');b.type='button';b.className='mobile-colour-swatch';
    const name=fam+' – shade '+(shade+1);b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed','false');b.dataset.colour=colour;b.style.backgroundColor=colour;
    b.addEventListener('click',()=>{apply(colour);sync()});row.appendChild(b);buttons.push(b);
   });
   const sync=()=>{const cur=(input&&input.value||'').toLowerCase();buttons.forEach(b=>{const on=b.dataset.colour===cur;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',on?'true':'false')})};
   if(input){input.addEventListener('input',sync);input.addEventListener('change',sync)}
   box.appendChild(row);box.sync=sync;sync();return box;
  };
  const bgPalette=makeSwatches('Background colour',BG_FAMILIES,colour=>{
   const sel=$('background'),input=$('backgroundColor');sel.value='custom-color';sel.dispatchEvent(new Event('change',{bubbles:true}));input.value=colour;input.dispatchEvent(new Event('input',{bubbles:true}));
  },$('backgroundColor'));
  const bgControl=$('background').parentElement;if(bgControl)bgControl.appendChild(bgPalette);
  const syncBgPalette=()=>{bgPalette.hidden=$('background').value!=='custom-color';bgPalette.style.display=bgPalette.hidden?'none':'';bgPalette.sync()};
  $('background').addEventListener('change',syncBgPalette);syncBgPalette();
  const borderPalette=makeSwatches('Border colour',BORDER_FAMILIES,colour=>{
   const input=$('borderColor');input.value=colour;input.dispatchEvent(new Event('input',{bubbles:true}));
  },$('borderColor'));
  const borderControl=$('borderColorControl');if(borderControl)borderControl.appendChild(borderPalette);
 }
 const actions=preview.querySelector('.act');put(actions,7);const note=$('note');put(note,7);
 const tabs=document.createElement('div');tabs.className='wizard-mobile-tabs';tabs.innerHTML='<button type="button" class="active" data-mobile-view="edit">Edit</button><button type="button" data-mobile-view="preview">Live preview</button>';
 editor.insertBefore(tabs,shell);
 let current=0, mobileView='edit';
 function mobilePreviewPlacement(){
  if(!mobile)return;
  if(mobileView==='preview'){
   if(preview.parentElement!==main)main.appendChild(preview);
   return;
  }
  // During detail entry, keep the form uncluttered. From layout selection onward,
  // place the live A4 preview first and the current step's controls underneath it.
  if(current>=1){panes[current].insertBefore(preview,panes[current].firstChild)}
  else if(preview.parentElement!==main){main.appendChild(preview)}
 }
 function show(n){
  current=Math.max(0,Math.min(steps.length-1,n));
  once('step'+current,STEP_EVENTS[current],{step:current+1,step_label:steps[current][0]}); // funnel: first time each step is opened
  document.querySelectorAll('.wizard-pane').forEach((p,i)=>p.hidden=i!==current);
  nav.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('active',i===current);b.classList.toggle('complete',i<current);b.setAttribute('aria-current',i===current?'step':'false')});
  $('wizardProgress').style.width=((current+1)/steps.length*100)+'%';
  $('wizardCount').textContent='STEP '+(current+1)+' OF '+steps.length;
  $('wizardBack').disabled=current===0;
  $('wizardNext').textContent=current===steps.length-1?'Start again ↺':'Continue →';
  $('wizardNext').dataset.last=current===steps.length-1?'1':'0';
  shell.dataset.current=String(current);
  if(current===7)document.body.classList.add('wizard-final');else document.body.classList.remove('wizard-final');
  mobilePreviewPlacement();
  if(mobile){
   const wrap=$('wrap');if(wrap)wrap.scrollTop=0;preview.scrollTop=0;
   // Moving the preview between wizard panes changes its available width.
   // Re-run the existing fit/layout pass after the browser has applied the move.
   requestAnimationFrame(()=>{window.dispatchEvent(new Event('resize'));requestAnimationFrame(()=>{window.dispatchEvent(new Event('resize'));if(wrap)wrap.scrollTop=0})});
  }else if(window.dispatchEvent)window.dispatchEvent(new Event('resize'));
 }
 nav.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)show(+b.dataset.go)});
 $('wizardBack').addEventListener('click',()=>show(current-1));
 $('wizardNext').addEventListener('click',()=>{if(current===7)show(0);else show(current+1)});
 tabs.addEventListener('click',e=>{
  const b=e.target.closest('[data-mobile-view]');if(!b)return;
  mobileView=b.dataset.mobileView;
  if(mobileView==='preview')once('live_preview','live_preview_view');
  document.body.dataset.mobileView=mobileView;
  tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));
  if(mobileView==='preview'){
   main.appendChild(preview);
   shell.hidden=true;
  }else{
   shell.hidden=false;
   mobilePreviewPlacement();
  }
  setTimeout(()=>window.dispatchEvent(new Event('resize')),50);
 });
 // The original top-level Edit/Preview switch is desktop-only. Mobile has one
 // persistent pair of tabs: Edit and Live preview.
 if(mobile){
  document.body.classList.add('biodata-mobile');
  const outer=document.querySelector('.tabs');if(outer)outer.hidden=true;
  document.body.dataset.mobileView='edit';

  // The local-device save control is intentionally removed on mobile. Progress
  // remains recoverable through the existing app persistence; final sharing is
  // handled by the explicit PDF / image chooser below.
  const localSave=$('save');if(localSave)localSave.remove();

  // WhatsApp sharing on mobile is a two-step flow:
  //   Step 1: choose PDF or image and wait while the file is built.
  //   Step 2: tap "Share on WhatsApp". Phones only allow navigator.share() straight from a tap, and building
  //           a PDF takes long enough to use up the first tap, so sharing needs its own fresh tap.
  const wa=$('wa');
  if(wa){
   const chooser=document.createElement('div');
   chooser.className='mobile-share-chooser';chooser.hidden=true;
   chooser.innerHTML='<div class="mobile-share-card" role="dialog" aria-modal="true" aria-labelledby="mobileShareTitle"><button type="button" class="mobile-share-close" aria-label="Close">×</button><h3 id="mobileShareTitle"></h3><p class="mobile-share-msg" role="status"></p><div class="mobile-share-actions"></div></div>';
   document.body.appendChild(chooser);
   const card=chooser.querySelector('.mobile-share-card'),titleEl=chooser.querySelector('h3'),msgEl=chooser.querySelector('.mobile-share-msg'),actionsEl=chooser.querySelector('.mobile-share-actions');
   let run=0;
   const noteEl=()=>$('note');
   const close=()=>{run++;chooser.hidden=true};
   const setView=(title,msg,buttons,busyState)=>{
    titleEl.textContent=title;msgEl.textContent=msg;actionsEl.innerHTML='';
    actionsEl.classList.toggle('single',buttons.length<2);card.classList.toggle('busy',!!busyState);
    buttons.forEach(([label,fn])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);actionsEl.appendChild(b)});
   };
   const caption=()=>'Marriage Biodata'+(D.name?': '+D.name:'');
   const chooseView=()=>setView('Share biodata on WhatsApp','Step 1: choose the file format. Step 2: tap Share to send it.',[['Share as PDF',()=>prepare('pdf')],['Share as image',()=>prepare('image')]]);
   const saveToDevice=(blob,fileName,format,label)=>{
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=fileName;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
    tk('share_whatsapp',{method:'download_fallback',format,template:C.tpl});
    setView('Saved to your phone','Your '+label+' was downloaded. Open WhatsApp, choose a chat and attach it.',[['Open WhatsApp',()=>{window.location.href='https://wa.me/?text='+encodeURIComponent(caption())}],['Close',close]]);
   };
   const readyView=(file,blob,fileName,format,label)=>{
    tk('share_ready',{format});const canShare=typeof navigator.share==='function'&&(typeof navigator.canShare!=='function'||navigator.canShare({files:[file]}));
    const download=()=>saveToDevice(blob,fileName,format,label);
    const share=async()=>{
     // navigator.share() is the first thing called here, directly inside the tap.
     try{
      await navigator.share({files:[file],title:'Biodata',text:caption()});
      tk('share_whatsapp',{method:'native',format,template:C.tpl});
      close();if(noteEl())noteEl().textContent='Choose WhatsApp in the sharing options to send your '+label+'.';
     }catch(err){
      if(err&&err.name==='AbortError')return; // they closed the share sheet: leave the Share button available
      console.warn('Native sharing failed; saving the file instead.',err);download();
     }
    };
    if(canShare)setView('Your '+label+' is ready','Step 2: tap the button below, then choose WhatsApp.',[['Share on WhatsApp',share],['Save instead',download]]);
    else setView('Your '+label+' is ready','This browser can’t send files straight to WhatsApp. Save it, then attach it in WhatsApp.',[['Save '+label,download],['Close',close]]);
    if(noteEl())noteEl().textContent='Your '+label+' is ready.';
   };
   const prepare=async format=>{
    const my=++run,label=format==='pdf'?'PDF':'image';tk('share_format',{format});
    setView('Preparing your '+label+'…','Please wait a few seconds and keep this page open.',[],true);
    if(noteEl())noteEl().textContent='Preparing '+label+'…';
    try{
     const base=((D.name||'biodata').trim().replace(/\s+/g,'-')||'biodata')+'-biodata';
     let blob,fileName,mime;
     if(format==='pdf'){const pdf=await makePDF();blob=pdf.output('blob');fileName=base+'.pdf';mime='application/pdf'}
     else{const canvas=await snap();blob=await new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(new Error('Could not create image')),'image/png'));fileName=base+'.png';mime='image/png'}
     if(my!==run)return; // closed while preparing
     readyView(new File([blob],fileName,{type:mime}),blob,fileName,format,label);
    }catch(err){
     if(my!==run)return;
     console.error(err);tk('export_error',{format});
     const msg=err&&err.message==='empty'?'Please fill in some details first.':'We could not prepare the '+label+' ('+String(err&&err.message||err).slice(0,80)+').';
     setView('Something went wrong',msg,[['Try again',()=>prepare(format)],['Close',close]]);
     if(noteEl())noteEl().textContent='';
    }
   };
   chooser.addEventListener('click',e=>{if(e.target===chooser||e.target.closest('.mobile-share-close'))close()});
   wa.onclick=()=>{run++;tk('share_open');chooseView();chooser.hidden=false};
  }
 }
 show(0);
})();
