/* Guided Biodata Studio wizard. Shared logic remains unchanged; mobile-only preview flow is enabled below. */
(function(){
 const $=id=>document.getElementById(id);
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
  const makeSwatches=(title,values,apply)=>{
   const box=document.createElement('div');box.className='mobile-colour-palette';
   const label=document.createElement('div');label.className='mobile-palette-label';label.textContent=title;box.appendChild(label);
   const row=document.createElement('div');row.className='mobile-palette-swatches';
   values.forEach(([name,colour])=>{const b=document.createElement('button');b.type='button';b.className='mobile-colour-swatch';b.title=name;b.setAttribute('aria-label',name);b.style.backgroundColor=colour;b.addEventListener('click',()=>apply(colour));row.appendChild(b)});
   box.appendChild(row);return box;
  };
  const bgPalette=makeSwatches('Background colour',['#fffaf2','#fff1e6','#f8f4e9','#f3f6f2','#eef3f8','#ffffff'].map((c,i)=>[['Ivory','Warm cream','Soft beige','Pale sage','Pale blue','White'][i],c]),colour=>{
   const sel=$('background'),input=$('backgroundColor');sel.value='custom-color';sel.dispatchEvent(new Event('change',{bubbles:true}));input.value=colour;input.dispatchEvent(new Event('input',{bubbles:true}));
  });
  const bgControl=$('background').parentElement;if(bgControl)bgControl.appendChild(bgPalette);
  const syncBgPalette=()=>{bgPalette.hidden=$('background').value!=='custom-color';bgPalette.style.display=bgPalette.hidden?'none':''};
  $('background').addEventListener('change',syncBgPalette);syncBgPalette();
  const borderPalette=makeSwatches('Boundary colour',['#6e1423','#b08d3c','#8b5e3c','#315f50','#344767','#222222'].map((c,i)=>[['Maroon','Gold','Brown','Green','Navy','Black'][i],c]),colour=>{
   const input=$('borderColor');input.value=colour;input.dispatchEvent(new Event('input',{bubbles:true}));
  });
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

  // Replace the old image-only WhatsApp action with a format chooser. The native
  // Android share sheet can then send the selected PDF or PNG to WhatsApp.
  const wa=$('wa');
  if(wa){
   const chooser=document.createElement('div');
   chooser.className='mobile-share-chooser';chooser.hidden=true;
   chooser.innerHTML='<div class="mobile-share-card" role="dialog" aria-modal="true" aria-labelledby="mobileShareTitle"><button type="button" class="mobile-share-close" aria-label="Close">×</button><h3 id="mobileShareTitle">Share biodata on WhatsApp</h3><p>Choose the file format you want to share.</p><div class="mobile-share-actions"><button type="button" data-share-format="pdf">Share as PDF</button><button type="button" data-share-format="image">Share as image</button></div></div>';
   document.body.appendChild(chooser);
   const close=()=>{chooser.hidden=true};
   const downloadPrepared=(file,blob,fileName,noteEl,format)=>{
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=fileName;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
    if(noteEl)noteEl.textContent='The file was downloaded. Open WhatsApp, choose the chat, and attach the '+(format==='pdf'?'PDF':'image')+'.';
    tk('share_whatsapp',{method:'download_fallback',format,template:C.tpl});
   };
   chooser.addEventListener('click',e=>{if(e.target===chooser||e.target.closest('.mobile-share-close'))close()});
   wa.onclick=()=>{const oldReady=chooser.querySelector('[data-pdf-ready]');if(oldReady)oldReady.remove();chooser.hidden=false};
   chooser.querySelectorAll('[data-share-format]').forEach(btn=>btn.addEventListener('click',async()=>{
    const format=btn.dataset.shareFormat;close();
    const noteEl=$('note');if(noteEl)noteEl.textContent='Preparing '+(format==='pdf'?'PDF':'image')+'…';
    try{
     let blob,fileName,mime;
     if(format==='pdf'){
      const pdf=await makePDF();blob=pdf.output('blob');fileName=((D.name||'biodata').trim().replace(/\s+/g,'-')||'biodata')+'-biodata.pdf';mime='application/pdf';
     }else{
      const canvas=await snap();blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Could not create image')),'image/png'));
      fileName=((D.name||'biodata').trim().replace(/\s+/g,'-')||'biodata')+'-biodata.png';mime='image/png';
     }
     const file=new File([blob],fileName,{type:mime});
     // PDF rendering is asynchronous and can consume Android Chrome's transient
     // user activation. Prepare the PDF first, then require a fresh explicit tap
     // to open the native share sheet. This avoids the common NotAllowedError.
     if(format==='pdf'){
      const card=chooser.querySelector('.mobile-share-card');
      let ready=card.querySelector('[data-pdf-ready]');
      if(!ready){ready=document.createElement('button');ready.type='button';ready.dataset.pdfReady='1';ready.className='pri';ready.style.cssText='width:100%;margin-top:12px';card.appendChild(ready)}
      ready.textContent='PDF ready — tap to share';
      if(noteEl)noteEl.textContent='PDF prepared. Tap the button in the sharing panel to open Android sharing.';
      chooser.hidden=false;
      ready.onclick=async()=>{
       // Invoke navigator.share directly from this trusted tap, before awaiting.
       try{
        if(typeof navigator.share==='function'){
         const sharePromise=navigator.share({files:[file],title:'Biodata',text:'Marriage Biodata'+(D.name?': '+D.name:'')});
         await sharePromise;
         chooser.hidden=true;ready.remove();if(noteEl)noteEl.textContent='Choose WhatsApp in the sharing options to send your PDF.';
         tk('share_whatsapp',{method:'native',format:'pdf',template:C.tpl});
        }else{downloadPrepared(file,blob,fileName,noteEl,'pdf');chooser.hidden=true}
       }catch(shareError){
        if(shareError&&shareError.name==='AbortError')return;
        console.warn('PDF native sharing unavailable; downloading instead.',shareError);
        downloadPrepared(file,blob,fileName,noteEl,'pdf');chooser.hidden=true;ready.remove();
       }
      };
      return;
     }
     let shared=false;
     if(typeof navigator.share==='function'){
      try{const sharePromise=navigator.share({files:[file],title:'Biodata',text:'Marriage Biodata'+(D.name?': '+D.name:'')});await sharePromise;shared=true}
      catch(shareError){if(shareError&&shareError.name==='AbortError')throw shareError;console.warn('Native image sharing unavailable; downloading instead.',shareError)}
     }
     if(shared){if(noteEl)noteEl.textContent='Choose WhatsApp in the sharing options to send your image.';tk('share_whatsapp',{method:'native',format,template:C.tpl})}
     else downloadPrepared(file,blob,fileName,noteEl,format);
    }catch(err){if(err&&err.name==='AbortError'){if(noteEl)noteEl.textContent='';return}console.error(err);if(noteEl)noteEl.textContent='Could not prepare the file. Please try again.';tk('export_error',{format})}
   }));
  }
 }
 show(0);
})();
