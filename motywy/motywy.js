/* Przełącznik motywów podglądu – zapamiętuje wybór (localStorage) i czyta ?motyw= z adresu. */
(function(){
var cur='',KEY='ogniwo-motyw',FONTS={"wycinanka": "family=Brygada+1918:wght@500;600;700&family=Lato:wght@400;700;900", "lowicz": "family=Poltawski+Nowy:wght@500;600;700&family=Lato:wght@400;700;900", "plakat": "family=Bona+Nova:ital,wght@0,400;0,700;1,400&family=Lato:wght@400;700;900"},OPTS=[["", "Podstawowy (bez motywu)"], ["wycinanka", "Wycinanka (biało-czerwona)"], ["lowicz", "Łowicz (pasiaki)"], ["plakat", "Plakat (polska szkoła plakatu)"]],d=document.documentElement;
function loadFont(v){if(!FONTS[v]||document.getElementById('mf-'+v))return;var l=document.createElement('link');l.id='mf-'+v;l.rel='stylesheet';
l.href='https://fonts.googleapis.com/css2?'+FONTS[v]+'&display=swap';document.head.appendChild(l);}
function apply(v){if(!FONTS[v])v='';cur=v;if(!window.MOTYW_NEUTRAL){if(v){d.setAttribute('data-motyw',v);loadFont(v);}else d.removeAttribute('data-motyw');}
try{localStorage.setItem(KEY,v)}catch(e){}document.querySelectorAll('select.motyw').forEach(function(s){s.value=v});
document.querySelectorAll('iframe').forEach(function(f){try{f.contentWindow.ogniwoMotyw(v)}catch(e){}});}
window.ogniwoMotyw=apply;
var q=(location.search.match(/[?&]motyw=([a-z]*)/)||[])[1],v=q!==undefined?q:'';
if(q===undefined){try{v=localStorage.getItem(KEY)||''}catch(e){}}
apply(v);
document.addEventListener('DOMContentLoaded',function(){
 apply(cur);
 document.querySelectorAll('[data-motyw-slot]').forEach(function(slot){
  var lab=document.createElement('label');lab.className='motyw-pick';lab.textContent='Styl: ';
  var s=document.createElement('select');s.className='motyw';s.setAttribute('aria-label','Styl podglądu');
  OPTS.forEach(function(o){var op=document.createElement('option');op.value=o[0];op.textContent=o[1];s.appendChild(op);});
  s.value=cur;s.addEventListener('change',function(){apply(s.value)});
  lab.appendChild(s);slot.appendChild(lab);});
});})();
