const frame=document.getElementById('lab'), study=document.getElementById('study');
const notes=document.getElementById('notes'), examples=document.getElementById('examples');
const positions={};
let previous='';
function selectPanel(){
 const key=location.hash.slice(1);
 const panel=key==='examples'||key==='part4'?'examples':/^(notes|math|part[123])$/.test(key)?'notes':'lab';
 if(previous && previous!=='lab') positions[previous]=study.scrollTop;
 for(const link of document.querySelectorAll('header nav a[href^="#"]')){
  if(link.hash==='#'+panel) link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 const inLab=panel==='lab';
 frame.classList.toggle('off',!inLab);
 frame.inert=!inLab;
 study.hidden=inLab;
 if(inLab && !frame.hasAttribute('src')) frame.src=frame.dataset.src;
 if(!inLab){
  const reading=panel==='notes';
  notes.hidden=!reading;
  examples.hidden=reading;
  study.querySelector('.example-intro').hidden=reading;
  document.getElementById('kind').textContent=reading?'Notes':'Worked examples';
  if(key==="math" || /^part[1-4]$/.test(key)){
   const target=document.getElementById(key), container=target.closest('details');
   if(container) container.open=true;
   target.scrollIntoView({block:'start'});
  }else study.scrollTop=previous===panel?0:(positions[panel]||0);
 }
 previous=panel;
}
window.addEventListener('hashchange',selectPanel);
document.addEventListener('click',event=>{
 const a=event.target.closest('a[href^="#"]');
 if(a && a.hash===location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey){
  event.preventDefault();
  selectPanel();
 }
});
for(const button of notes.querySelectorAll('[data-set]')){
 button.addEventListener('click',()=>{
  for(const b of notes.querySelectorAll('[data-set]')) b.setAttribute('aria-pressed',String(b===button));
  for(const view of notes.querySelectorAll('[data-view]')){
   const show=view.dataset.view===button.dataset.set;
   if(view.tagName==='SPAN') view.hidden=!show;
   else view.style.display=show?'':'none';
  }
 });
}
for(const button of notes.querySelectorAll('.answers button')){
 button.addEventListener('click',()=>{
  for(const b of notes.querySelectorAll('.answers button'))b.setAttribute('aria-pressed',String(b===button));
  const correct=button.dataset.right==='1';
  const result=notes.querySelector('.result');
  result.classList.toggle('correct',correct);
  result.textContent=(correct?'Correct. ':'Try again. ')+button.dataset.explain;
 });
}
window.addEventListener('beforeprint',()=>{
 for(const d of notes.querySelectorAll('details:not([open])')){d.dataset.print='true';d.open=true;}
});
window.addEventListener('afterprint',()=>{
 for(const d of notes.querySelectorAll('details[data-print]')){delete d.dataset.print;d.open=false;}
});
selectPanel();
