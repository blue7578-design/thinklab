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
