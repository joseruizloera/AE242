const frame=document.getElementById('lab'),study=document.getElementById('study');
const positions={};let previous='';
function selectPanel(){
 const key=location.hash.slice(1);
 const panel=key==='examples'||key==='part4'?'examples':/^(notes|part[123])$/.test(key)?'notes':'lab';
 if(previous&&previous!=='lab')positions[previous]=study.scrollTop;
 for(const link of document.querySelectorAll('header nav a[href^="#"]')){
  if(link.hash==='#'+panel)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 const inLab=panel==='lab';
 frame.classList.toggle('off',!inLab);frame.inert=!inLab;
 study.hidden=inLab;
 if(inLab&&!frame.hasAttribute('src'))frame.src=frame.dataset.src;
 if(!inLab){
  document.getElementById('notes').hidden=panel==='examples';
  document.getElementById('kind').textContent=panel==='examples'?'Worked examples':'Study guide';
  study.scrollTop=positions[panel]||0;
  if(/^part[1-4]$/.test(key))document.getElementById(key).scrollIntoView();
 }
 previous=panel;
}
window.addEventListener('hashchange',selectPanel);
selectPanel();