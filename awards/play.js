(()=>{
'use strict'
const root=new URL('.',document.currentScript.src).href, catalog=[{"group": 3, "area": "생각 놀이터", "title": "무지개 미끄럼틀", "stage": "새싹", "file": "playground/growth/topic01-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "무지개 미끄럼틀", "stage": "동빛", "file": "playground/growth/topic01-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "무지개 미끄럼틀", "stage": "은빛", "file": "playground/growth/topic01-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "무지개 미끄럼틀", "stage": "금빛", "file": "playground/growth/topic01-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "블록 놀이터", "stage": "새싹", "file": "playground/growth/topic02-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "블록 놀이터", "stage": "동빛", "file": "playground/growth/topic02-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "블록 놀이터", "stage": "은빛", "file": "playground/growth/topic02-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "블록 놀이터", "stage": "금빛", "file": "playground/growth/topic02-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "거울의 집", "stage": "새싹", "file": "playground/growth/topic03-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "거울의 집", "stage": "동빛", "file": "playground/growth/topic03-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "거울의 집", "stage": "은빛", "file": "playground/growth/topic03-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "거울의 집", "stage": "금빛", "file": "playground/growth/topic03-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "빙글빙글", "stage": "새싹", "file": "playground/growth/topic04-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "빙글빙글", "stage": "동빛", "file": "playground/growth/topic04-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "빙글빙글", "stage": "은빛", "file": "playground/growth/topic04-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "빙글빙글", "stage": "금빛", "file": "playground/growth/topic04-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "숫자 기차", "stage": "새싹", "file": "playground/growth/topic05-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "숫자 기차", "stage": "동빛", "file": "playground/growth/topic05-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "숫자 기차", "stage": "은빛", "file": "playground/growth/topic05-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "숫자 기차", "stage": "금빛", "file": "playground/growth/topic05-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "열매 바구니", "stage": "새싹", "file": "playground/growth/topic06-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "열매 바구니", "stage": "동빛", "file": "playground/growth/topic06-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "열매 바구니", "stage": "은빛", "file": "playground/growth/topic06-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "열매 바구니", "stage": "금빛", "file": "playground/growth/topic06-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "동물 시소", "stage": "새싹", "file": "playground/growth/topic07-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "동물 시소", "stage": "동빛", "file": "playground/growth/topic07-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "동물 시소", "stage": "은빛", "file": "playground/growth/topic07-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "동물 시소", "stage": "금빛", "file": "playground/growth/topic07-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "숫자 징검다리", "stage": "새싹", "file": "playground/growth/topic08-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "숫자 징검다리", "stage": "동빛", "file": "playground/growth/topic08-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "숫자 징검다리", "stage": "은빛", "file": "playground/growth/topic08-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "숫자 징검다리", "stage": "금빛", "file": "playground/growth/topic08-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "생각 관람차", "stage": "새싹", "file": "playground/growth/topic09-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "생각 관람차", "stage": "동빛", "file": "playground/growth/topic09-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "생각 관람차", "stage": "은빛", "file": "playground/growth/topic09-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "생각 관람차", "stage": "금빛", "file": "playground/growth/topic09-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "회전목마", "stage": "새싹", "file": "playground/growth/topic10-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "회전목마", "stage": "동빛", "file": "playground/growth/topic10-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "회전목마", "stage": "은빛", "file": "playground/growth/topic10-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "회전목마", "stage": "금빛", "file": "playground/growth/topic10-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "동물 친구 집", "stage": "새싹", "file": "playground/growth/topic11-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "동물 친구 집", "stage": "동빛", "file": "playground/growth/topic11-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "동물 친구 집", "stage": "은빛", "file": "playground/growth/topic11-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "동물 친구 집", "stage": "금빛", "file": "playground/growth/topic11-gold.png"}, {"group": 3, "area": "생각 놀이터", "title": "보물찾기", "stage": "새싹", "file": "playground/growth/topic12-sprout.png"}, {"group": 3, "area": "생각 놀이터", "title": "보물찾기", "stage": "동빛", "file": "playground/growth/topic12-bronze.png"}, {"group": 3, "area": "생각 놀이터", "title": "보물찾기", "stage": "은빛", "file": "playground/growth/topic12-silver.png"}, {"group": 3, "area": "생각 놀이터", "title": "보물찾기", "stage": "금빛", "file": "playground/growth/topic12-gold.png"}, {"group": 7, "area": "놀이 성취", "title": "안녕! 놀이터", "stage": null, "file": "playground/common/badge01.png", "condition": "첫 놀이 성공"}, {"group": 7, "area": "놀이 성취", "title": "호기심 친구", "stage": null, "file": "playground/common/badge02.png", "condition": "서로 다른 놀이 3종 성공"}, {"group": 7, "area": "놀이 성취", "title": "신나는 하루", "stage": null, "file": "playground/common/badge03.png", "condition": "서로 다른 놀이 6종 성공"}, {"group": 7, "area": "놀이 성취", "title": "놀이터 여행자", "stage": null, "file": "playground/common/badge04.png", "condition": "서로 다른 놀이 9종 성공"}, {"group": 7, "area": "놀이 성취", "title": "놀이터 탐험왕", "stage": null, "file": "playground/common/badge05.png", "condition": "전체 놀이에서 각각 1회 이상 성공"}, {"group": 7, "area": "놀이 성취", "title": "차곡차곡", "stage": null, "file": "playground/common/badge06.png", "condition": "활동 누적 10회 성공"}, {"group": 7, "area": "놀이 성취", "title": "무럭무럭", "stage": null, "file": "playground/common/badge07.png", "condition": "활동 누적 30회 성공"}, {"group": 7, "area": "놀이 성취", "title": "쑥쑥 자라요", "stage": null, "file": "playground/common/badge08.png", "condition": "활동 누적 50회 성공"}, {"group": 7, "area": "놀이 성취", "title": "반짝반짝", "stage": null, "file": "playground/common/badge09.png", "condition": "활동 누적 100회 성공"}, {"group": 7, "area": "놀이 성취", "title": "다시 해볼래", "stage": null, "file": "playground/common/badge10.png", "condition": "실패한 활동에 재도전하여 성공"}, {"group": 7, "area": "놀이 성취", "title": "또 만나서 반가워", "stage": null, "file": "playground/common/badge11.png", "condition": "서로 다른 3일에 활동 성공"}, {"group": 7, "area": "놀이 성취", "title": "놀이터 단골", "stage": null, "file": "playground/common/badge12.png", "condition": "서로 다른 7일에 활동 성공"}, {"group": 7, "area": "놀이 성취", "title": "첫 번째 별", "stage": null, "file": "playground/common/badge13.png", "condition": "첫 동빛 배지 획득"}, {"group": 7, "area": "놀이 성취", "title": "빛나는 별", "stage": null, "file": "playground/common/badge14.png", "condition": "첫 금빛 배지 획득"}, {"group": 7, "area": "놀이 성취", "title": "놀이터 마스터", "stage": null, "file": "playground/common/badge15.png", "condition": "전체 놀이의 금빛 배지 획득"}], caps=[[[12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 6], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 4, 12], [12, 12, 12, 12], [12, 12, 16, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12]], [[12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12]], [[12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12], [12, 12, 12, 12]]],keys={"1": "thinklab.rainbow.v1", "2": "thinklab.garden.v2", "3": "thinklab.mirror.gems.1", "4": "thinklab.spin.v1", "5": "thinklab.train.v1", "6": "thinklab.apples.v1", "7": "thinklab.seesaw.v1", "8": "thinklab.stream.v1", "9": "thinklab.wheel.v1", "10": "thinklab.carousel.v1", "11": "thinklab.houses.v1", "12": "thinklab.treasure.v1"};
const zone="play",main=zone==='main',play=zone==='play',game=zone==='game',ls=localStorage,day=()=>new Date(Date.now()+32400000).toISOString().slice(0,10),areas=['shape','math','logic'],labels=['도형 탐험대','수리 연구소','논리 탐정단','놀이 스티커','게임 배지','특별 칭호','탐구 성취','놀이 성취','게임 성취'],head=main?'나의 탐구 배지':play?'나의 놀이 여권':'나의 게임 기록';
const load=k=>{try{return JSON.parse(ls.getItem(k))||{}}catch{return {}}},sid=()=>game?(/^\d{4}$/.test(ls.arcadeBadgeStudent)?ls.arcadeBadgeStudent:''):window.Journal?.sid()||'',id=()=> 'think.badge.1:'+zone+':'+(game?'':Journal.year+':')+(sid()||'guest')
const sum=a=>a.reduce((v,x)=>v+x,0),unique=a=>new Set(a).size,levels=[1,5,15,30],now=()=>Date.now()
let selected=main?0:play?3:4,dialog,firstUser,active,toast,identity
const img=b=>'<reward-art data-file="'+b.file+'"></reward-art>'
const packs={"playground/growth/topic01-sprout.png": "play0", "playground/growth/topic01-bronze.png": "play0", "playground/growth/topic01-silver.png": "play0", "playground/growth/topic01-gold.png": "play0", "playground/growth/topic02-sprout.png": "play0", "playground/growth/topic02-bronze.png": "play0", "playground/growth/topic02-silver.png": "play0", "playground/growth/topic02-gold.png": "play0", "playground/growth/topic03-sprout.png": "play0", "playground/growth/topic03-bronze.png": "play0", "playground/growth/topic03-silver.png": "play0", "playground/growth/topic03-gold.png": "play0", "playground/growth/topic04-sprout.png": "play1", "playground/growth/topic04-bronze.png": "play1", "playground/growth/topic04-silver.png": "play1", "playground/growth/topic04-gold.png": "play1", "playground/growth/topic05-sprout.png": "play1", "playground/growth/topic05-bronze.png": "play1", "playground/growth/topic05-silver.png": "play1", "playground/growth/topic05-gold.png": "play1", "playground/growth/topic06-sprout.png": "play1", "playground/growth/topic06-bronze.png": "play1", "playground/growth/topic06-silver.png": "play1", "playground/growth/topic06-gold.png": "play1", "playground/growth/topic07-sprout.png": "play2", "playground/growth/topic07-bronze.png": "play2", "playground/growth/topic07-silver.png": "play2", "playground/growth/topic07-gold.png": "play2", "playground/growth/topic08-sprout.png": "play2", "playground/growth/topic08-bronze.png": "play2", "playground/growth/topic08-silver.png": "play2", "playground/growth/topic08-gold.png": "play2", "playground/growth/topic09-sprout.png": "play2", "playground/growth/topic09-bronze.png": "play2", "playground/growth/topic09-silver.png": "play2", "playground/growth/topic09-gold.png": "play2", "playground/growth/topic10-sprout.png": "play3", "playground/growth/topic10-bronze.png": "play3", "playground/growth/topic10-silver.png": "play3", "playground/growth/topic10-gold.png": "play3", "playground/growth/topic11-sprout.png": "play3", "playground/growth/topic11-bronze.png": "play3", "playground/growth/topic11-silver.png": "play3", "playground/growth/topic11-gold.png": "play3", "playground/growth/topic12-sprout.png": "play3", "playground/growth/topic12-bronze.png": "play3", "playground/growth/topic12-silver.png": "play3", "playground/growth/topic12-gold.png": "play3", "playground/common/badge01.png": "play4", "playground/common/badge02.png": "play4", "playground/common/badge03.png": "play4", "playground/common/badge04.png": "play4", "playground/common/badge05.png": "play4", "playground/common/badge06.png": "play4", "playground/common/badge07.png": "play4", "playground/common/badge08.png": "play4", "playground/common/badge09.png": "play4", "playground/common/badge10.png": "play4", "playground/common/badge11.png": "play4", "playground/common/badge12.png": "play4", "playground/common/badge13.png": "play5", "playground/common/badge14.png": "play5", "playground/common/badge15.png": "play5"},loads={}
window.rewardImages={}
if(window.customElements&&!customElements.get('reward-art'))customElements.define('reward-art',class extends HTMLElement{
 connectedCallback(){
 const file=this.dataset.file,key=packs[file];if(!key)return
 this.style.display='block';this.style.aspectRatio='1';this.style.margin='auto'
 const paint=()=>{let im=document.createElement('img');im.alt='';im.src=window.rewardImages[file];im.style.cssText='display:block;width:100%;height:auto;object-fit:contain';this.replaceChildren(im)}
 if(window.rewardImages[file])return paint()
 loads[key]??=new Promise((resolve,reject)=>{let script=document.createElement('script');script.src=root+key+'.js';script.onload=resolve;script.onerror=reject;document.head.append(script)})
 loads[key].then(paint).catch(()=>{delete loads[key];this.textContent='★'})
 }
})

function evaluate(store){
 const out=[],games=store.games||{},earned=store.earned||{},results=[],totals=[],dates=new Set(store.days||[])
 let prev=store.prev||{},raw=main?Object.values(Journal.read()):[],retry=0,hardRetry=0,hard=0,total=0,tried=0
 const add=(b,n,goal,msg,pass=n>=goal)=>{out.push({...b,n,goal,msg,pass,won:earned[b.file]})}
 const common=catalog.filter(x=>x.group>=6),growth=catalog.filter(x=>x.group<5)
 for(let i=0;i<growth.length;i+=4){
  const b=growth[i],g=b.group,t=i/4%12+1,slug=b.file.split('/').pop().split('-')[0]
  let d=0,goals=[],r=games[slug]||{},desc='',next='',amt=0
  if(main){
   const sizes=caps[g][t-1],rows=raw.filter(v=>v.a===areas[g]&&v.t===t&&Number.isInteger(v.p)&&v.p>=0&&v.p<sizes[v.l]),count=sizes.map((v,l)=>{
    const solved=new Set()
    for(let x of rows.filter(x=>x.l===l&&x.done)){solved.add(x.p);if(x.date)dates.add(x.date)}
    for(let p of solved){const rr=rows.filter(x=>x.l===l&&x.p===p),wrong=sum(rr.map(x=>x.wrong||0));if(wrong)retry++;if(wrong>=3)hardRetry++}
    if(l===sizes.length-1)hard+=solved.size
    return solved.size
   })
   d=sum(count);amt=sum(sizes)
   const finished=count.filter((x,j)=>x===sizes[j]).length
   next=count.map((x,j)=>({left:sizes[j]-x,j})).filter(v=>v.left>0).sort((a,b)=>a.left-b.left)[0]
   desc=d+' / '+amt+'문항 · '+finished+'단계 완료'
   goals=[1,2,3,4].map(k=>[finished,k,'서로 다른 단계 '+k+'개 완료'+(k===finished+1&&next?' · '+(next.j+1)+'단계 '+next.left+'문항 남음':'')])
   totals[g]??=[0,0];totals[g][0]+=d;totals[g][1]+=amt
  }else if(play){
   const q=load(Journal.scope(keys[t]));d=unique(q.done||q.stars||[]);desc=d+' / 50개 성공'
   goals=[1,15,35,50].map(k=>[d,k,'서로 다른 문제 '+k+'개 성공'])
  }else{
   d=r.n||0;desc=d+'회 완주'
   const [a,c,unit]=missions[slug]
   goals=levels.map((v,j)=>{
    let k=j===2?a:c,m=j===2?r.s||0:r.g||0
    return [d,v,v+'회 완주'+(j<2?'':' · '+unit[j-2]+' ('+Math.min(k,m)+'/'+k+')'),d>=v&&(j<2||m>=k)]
   })
  }
  if(d)tried++;total+=d
  for(let j=0;j<4;j++)add(growth[i+j],...goals[j])
  results.push({title:b.title,desc,g,badges:out.slice(-4),t,slug})
 }
 const tiers=[0,1,2,3].map(j=>results.filter(x=>x.badges[j].pass||x.badges[j].won).length)
 let values
 if(main){
  totals.forEach(([d,n],i)=>[10,30,70,100].forEach((v,j)=>add(catalog.filter(b=>b.group===5)[i*4+j],d,Math.ceil(n*v/100),labels[i]+' '+v+'% 해결')))
  values=[[total,1],[tried,3],[tried,10],[totals.filter(t=>t[0]).length,3],[tiers[0],36],...[10,50,100,300,500].map(k=>[total,k]),[retry,1],[retry,10],[retry,30],[hardRetry,1],[hard,10],...[3,7,15,30,50].map(k=>[dates.size,k]),[tiers[1],1],[tiers[2],1],[tiers[3],1],[unique(results.filter(x=>x.badges[3].pass||x.badges[3].won).map(x=>x.g)),3],[tiers[3],36]]
 }else if(play){
  total=Math.max(total,store.sessions||0)
  values=[...[1,3,6,9,12].map(k=>[tried,k]),...[10,30,50,100].map(k=>[total,k]),[+!!store.retry,1],[dates.size,3],[dates.size,7],[tiers[1],1],[tiers[3],1],[tiers[3],12]]
 }else{
  let count=k=>sum(Object.values(games).map(x=>x[k]||0))
  values=[[total,1],[tried,3],[tried,6],[tried,9],[tiers[1],9],...[10,30,100].map(k=>[total,k]),[dates.size,7],[dates.size,30],[count('change'),1],[count('retry'),1],[count('bestUp'),5],[count('hard'),1],[count('retry'),10],[count('friend'),1],[count('friend'),5],[count('friend'),20],[count('class'),1],[count('class'),10],[tiers[2],1],[tiers[3],1],[tiers[3],3],[tiers[2],9],[tiers[3],9]]
 }
 common.forEach((b,i)=>add(b,...values[i],b.condition))
 return {out,results,total,days:dates.size}
}
function refresh(change,announce=false){
 const k=id(),v=load(k);v.earned||={};v.days||=[]
 if(change&&change(v)===false)return
 let data=evaluate(v),fresh=[]
 for(let b of data.out)if(b.pass&&!b.won){v.earned[b.file]=b.won=day();fresh.push(b)}
 if(!main||sid())try{if(change||fresh.length)ls.setItem(k,JSON.stringify(v))}catch{notify('이 기기의 저장 공간을 확인해 주세요.');return data}
 data.count=data.out.filter(x=>x.won).length
 if(announce&&fresh.length)notify(img(fresh[0])+'<span>'+fresh[0].title+' '+(fresh[0].stage||'')+' 획득!'+(fresh.length>1?' 외 '+(fresh.length-1)+'개':'')+'</span>')
 return data
}
function notify(text){
 toast?.remove();toast=document.createElement('button');toast.className='rw-toast';toast.innerHTML=text;toast.setAttribute('role','status');let el=toast
 el.onclick=()=>el.remove();(document.querySelector('dialog[open]')||document.body).append(el);setTimeout(()=>el.remove(),3000)
}
const missions={streams:[15,20,['최장 연속 15칸','최장 연속 20칸']],cipher:[3,5,['해독 성공 3회','5번 이내 해독 5회']],burger:[5,30,['주문 5개','주문 30개']],shape:[10,10,['퍼즐 10개','4단계 이상 10개']],match:[5,3,['짝을 찾은 판 5회','실수 없는 완주 3회']],garden:[30,100,['정답 30개','정답 100개']],trio:[15,50,['정답 15개','정답 50개']],escape:[10,10,['탈출 10회','4단계 이상 10회']],climb:[5,20,['세 칸 오르기 5회','세 칸 오르기 20회']]}
const seen=new WeakSet()
function finish(slug,token,mode,level,score,amount,advanced=amount,success=amount>0,max=5){
 try{
 if(!missions[slug]||identity!==sid())return
 if(token&&typeof token==='object'){if(seen.has(token))return;seen.add(token);token=crypto.randomUUID()}
 token=slug+':'+token
 refresh(v=>{
  v.seen||=[];if(v.seen.includes(token))return false
  v.seen.push(token);if(v.seen.length>3000)v.seen.shift();v.games||={};let r=v.games[slug]||={n:0,s:0,g:0}
  r.n++;if(!v.days.includes(day()))v.days.push(day())
  let m=mode==='class'?'class':mode==='solo'?'solo':'friend'
  r[m]=(r[m]||0)+1
  const op=slug==='streams'?Math.max:(a,b)=>a+b
  r.s=op(r.s,+amount||0);r.g=op(r.g,+advanced||0)
  if(level&&r.level&&+level!==r.level)r.change=1
  if(level)r.level=+level
  if(+level===max&&success)r.hard=1
  if(r.failed&&success)r.retry=(r.retry||0)+1
  r.failed=!success
  r.best||={};let key=m+'-'+level
  if(Number.isFinite(score)){if(score>r.best[key])r.bestUp=(r.bestUp||0)+1;r.best[key]=Math.max(r.best[key]??score,score)}
 },true)
 }catch(e){console.warn(e)}
}
function playWin(index,n){queueMicrotask(()=>{if(identity===sid())refresh(null,true)})
 if(identity!==sid())return
 refresh(v=>{
 const k=index+':'+n
 v.sessions=Math.max(v.sessions||0,evaluate(v).total)+1
 if(v.failed?.[k]){v.retry=true;delete v.failed[k]}
 if(!v.days.includes(day()))v.days.push(day())
 },true)
}
function fail(index,n){if(identity===sid())refresh(v=>{(v.failed||={})[index+':'+n]=true})}
function open(group){
 if(main&&!sid())return Book.login()
 if(!dialog){
 const host=document.createElement('div');document.body.append(host)
 const shadow=host.attachShadow({mode:'open'})
 shadow.innerHTML=`<style>
 *{box-sizing:border-box}
 dialog{--tone:${play?'#306955':main?'#326952':'#674989'};width:min(940px,96vw);height:min(740px,94dvh);margin:auto;padding:0;border:1px solid #d4c8ac;border-radius:24px;background:radial-gradient(ellipse at 0 0,#edf3dc,transparent 50%),#fffaf0;color:#383124;box-shadow:0 16px 80px #2d251755;font:600 clamp(13px,1.4vw,16px)/1.45 ParkTitle,system-ui,sans-serif;word-break:keep-all}
 dialog[open]{display:flex;flex-direction:column}
 dialog::backdrop{background:#122b30a3}
 header,nav,footer,.line{display:flex;align-items:center;gap:8px}
 header,nav,footer{padding:10px 20px}header{padding-top:14px}strong{font-size:1.3em;color:var(--tone)}.fill{flex:1}button,input{font:inherit;color:inherit;border:1px solid #dcd3bc;background:#ffffffe0;min-height:41px;padding:6px 13px;border-radius:14px;cursor:pointer}
 nav{overflow:auto;flex:none;padding-top:2px}nav button{white-space:nowrap}button:hover,button:focus-visible{box-shadow:0 0 0 2px var(--tone) inset}button.on{background:var(--tone);color:white}
 section{overflow:auto;padding:4px 20px;flex:1}article{display:grid;grid-template-columns:1.5fr repeat(4,1fr);align-items:center;background:#ffffffb5;border-radius:18px;border:1px solid #eee3ca;margin-bottom:7px;padding:5px 9px;gap:5px}
 article button,.grid button{border:none;background:transparent;padding:3px 1px;line-height:1.3;font-size:.87em}
 reward-art{display:block;width:min(100%,clamp(48px,calc((94dvh - 350px)/4),90px));margin:auto}
 .locked reward-art{filter:grayscale(1);opacity:.48}
 small{display:block;color:#6c6150;font-size:.85em;margin-top:4px}
 .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.grid button{background:#ffffffb0;border:1px solid #efe1c6;padding:7px 1px}
 footer{background:#f5eddc;border-top:1px solid #e8dcc5;min-height:63px;font-size:.92em}
 .line{padding:0 20px 9px;font-size:.91em;color:#635b47}
 progress{accent-color:var(--tone);width:25%;height:13px}form{padding:25px}input{width:125px}
 @media(max-width:650px){.grid{grid-template-columns:repeat(3,1fr)}header,nav,footer,.line,section{padding-left:8px;padding-right:8px}header{flex-wrap:wrap}article{gap:1px;font-size:12px;padding:4px}button{padding:5px 8px}strong{font-size:1.1em}.line{flex-wrap:wrap}progress{display:none}}
 dialog[open]{overflow:hidden}
 header,footer,.line{flex:none}
 section{min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;touch-action:pan-y pinch-zoom;scrollbar-gutter:stable;scrollbar-color:#7a9d86 #f3efdf}
 section:focus-visible{outline:2px solid var(--tone);outline-offset:-3px}
 article{grid-template-columns: minmax(217px,1.9fr) repeat(4,minmax(0,1fr))}
 .rule{margin-left:auto;color:#365845;font-size:.93em;line-height:1.48;text-align:right}
 .rule b{display:block;color:#234d3b;font-size:1.09em;word-spacing:1px}
 nav{padding-bottom:9px;border-bottom:1px solid #e0d8bf;margin-bottom:5px}
 @media(max-width:660px){nav .rule{text-align:left;flex:1 0 100%}nav .rule b{font-size:13px;word-spacing:0}}
 footer{min-height:49px}
 @media(max-width:660px){nav{flex-wrap:wrap}.rule{margin:0;font-size:12px}article{grid-template-columns:repeat(4,minmax(0,1fr));padding:8px}article>div{grid-column:1/-1;position:relative;padding-right:90px}article>div button{position:absolute;right:0;top:2px}article button{font-size:13px}}
 </style><dialog aria-label="${head}"></dialog>`
 dialog=shadow.querySelector('dialog')
 }
 selected=group??(main?0:play?3:4);paint()
 if(!dialog.open)dialog.showModal()
}
function paint(){
 let data=refresh(),{out,results,count}=data,tabs=main?[0,1,2,5,6]:play?[3,7]:[4,8],items=out.filter(x=>x.group===selected),groups=results.filter(x=>x.g===selected)
 const solved=results.reduce((n,row)=>n+row.badges[0].n,0)
 function stamp(row){
 const entry=load(Journal.scope(keys[row.t])),done=new Set(entry.done||entry.stars||[])
 const levels=Array.from({length:5},(_,l)=>Array.from({length:10},(_,k)=>done.has(l*10+k)).filter(Boolean).length)
 return '<small style="color:#315e4c">'+levels.map((v,i)=>(i+1)+'단계 '+(v===10?'✓':v)).join(' · ')+'</small><button style="font-size:14px;padding:5px 12px;background:#e0efda;border-radius:12px;min-height:40px" data-ride="'+row.t+'">'+(done.size?'이어서 놀기':'시작하기')+'</button>'
 }
 const icon=b=>'<button class="'+(b.won?'':'locked')+'" data-i="'+out.indexOf(b)+'" aria-label="'+b.title+' '+(b.stage||'')+' '+(b.won?'획득':'미획득')+'">'+img(b)+(b.group<5?b.stage:b.title)+'</button>'
 const goal=items.filter(b=>!b.won).sort((a,b)=>Math.min(1,b.n/b.goal)-Math.min(1,a.n/a.goal))[0]
 dialog.innerHTML=`<header><strong>${head}</strong><span class="fill"></span>${game?'<button id="switch">'+(sid()?sid()+'번 · 전환':'학생번호 설정')+'</button>':(sid()?sid()+'번':'이 기기')}<button id="close">닫기</button></header>
 <div class="line">스티커 ${count} / ${out.length}<progress value="${count}" max="${out.length}"></progress> ${main?'해결':play?'성공':'완주'} ${solved} / 600문항 · 활동 ${data.days}일 · 이 기기에 저장</div>
 <nav>${tabs.map(g=>'<button data-g="'+g+'" class="'+(selected===g?'on':'')+'">'+labels[g]+' '+out.filter(x=>x.group===g&&x.won).length+'</button>').join('')}<span class="rule">${groups.length?'놀이마다 1~5단계에서 맞힌 문제를 합쳐요. 같은 문제는 한 번만 세요.<b>'+groups[0].badges.map(b=>b.stage+' '+b.goal+'문항').join('　·　')+'</b>':'스티커를 누르면 받는 방법이 보여요.'}</span></nav>
 <section tabindex="0" aria-label="${labels[selected]}">${groups.length?groups.map(row=>'<article><div>'+row.title+'<small>'+row.desc+'</small>'+stamp(row)+'</div>'+row.badges.map(icon).join('')+'</article>').join(''):'<div class="grid">'+items.map(icon).join('')+'</div>'}</section>
 <footer><span role="status" class="fill"></span></footer>`
 dialog.querySelector('section').scrollTop=0
 const info=dialog.querySelector('footer span')
 function detail(b,next=''){
 if(b&&b.group===3){info.textContent=b.title+' · '+b.stage+' 스티커　'+(b.won?b.won+'에 받았어요.':Math.max(0,b.goal-b.n)+'문제 더 맞히면 받아요.');return}
 info.textContent=b?next+b.title+' '+(b.stage||'')+' · '+b.msg+(b.won?' · '+b.won+' 획득':' · '+Math.min(b.n,b.goal)+'/'+b.goal):'모든 스티커를 모았어요!'}
 if(groups.length)info.textContent='스티커를 누르면 모은 날짜나 남은 문제 수를 볼 수 있어요.'
 else detail(goal,'다음 목표 · ')
 dialog.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.ride){let target=document.querySelector('.ride[data-ride="'+b.dataset.ride+'"]');dialog.close();if(target)target.click();else location.assign('activity'+b.dataset.ride+'.html');return}
 if(b.id==='close')return dialog.close()
 if(b.id==='switch'){
 dialog.innerHTML='<form><strong>기록할 학생 선택</strong><p>네 자리 번호별로 이 기기에 저장해요. 번호 없이 한 게임은 기기 공용 기록에 남아요.</p><input aria-label="학생번호" required pattern="[0-9]{4}" maxlength="4" inputmode="numeric" placeholder="예시 4205"> <button class="on">선택</button> <button type="button" id="out">공용으로</button> <button type="button" id="cancel">취소</button></form>'
 const f=dialog.querySelector('form');f.querySelector('input').focus()
 const sw=s=>{ls.arcadeBadgeStudent=s;identity=s;paint();update()}
 dialog.onclick=null;f.onsubmit=e=>{e.preventDefault();sw(f.querySelector('input').value)};f.querySelector('#out').onclick=()=>sw('');f.querySelector('#cancel').onclick=paint;return
 }
 if('i'in b.dataset)return detail(out[+b.dataset.i])
 if('g'in b.dataset&&selected!==+b.dataset.g){selected=+b.dataset.g;paint()}
 }
}
function update(){let b=document.querySelector('#rw-open');if(b)b.textContent=head+(game&&sid()?' · '+sid():'')}
function init(){
 identity=sid()
 let style=document.createElement('style')
 style.textContent='.rw-toast{position:fixed!important;top:12px!important;left:50%!important;transform:translateX(-50%);z-index:2147483647;display:flex!important;align-items:center;gap:10px;white-space:nowrap;background:#fffbed!important;border:2px solid #dbb96e!important;border-radius:24px!important;padding:6px 17px!important;font:700 16px system-ui!important;color:#385742!important;box-shadow:0 6px 20px #342d2626;cursor:pointer}.rw-toast reward-art{width:56px;height:56px}#rw-open{background:#fff9eb;color:#4a593a;border:1px solid #cfc4a6;border-radius:13px;white-space:nowrap;min-height:40px;padding:5px 11px;font-weight:bold;cursor:pointer}'
 document.head.append(style)
 let b=document.querySelector('#rw-open');if(b){update();b.onclick=()=>open()}
 if(main&&(!sid()||new URLSearchParams(location.search).get('preview')==='1'))return
 if(!game)refresh()
}
window.Rewards={open,refresh,playWin,fail,finish}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()
addEventListener('pageshow',e=>{if(e.persisted){dialog?.close();identity=sid();update()}})
addEventListener('storage',e=>{if(['arcadeBadgeStudent','thinking_series_student_num_v1'].includes(e.key)){dialog?.close();update()}})
})()
