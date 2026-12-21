window.ArcadeLink=(()=>{
'use strict'
const badges=[["숫자물결","새싹","arcade/growth/streams-sprout.png",1,"1회 완주"],["숫자물결","동빛","arcade/growth/streams-bronze.png",5,"5회 완주"],["숫자물결","은빛","arcade/growth/streams-silver.png",15,"15회 완주 · 최장 연속 15칸"],["숫자물결","금빛","arcade/growth/streams-gold.png",30,"30회 완주 · 최장 연속 20칸"],["비밀 암호 연구소","새싹","arcade/growth/cipher-sprout.png",1,"1회 완주"],["비밀 암호 연구소","동빛","arcade/growth/cipher-bronze.png",5,"5회 완주"],["비밀 암호 연구소","은빛","arcade/growth/cipher-silver.png",15,"15회 완주 · 해독 성공 3회"],["비밀 암호 연구소","금빛","arcade/growth/cipher-gold.png",30,"30회 완주 · 5번 이내 해독 5회"],["차곡차곡 버거","새싹","arcade/growth/burger-sprout.png",1,"1회 완주"],["차곡차곡 버거","동빛","arcade/growth/burger-bronze.png",5,"5회 완주"],["차곡차곡 버거","은빛","arcade/growth/burger-silver.png",15,"15회 완주 · 주문 5개"],["차곡차곡 버거","금빛","arcade/growth/burger-gold.png",30,"30회 완주 · 주문 30개"],["모양 퍼즐 공방","새싹","arcade/growth/shape-sprout.png",1,"1회 완주"],["모양 퍼즐 공방","동빛","arcade/growth/shape-bronze.png",5,"5회 완주"],["모양 퍼즐 공방","은빛","arcade/growth/shape-silver.png",15,"15회 완주 · 퍼즐 10개"],["모양 퍼즐 공방","금빛","arcade/growth/shape-gold.png",30,"30회 완주 · 4단계 이상 10개"],["그림 짝꿍","새싹","arcade/growth/match-sprout.png",1,"1회 완주"],["그림 짝꿍","동빛","arcade/growth/match-bronze.png",5,"5회 완주"],["그림 짝꿍","은빛","arcade/growth/match-silver.png",15,"15회 완주 · 짝을 찾은 판 5회"],["그림 짝꿍","금빛","arcade/growth/match-gold.png",30,"30회 완주 · 실수 없는 완주 3회"],["말 잇는 정원","새싹","arcade/growth/garden-sprout.png",1,"1회 완주"],["말 잇는 정원","동빛","arcade/growth/garden-bronze.png",5,"5회 완주"],["말 잇는 정원","은빛","arcade/growth/garden-silver.png",15,"15회 완주 · 정답 30개"],["말 잇는 정원","금빛","arcade/growth/garden-gold.png",30,"30회 완주 · 정답 100개"],["규칙 삼총사","새싹","arcade/growth/trio-sprout.png",1,"1회 완주"],["규칙 삼총사","동빛","arcade/growth/trio-bronze.png",5,"5회 완주"],["규칙 삼총사","은빛","arcade/growth/trio-silver.png",15,"15회 완주 · 정답 15개"],["규칙 삼총사","금빛","arcade/growth/trio-gold.png",30,"30회 완주 · 정답 50개"],["탈출 대작전","새싹","arcade/growth/escape-sprout.png",1,"1회 완주"],["탈출 대작전","동빛","arcade/growth/escape-bronze.png",5,"5회 완주"],["탈출 대작전","은빛","arcade/growth/escape-silver.png",15,"15회 완주 · 탈출 10회"],["탈출 대작전","금빛","arcade/growth/escape-gold.png",30,"30회 완주 · 4단계 이상 10회"],["구름산 원정대","새싹","arcade/growth/climb-sprout.png",1,"1회 완주"],["구름산 원정대","동빛","arcade/growth/climb-bronze.png",5,"5회 완주"],["구름산 원정대","은빛","arcade/growth/climb-silver.png",15,"15회 완주 · 세 칸 오르기 5회"],["구름산 원정대","금빛","arcade/growth/climb-gold.png",30,"30회 완주 · 세 칸 오르기 20회"],["첫걸음","","arcade/common/badge01.png",1,"첫 게임 완주"],["호기심 탐험가","","arcade/common/badge02.png",3,"서로 다른 게임 3종 완주"],["생각 여행자","","arcade/common/badge03.png",6,"서로 다른 게임 6종 완주"],["오락실 탐험대","","arcade/common/badge04.png",9,"9개 게임 모두 완주"],["만능 탐험가","","arcade/common/badge05.png",9,"9개 게임의 동빛 배지 모두 획득"],["자라나는 생각","","arcade/common/badge06.png",10,"전체 게임 누적 10회 완주"],["생각나무","","arcade/common/badge07.png",30,"전체 게임 누적 30회 완주"],["생각의 숲","","arcade/common/badge08.png",100,"전체 게임 누적 100회 완주"],["꾸준한 발걸음","","arcade/common/badge09.png",7,"서로 다른 7일에 게임 완주"],["성실한 탐험가","","arcade/common/badge10.png",30,"서로 다른 30일에 게임 완주"],["용감한 도전자","","arcade/common/badge11.png",1,"처음으로 새로운 난이도에 도전"],["다시 한번","","arcade/common/badge12.png",1,"실패한 게임에 재도전하여 성공"],["어제보다 한 걸음","","arcade/common/badge13.png",5,"개인 최고 기록 5회 경신"],["한계 돌파","","arcade/common/badge14.png",1,"최고 난이도 게임 첫 성공"],["포기하지 않는 힘","","arcade/common/badge15.png",10,"실패 후 재도전 성공 누적 10회"],["첫 번째 짝꿍","","arcade/common/badge16.png",1,"친구랑 모드 첫 완주"],["함께하는 즐거움","","arcade/common/badge17.png",5,"친구랑 모드 5회 완주"],["멋진 게임 친구","","arcade/common/badge18.png",20,"친구랑 모드 20회 완주"],["우리 모두 함께","","arcade/common/badge19.png",1,"다 함께 모드 첫 완주"],["우리 반 탐험대","","arcade/common/badge20.png",10,"다 함께 모드 10회 완주"],["반짝이는 재능","","arcade/common/badge21.png",1,"첫 은빛 배지 획득"],["빛나는 성취","","arcade/common/badge22.png",1,"첫 금빛 배지 획득"],["생각의 달인","","arcade/common/badge23.png",3,"서로 다른 게임의 금빛 배지 3개 획득"],["생각의 대가","","arcade/common/badge24.png",9,"9개 게임의 은빛 배지 모두 획득"],["전설의 탐험가","","arcade/common/badge25.png",9,"9개 게임의 금빛 배지 모두 획득"]]
const origin='https://think-boardroom-7578.zestytiger512.chatgpt.site/'
const id=()=>localStorage.getItem('thinking_series_student_num_v1')||''
const valid=s=>/^\d{4}$/.test(s)
const prefix='thinklab.arcade.1.',pending=prefix+'pending'
const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>v.toString(16).padStart(2,'0')).join('')
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
const year=()=>{const d=new Date(Date.now()+32400000);return d.getUTCFullYear()-(d.getUTCMonth()<2?1:0)}
const key=s=>prefix+year()+'.'+s
const load=s=>valid(s)?read(key(s)):null
const total=v=>v?.rows.reduce((n,r)=>n+r[0],0)||0
const count=v=>v?.won.filter(Boolean).length||0
const note=text=>{const tell=()=>{if(typeof window.showToast==='function')window.showToast(text);else alert(text)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tell);else tell()}
function launch(){
 const sid=id()
 if(!valid(sid))return Book.login('arcade')
 try{
  const ticket=hex(16),secret=hex(32)
  localStorage.setItem(pending,JSON.stringify({sid,ticket,secret,at:Date.now(),year:year()}))
  location.assign(origin+'#tl1='+sid+'.'+ticket+'.'+secret)
 }catch{note('학생번호를 연결할 수 없어요. 브라우저의 저장 공간을 확인해 주세요.')}
}
const num=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e9
async function receive(){
 if(!location.hash.startsWith('#ta1='))return
 const raw=location.hash.slice(5)
 history.replaceState(null,'',location.pathname+location.search)
 try{
  if(raw.length>10000)throw Error()
  const [ticket,vec,body,...extra]=raw.split('.'),p=read(pending)
  const matches=()=>p&&p.ticket===ticket&&valid(p.sid)&&p.sid===id()&&p.year===year()&&read(pending)?.ticket===ticket&&Date.now()-p.at<43200000
  if(extra.length||!matches())throw Error()
  const k=await crypto.subtle.importKey('raw',Uint8Array.from(p.secret.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt'])
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(vec)},k,decode(body))
  const [rows,days,won,progress]=JSON.parse(new TextDecoder().decode(plain))
  if(!matches()||!Array.isArray(rows)||rows.length!==9||!rows.every(r=>Array.isArray(r)&&r.length===6&&r.every(num))||!num(days)||!Array.isArray(won)||won.length!==61||!won.every(d=>typeof d==='string'&&(!d||/^\d{4}-\d\d-\d\d$/.test(d)))||!Array.isArray(progress)||progress.length!==61||!progress.every(num))throw Error()
  const old=load(p.sid)
  const v={rows,days,won,progress,at:Date.now()}
  // A cumulative snapshot must never be added twice or erase previously seen achievements.
  if(old){
   rows.forEach((r,i)=>r.forEach((n,j)=>r[j]=Math.max(n,old.rows[i][j])))
   won.forEach((w,i)=>won[i]=old.won[i]||w)
   progress.forEach((n,i)=>progress[i]=Math.max(n,old.progress[i]))
   v.days=Math.max(days,old.days)
  }
  localStorage.setItem(key(p.sid),JSON.stringify(v))
  localStorage.removeItem(pending)
  note('생각 오락실 기록 반영 · 완주 '+total(v)+'회 · 배지 '+count(v)+'개')
 }catch{note('기록을 반영하지 못했어요. 같은 학생번호로 오락실에 다시 들어갔다가 홈 버튼을 눌러 주세요.')}
}
function summary(s){
 const v=load(s)
 if(!v)return '이 기기에 연결된 오락실 기록이 없어요.'
 return '완주 '+total(v)+'회 · 활동 '+v.days+'일 · 배지 '+count(v)+' / 61개'
}
function teacher(s){
 const box=document.getElementById('arcade-report')
 if(!box)return
 const v=load(s)
 box.textContent='생각 오락실  ·  '+summary(s)+(v?'  ('+new Date(v.at).toLocaleDateString('ko-KR')+' 이 기기 기준)':'')
}
function preview(){
 const v=load(id())
 const recent=badges.map((b,i)=>({file:b[2],date:v?.won[i]})).filter(x=>x.date).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3)
 return recent.map(x=>'<img alt="" src="awards/'+x.file+'">').join('')
}
function draw(el){
 const s=id(),v=load(s)
 const tile=i=>{
  const [title,stage,file]=badges[i],date=v?.won[i]
  return '<button type="button" class="gameBadge '+(date?'':'unwon')+'" aria-label="'+title+' '+stage+(date?' 획득':' 미획득')+'" data-award="'+i+'"><img loading="lazy" alt="" src="awards/'+file+'">'+(i<36?'':'<span>'+title+'</span>')+'</button>'
 }
 const rows=Array.from({length:9},(_,i)=>'<div class="gameLine"><div>'+badges[4*i][0]+'</div>'+[0,1,2,3].map(j=>tile(4*i+j)).join('')+'</div>').join('')
 const tasks=(name,start,end)=>'<section class="tasks"><h3>'+name+'</h3><div>'+Array.from({length:end-start},(_,i)=>tile(start+i)).join('')+'</div></section>'
 el.innerHTML='<div class="gameScroll" tabindex="0" aria-label="생각 오락실 배지"><section class="gameLevels"><div class="gameLine levelNames"><div>게임별 성장 배지</div><span>새싹</span><span>동빛</span><span>은빛</span><span>금빛</span></div>'+rows+'</section>'+tasks('탐구 성취',36,56)+tasks('특별 칭호',56,61)+'</div><dialog class="gameInfo"><div></div><form method="dialog"><button>닫기</button></form></dialog>'
 const modal=el.querySelector('.gameInfo')
 el.querySelector('.gameScroll').onclick=e=>{
  const b=e.target.closest('[data-award]');if(!b)return
  const i=+b.dataset.award,[title,stage,file,goal,msg]=badges[i],date=v?.won[i]
  const [n,a,f,c]=v?.rows[i>>2]||[0,0,0,0]
  modal.querySelector('div').innerHTML='<img alt="" src="awards/'+file+'" style="'+(date?'':'filter:grayscale(1);opacity:.33')+'"><h3>'+title+' '+stage+'</h3><p>'+msg+'</p><p>'+(date?date+' 획득':Math.min(goal,v?.progress[i]||0)+' / '+goal+(i<36&&i%4>=2?' · 미션 기록 '+(v?.rows[i>>2][i%4+2]||0):''))+'</p>'+(i<36?'<small>완주 '+n+'회 · 혼자 '+a+' · 친구랑 '+f+' · 다 함께 '+c+'</small>':'')+(v?'':'<p>오락실에서 생각을 키워요 홈으로 돌아오면 기록이 연결돼요.</p>')
  modal.showModal()
 }
}

receive()
return {launch,summary,teacher,draw,preview,count:()=>count(load(id()))}
})()
