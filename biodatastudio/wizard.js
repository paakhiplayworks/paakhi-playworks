/* Guided Biodata Studio wizard. Keeps the existing form controls and app.js state/rendering intact. */
(function(){
 const $=id=>document.getElementById(id);
 const form=$('form'), gal=$('gal'), ctl=document.querySelector('.ctl'), trbox=document.querySelector('.trbox');
 const main=document.querySelector('main'), editor=document.querySelector('.panel.form'), preview=document.querySelector('.panel.prev');
 if(!form||!gal||!ctl||!editor||!preview)return;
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
 steps.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=(i+1)+'. '+s[0];b.dataset.go=String(i);nav.appendChild(b)});
 const put=(node,i)=>{if(node)panes[i].appendChild(node)};
 put(form,0); put(gal,1);
 // Move the existing controls without recreating them, so every original app.js listener and ID is preserved.
 const take=(selector,i)=>{const el=$(selector);if(!el)return;let node=el;while(node.parentElement&&node.parentElement!==ctl)node=node.parentElement;if(node.parentElement===ctl)put(node,i)};
 take('background',2); take('backgroundColor',2); take('customBackgroundImage',2);
 // Ensure the background upload and clear button travel together.
 const bgUpload=$('customBackgroundUploadControl');if(bgUpload&&bgUpload.parentElement!==panes[2])put(bgUpload,2);
 take('photo',3);take('shape',3);take('more',3);
 take('lang',4);take('bi',4);take('tr',4);put(trbox,4);
 take('headingLang',5);take('headingChoice',5);
 take('bord',6);take('borderColor',6);take('pal',6);take('customInk',6);take('customAccent',6);take('customMuted',6);
 // Group related inputs into clean cards while preserving their IDs.
 const group=(parent,cls)=>{if(!parent)return;parent.classList.add(cls)};
 group($('background').parentElement,'wizard-control');group($('photo').parentElement,'wizard-control');group($('shape').parentElement,'wizard-control');
 group($('lang').parentElement,'wizard-control');group($('headingLang').parentElement,'wizard-control');group($('bord').parentElement,'wizard-control');
 const langrow=document.querySelector('.language-row'); if(langrow)group(langrow,'wizard-control-wide');
 const headingrow=document.querySelector('.heading-row');if(headingrow)group(headingrow,'wizard-control-wide');
 const palette=$('pal').parentElement; if(palette)group(palette,'wizard-control');
 const colours=$('customColourRow');if(colours)group(colours,'wizard-control-wide');
 const bcol=$('borderColorControl');if(bcol)group(bcol,'wizard-control');
 const bgcol=$('backgroundColorControl');if(bgcol)group(bgcol,'wizard-control');
 const extra=$('more').parentElement;if(extra)group(extra,'wizard-control-wide');
 const photo=$('photo').parentElement;if(photo)group(photo,'wizard-control-wide');
 // Keep action buttons in the final step; preview itself remains permanently visible on desktop.
 const actions=preview.querySelector('.act');put(actions,7);const note=$('note');put(note,7);
 const tabs=document.createElement('div');tabs.className='wizard-mobile-tabs';tabs.innerHTML='<button type="button" class="active" data-mobile-view="edit">Options</button><button type="button" data-mobile-view="preview">Live preview</button>';
 editor.insertBefore(tabs,shell);
 let current=0;
 function show(n){current=Math.max(0,Math.min(steps.length-1,n));document.querySelectorAll('.wizard-pane').forEach((p,i)=>p.hidden=i!==current);nav.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('active',i===current);b.classList.toggle('complete',i<current);b.setAttribute('aria-current',i===current?'step':'false')});$('wizardProgress').style.width=((current+1)/steps.length*100)+'%';$('wizardCount').textContent='STEP '+(current+1)+' OF '+steps.length;$('wizardBack').disabled=current===0;$('wizardNext').textContent=current===steps.length-1?'Start again ↺':'Continue →';$('wizardNext').dataset.last=current===steps.length-1?'1':'0';shell.dataset.current=String(current);if(current===7){document.body.classList.add('wizard-final')}else document.body.classList.remove('wizard-final');if(window.dispatchEvent)window.dispatchEvent(new Event('resize'));}
 nav.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)show(+b.dataset.go)});
 $('wizardBack').addEventListener('click',()=>show(current-1));$('wizardNext').addEventListener('click',()=>{if(current===7)show(0);else show(current+1)});
 tabs.addEventListener('click',e=>{const b=e.target.closest('[data-mobile-view]');if(!b)return;document.body.dataset.mobileView=b.dataset.mobileView;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));if(b.dataset.mobileView==='preview')setTimeout(()=>window.dispatchEvent(new Event('resize')),50)});
 // Template links from the landing page still preselect a layout; the guided flow starts with details as requested.
 show(0);
})();
