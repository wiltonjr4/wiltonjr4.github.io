const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const modal=$('dialog'), viewer=$('#viewer')
function display(el){viewer.replaceChildren(el);modal.showModal()}
all('.play').forEach(btn=>btn.onclick=()=>{
 const video=document.createElement('video')
 video.controls=true;video.playsInline=true;video.src='assets/'+btn.dataset.film+'.mp4'
 display(video);video.play().catch(()=>{})
})
all('.zoom').forEach(btn=>btn.onclick=()=>{const img=btn.firstElementChild.cloneNode();img.loading='eager';display(img)})
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{viewer.querySelector('video')?.pause();viewer.replaceChildren()}
let active=0
all('.switch button').forEach((b,i)=>b.onclick=()=>{
 const slides=all('.hero')
 active=(active+(i?1:-1)+slides.length)%slides.length
 slides.forEach((s,k)=>s.hidden=k!==active)
 $('#counter').textContent='0'+(active+1)+' / 02'
 $('.rail b').style.transform='translateX('+active*100+'%)'
})
if($('.archive')){
 let mode=0, page=0
 const input=$('input'), filter=$('select'), tabs=all('.tabs button'), [prev,next]=all('.pager button')
 const logs=runs.map(([id,engine,test,status,t,n,g,v,c,span,frames,seed])=>[engine,id,test.replaceAll('_',' '),t==null?'—':t+' s',status+' · '+n+' samples · '+span+' s capture · '+(n<2?'Single reading':(g??'—')+'% mean GPU · '+(v??'—')+' MiB peak VRAM · '+(c??'—')+' °C peak')+(frames?' · '+frames+'f':'')+(seed?' · seed '+seed:'')])
 function refresh(reset=true){
  if(reset)page=0
  const rows=(mode?logs:notes).filter(r=>(!filter.value||filter.value===r[0])&&r.join(' ').toLowerCase().includes(input.value.trim().toLowerCase()))
  $('output').value=rows.length+' entries'
  const box=$('#results');box.replaceChildren()
  if(!rows.length)box.textContent='No matches. Try another term or category.'
  rows.slice(page*12,page*12+12).forEach(([cat,id,name,t,obs])=>{
   const row=document.createElement('div');row.className='row'
   for(let v of [id,name,t,obs]){let child=document.createElement('span');child.textContent=v;row.append(child)}
   box.append(row)
  })
  prev.disabled=!page;next.disabled=(page+1)*12>=rows.length
  $('.pager span').textContent=rows.length?(page+1)+' / '+Math.ceil(rows.length/12):''
 }
 tabs.forEach((btn,i)=>btn.onclick=()=>{
  mode=i;tabs.forEach((t,k)=>t.setAttribute('aria-pressed',k===mode))
  filter.replaceChildren(new Option(mode?'All engines':'All categories',''))
  for(const cat of new Set((mode?logs:notes).map(r=>r[0])))filter.add(new Option(cat,cat))
  input.value='';refresh()
 })
 input.oninput=filter.onchange=()=>refresh()
 prev.onclick=next.onclick=e=>{page+=e.target===prev?-1:1;refresh(false);$('.tabs').scrollIntoView()}
 tabs[0].click()
}
