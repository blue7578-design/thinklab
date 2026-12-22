(()=>{
const one=s=>document.querySelector(s),id=+document.body.dataset.ride;
const title=one('main header h1,main header .title');
title.textContent=['','무지개 미끄럼틀','블록 놀이터','거울의 집','빙글빙글','숫자 기차','열매 바구니','동물 시소','숫자 징검다리','생각 관람차','회전목마','동물 친구 집','보물찾기'][id]
const icon=document.createElement('i');icon.className='rideIcon';icon.style.setProperty('--ride',((id-1)%4*100/3)+'% '+Math.floor((id-1)/4)*50+'%');title.prepend(icon)
one('header a').textContent='‹ 놀이 지도'
let next=one('#next'),score=one('#stars,#gems')
if(next&&score)new MutationObserver(()=>{if(!next.hidden){score.classList.remove('wonPop');void score.offsetWidth;score.classList.add('wonPop')}}).observe(next,{attributes:true,attributeFilter:['hidden']})
if([1,5,7,9,11,12].includes(id)){
 const marks=new Set()
 document.addEventListener('park-start',()=>marks.clear())
 const update=()=>document.querySelectorAll('#rules>span,aside ol>li').forEach(el=>{
 if(el.hasAttribute('role')||el.querySelector('button')||el.parentElement.children.length<2)return
 const tag=Array.from(el.parentNode.children).indexOf(el)+'/'+el.textContent
 el.classList.toggle('marked',marks.has(tag))
 el.tabIndex=0;el.setAttribute('role','checkbox');el.setAttribute('aria-checked',marks.has(tag));el.title='읽은 단서에 표시하기'
 el.onclick=()=>{let on=el.classList.toggle('marked');el.setAttribute('aria-checked',on);if(on)marks.add(tag);else marks.delete(tag)}
 el.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();el.click()}}
 })
 update();new MutationObserver(update).observe(one('article'),{childList:true,subtree:true})
}
})()

;(() => {
 const id=Number(document.body.dataset.ride)
 if(!id||id===9)return
 const box=document.createElement('dialog')
 box.id='parkResult'
 box.setAttribute('aria-labelledby','parkTitle')
 box.setAttribute('aria-describedby','parkExplanation')
 box.innerHTML=`<i class="ride" aria-hidden="true"></i>
 <h2 id="parkTitle"></h2><p id="parkExplanation"></p>
 <div class="stamp"></div>
 <form method="dialog"><button type="submit" class="review">다시 보기</button>
 <button type="button" class="go" autofocus></button></form>`
 document.body.append(box)
 const child=s=>box.querySelector(s)
 child('.ride').style.backgroundPosition=((id-1)%4*100/3)+'% '+Math.floor((id-1)/4)*50+'%'
 const advance=child('.go')
 let timer,shown=false
 const reset=()=>{clearTimeout(timer);shown=false;if(box.open)box.close()}
 const show=(number,count,message,first=false)=>{
   if(shown)return
   shown=true
   const bonus=number===50
   const next=document.getElementById('next')
   const action=bonus&&id===3?document.getElementById('gems'):next
   child('h2').textContent=first?'첫 모양 완성!':bonus?'추가 도전 성공!':[3,4,5,6,7,10].includes(id)?'정답!':'성공!'
   child('p').textContent=message.replace(/^[★⭐✦💎\s]+/u,'').replace(/^성공!\s*/,'')
   const prize=['','무지개 별','별','보석','바람개비','승차권','사과 도장'][id]||'별 도장'
   child('.stamp').textContent='★ '+prize+' '+count+' / 50'
   advance.textContent=first?'두 번째 모양 →':bonus&&id===3?'보석 목록':number>=49?next.textContent:number%10===9?'다음 단계 →':'다음 문제 →'
   advance.onclick=()=>{if(!box.open)return;box.close();action.click()}
   const delay=matchMedia('(prefers-reduced-motion:reduce)').matches?0:({7:550,8:450,10:1950,11:1500,12:650}[id]??210)
   timer=setTimeout(()=>{
     if(!document.querySelector('dialog[open]')&&!action.disabled)box.showModal()
   },delay)
 }
 window.parkResult={show,reset}
})()
