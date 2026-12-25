const $=id=>document.getElementById(id);
const svg=(shape,label)=>{
  const t=document.createElement('template');
  t.innerHTML='<svg viewBox="-18 -18 36 36" role="img">'+shape+'</svg>';
  const el=t.content.firstChild; el.setAttribute('aria-label',label); return el;
};
function render(){
  const frag=document.createDocumentFragment();
  for(const text of $('in').value.normalize('NFKC').split(/\r?\n/)){
    const line=document.createElement('div'); line.className='line';
    for(const w of text.split(/\s+/).filter(Boolean)){
      const word=document.createElement('span'); word.className='word';
      const key=w.toLowerCase();
      if(Object.hasOwn(SHORT,key)) word.append(svg(SHORT[key],w));
      else for(const ch of w){
        const u=ch.toUpperCase();
        word.append(/^[a-z]$/i.test(ch)?svg(S[u],u):ch);
      }
      line.append(word);
    }
    frag.append(line);
  }
  $('out').replaceChildren(frag);
}
let timer;
$('in').oninput=()=>{clearTimeout(timer);timer=setTimeout(render,150)};
$('size').oninput=e=>$('out').style.setProperty('--s',e.target.value+'px');
$('print').onclick=()=>{render();window.print()};
$('clear').onclick=()=>{$('in').value='';$('file').value='';$('status').textContent='';render()};

const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('Could not load the file reader. Check your internet.'))};document.head.append(s)});
const CDN='https://cdnjs.cloudflare.com/ajax/libs/';
async function readPDF(buf){
  if(!window.pdfjsLib) await load(CDN+'pdf.js/3.11.174/pdf.min.js');
  pdfjsLib.GlobalWorkerOptions.workerSrc=CDN+'pdf.js/3.11.174/pdf.worker.min.js';
  const doc=await pdfjsLib.getDocument({data:buf,isEvalSupported:false}).promise;
  let out='';
  for(let i=1;i<=doc.numPages;i++){
    const c=await (await doc.getPage(i)).getTextContent();
    out+=c.items.map(t=>t.str+(t.hasEOL?'\n':'')).join('')+'\n\n';
  }
  return out.trim();
}
async function readDOCX(buf){
  if(!window.mammoth) await load(CDN+'mammoth/1.6.0/mammoth.browser.min.js');
  return (await mammoth.extractRawText({arrayBuffer:buf})).value.trim();
}
$('file').onchange=async e=>{
  const f=e.target.files[0]; if(!f) return;
  $('status').textContent='Reading...';
  try{
    const n=f.name.toLowerCase();
    const text=n.endsWith('.pdf')?await readPDF(await f.arrayBuffer())
      :n.endsWith('.docx')?await readDOCX(await f.arrayBuffer()):await f.text();
    $('in').value=text; render();
    $('status').textContent=text?'':'No text found. Scanned pages and photos are not supported yet.';
  }catch(err){$('status').textContent='Could not read this file. '+err.message}
};

for(const c in S){
  const d=document.createElement('div'); d.className='word card'; d.append(svg(S[c],c),c); $('chart').append(d);
}
$('in').value='Hello Tarun'; render();

const toggle=document.querySelector('.menu-toggle'),nav=$('main-nav');
const setNav=open=>{nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open)};
toggle.onclick=()=>setNav(!nav.classList.contains('open'));
nav.onclick=()=>setNav(false);

// ---- Encode / decode tabs ----
document.querySelectorAll('.preview-tab').forEach(tab=>tab.onclick=()=>{
  document.querySelectorAll('.preview-tab').forEach(t=>{
    const on=t===tab; t.classList.toggle('is-active',on); t.setAttribute('aria-selected',on);
    $(t.dataset.panel).hidden=!on;
  });
});

// ---- Decoder: tap symbols to get normal text back ----
const decoded=$('decoded');
const add=text=>{decoded.value+=text};
for(const c in S){
  const b=document.createElement('button'); b.type='button'; b.className='key word';
  b.setAttribute('aria-label','Symbol '+Object.keys(S).indexOf(c));
  b.append(svg(S[c],'symbol')); b.onclick=()=>add(c.toLowerCase()); $('keys').append(b);
}
$('space').onclick=()=>add(' ');
$('newline').onclick=()=>add('\n');
$('back').onclick=()=>{decoded.value=decoded.value.slice(0,-1)};
$('wipe').onclick=()=>{decoded.value=''};
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(decoded.value);$('copied').textContent='Copied.'}
  catch{decoded.select();$('copied').textContent='Press Ctrl+C or Cmd+C to copy.'}
};
