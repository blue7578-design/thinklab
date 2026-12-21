window.Book=(()=>{
 const J=Journal,ls=localStorage,$=s=>document.querySelector(s),areas=['shape','math','logic'];
 const names=['도형 탐험대','수리 연구소','논리 탐정단'],books=['탐험 수첩','연구 보고서','탐정 노트'],awards=['성장 배지','성장 배지','성장 배지'];
 const ranks=areas.map(()=>["새싹","동빛","은빛","금빛"]);
 const top=['도형 탐험왕','수리 박사','명탐정'];
 const info=(a,t)=>HUB_CATALOG[a]?.topics[t-1], title=(a,t)=>info(a,t).title.replace(/^\d+\.\s*/,'');
 const counts=(a,t)=>a==='shape'?ShapeCatalog.counts[info(a,t).id]:info(a,t).levels.map(()=>12);
 const valid=r=>areas.includes(r?.a)&&Number.isInteger(r.t)&&info(r.a,r.t)&&Number.isInteger(r.l)&&Number.isInteger(r.p)&&r.p>=0&&r.p<counts(r.a,r.t)[r.l]&&/^\d{4}-\d\d-\d\d$/.test(r.date)&&['task','free'].includes(r.mode);
 const code=r=>[r.a,r.t,r.l,r.p].join('/'),sum=arr=>arr.reduce((a,b)=>a+b,0);
 const sorted=rows=>rows.filter(valid).sort((a,b)=>b.at-a.at);
 const list=(s=J.sid())=>sorted(Object.values(J.read(s)));
 const dlg=document.createElement('dialog');dlg.id='logBook';document.body.append(dlg);
 let tab=0,which=0,page=0,focus=0,filter='',cloud={},dateFilter='';
 function stats(rows){
  const done=new Set(rows.filter(r=>r.done).map(code));
  return areas.map((a,i)=>{
   const topics=HUB_CATALOG[a].topics.map((_,idx)=>{
    const t=idx+1, stages=counts(a,t).map((n,l)=>{
     const left=Array.from({length:n},(_,p)=>({a,t,l,p})).filter(r=>!done.has(code(r)));
     return {n,l,left};
    });
    const n=sum(stages.map(x=>x.n)),d=n-sum(stages.map(x=>x.left.length)),level=stages.filter(x=>!x.left.length).length;
    const prior=a==='math'?[0,1,2].filter(l=>new Set(rows.filter(r=>r.a===a&&r.t===t&&r.done&&r.previousMathLevel===l).map(r=>r.previousMathItem)).size===15).length:0;
    const previous=['','기초 연구원','전문 연구원','수석 연구원'][prior];
    return {t,n,d,stages,level,previous,rank:level?ranks[i][level-1]:d?'도전 중':'미획득'};
   });
   const n=sum(topics.map(x=>x.n)),d=sum(topics.map(x=>x.d)),earned=sum(topics.map(x=>x.level));
   const last=rows.find(r=>r.a===a);
   const next=rows.find(r=>r.a===a&&!done.has(code(r)))||topics[last?.t-1]?.stages[last?.l]?.left.find(x=>x.p>last.p)||topics[last?.t-1]?.stages.find(x=>x.left.length)?.left[0]||topics.flatMap(x=>x.stages).find(x=>x.left.length)?.left[0];
   return {topics,n,d,earned,next,pct:d===n?100:Math.min(99.9,Math.round(d*1000/n)/10)};
  });
 }
 // 이전 수업 기록 중 학년도와 학생번호가 명확한 것만 가져온다.
 function migrate(){
  const s=J.sid();if(!s||ls['converted'+J.prefix+s])return;
  const data=J.read(s);
  for(const r of loadAllSeriesLogs()){
   if(String(r.studentId)!==s||!/^\d{4}-\d\d-\d\d$/.test(r.date)||r.date<J.year+'-03-01'||r.date>=(J.year+1)+'-03-01')continue;
   const a=r.series,t=HUB_CATALOG[a]?.topics.findIndex(x=>x.id===String(r.topicId)||a+'_'+parseInt(x.file.slice(5))===r.topicId)+1;
   const row={a,t,date:r.date,l:+r.levelIdx,p:+r.problemIdx,mode:'task',at:Date.parse(r.date+'T00:00:00+09:00'),sec:+r.elapsedSec||0,hints:+r.hints||0,tries:+r.attempts||0,resets:+r.resets||0,done:r.status==='done',dirty:true};
   MathProgress48.row(row);if(valid(row)&&!Object.values(data).some(x=>code(x)===code(row)&&x.date===r.date&&x.mode==='task'))data['old|'+r.date+'|'+code(row)]=row;
  }
  ls[J.prefix+s]=JSON.stringify(data);ls['converted'+J.prefix+s]='1';
 }
 function restore(){
  if(!J.sid())return;
  const state=stats(list()),keys=['shape_explorer_progress_v1','math_lab_platform_v5_225_grade3','logic_detective_progress_v1'];
  areas.forEach((a,i)=>{
   const k=J.scope(keys[i]),obj=JSON.parse(ls[k]||'{}');
   for(const {t,stages} of state[i].topics){
    const id=info(a,t).id;
    if(i===0)obj[id]=[];
    if(i===1){(obj.completedByTopic??={})[t]=stages.map(s=>s.n-s.left.length);(obj['t'+t]??={}).solvedMap={}}
    if(i===2)obj[t]=stages.map(()=>[]);
    for(const {n,l,left} of stages)for(let p=0;p<n;p++)if(!left.some(r=>r.p===p)){
     if(i===0)obj[id].push(l+'-'+p);
     else if(i===1)obj['t'+t].solvedMap[(l+1)+'-'+p]=true;
     else obj[t][l].push(p+1);
    }
   }
   ls[k]=JSON.stringify(obj);
  });
 }
 function badge(){
  const b=$('#hub-student-badge');b.textContent=J.sid()+'번 · 전환';b.classList.toggle('hidden',!J.sid());
  $('#openBook').textContent='나의 탐구 기록';
 }
 async function prepare(){
  const s=J.sid();if(!s)return;
  migrate();restore();badge();
  if(ls[J.token(s)]){
   await J.sync(s);
   if(s===J.sid()){restore();if(dlg.open&&$('#bookBody'))draw()}
  }
 }
 function show(html){dlg.innerHTML='<button class="bkClose" aria-label="닫기" onclick="this.closest(\'dialog\').close()">×</button>'+html;if(!dlg.open)dlg.showModal()}
 function login(a){
  show(`<form id="bkLogin"><h2>탐구 대원 확인</h2><p>학년 · 반 · 번호를 네 자리로 입력하세요.</p>
  <input aria-label="학생번호" inputmode="numeric" autocomplete="off" maxlength="4" pattern="[0-9]{4}" required placeholder="예시 4205">
  <button class="bkPrimary">기록하며 시작하기</button>
  ${a?'<button type="button" id="bkGuest">기록 없이 둘러보기</button>':''}
  ${J.sid()?'<button type="button" id="bkOut">현재 학생 종료</button>':''}
  <details><summary>다른 기기의 기록 연결</summary><input type="url" placeholder="수업 QR로 입장했다면 주소 생략 가능" aria-label="기록용 웹 앱 주소"><input type="password" placeholder="선생님이 준 개인 연결 키" autocomplete="off"></details></form>`);
  const form=$('#bkLogin');form[0].focus();
  form.onsubmit=async e=>{
   e.preventDefault();const [num,url,secret]=form.querySelectorAll('input');
   if(secret.value&&!url.value&&isServer(getHubGasUrl()))url.value=getHubGasUrl();
   if(secret.value||url.value){
    if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url.value)||!secret.value.trim())return alert('기록용 웹 앱 주소와 개인 연결 키를 확인하세요.');
    if(ls.bookServer&&ls.bookServer!==url.value&&!confirm('연결 서버를 바꿀까요? 이전 서버의 개인 연결 키는 해제됩니다.'))return;
    const previous=ls.bookServer;form.querySelector('button').disabled=true;
    try{await requestServer(url.value,{sid:num.value,year:J.year,secret:secret.value.trim(),rows:[],pull:false});ls.bookServer=url.value;if(previous&&previous!==url.value)for(const k of Object.keys(ls))if(k.startsWith('bookToken'))ls.removeItem(k);
    ls[J.token(num.value)]=secret.value.trim()}
    catch(err){ls.bookServer=previous||'';form.querySelector('button').disabled=false;return alert('연결에 실패했습니다. 학생번호와 연결 키를 확인하세요.')}
   }
   J.login(num.value);await prepare();dlg.close();if(a==='arcade')document.querySelector('[onclick="showThinkArcade()"]').click();else if(a)enter(a);else open();
  };
  if(a)$('#bkGuest').onclick=()=>{J.login('');if(a==='arcade')location.assign('https://think-boardroom-7578.zestytiger512.chatgpt.site/#guest1');else location.href=a+'/home.html'};
  if($('#bkOut'))$('#bkOut').onclick=()=>{J.login('');badge();dlg.close();location.reload()};
 }
 function enter(a){if(!J.sid())return login(a);restore();location.href=a+'/home.html'}
 function open(){if(!J.sid())return login();tab=page=focus=0;draw();prepare()}
 function route(r){
  if(!r)return '';
  const p=new URLSearchParams({level:r.l,item:r.p});
  if(r.mode==='task'&&r.lesson){
   const lesson=loadDeployedLessons().find(x=>String(x.id)===r.lesson&&x.series===r.a);
   const date=lesson?.date||r.taskDate||r.date;
   const levels=lesson?.levels.join(',')||r.levels||String(r.l+(r.a==='math'?1:0));
   for(const [key,value] of Object.entries({mode:'student',lessonId:r.lesson,levels,date,class:date,topic:info(r.a,r.t).id,sid:J.sid(),sname:J.sid()+'번'}))p.set(key,value);
  }
  return r.a+'/topic'+r.t+'.html?'+p;
 }
 const symbols=['▦ ⑨ ◩ ✚ △ ◧ ↻ ◈ ⬡ ▧ ◫ ◇','± ➜ ½ △ ⚙ ⚖ ◆ ✦ ⌘ ▦ ⑮ ✧','● ▤ ✂ ▩ ▥ ∞ ✹ ★ ⋈ ◈ ♠ ⑨'].map(x=>x.split(' '));
 const tone=a=>'class="bkTone '+a+'"';
const paths=[
'<path fill="#f5dc9e" d="M2 5Q7 3 12 6Q17 3 22 5V20Q17 18 12 21Q7 18 2 20Z"/><path d="M12 6V21M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',
'<path d="M12 21v-9M7 21h10"/><path fill="#a6bd79" d="M12 14Q3 15 3 6Q12 6 12 14ZM12 11Q12 2 22 3Q22 11 12 11Z"/>',
'<path d="M3 20V13H9V8H15V3H21V20Z"/>',
'<path fill="#f1cf86" d="M8 13L5 22L12 19L19 22L16 13"/><circle cx="12" cy="9" r="7" fill="#ffe5a8"/><path d="m9 9 2 2 4-4"/>',
'<path d="M7 6H17Q21 6 22 16Q22 21 16 16H8Q2 21 2 16Q3 6 7 6ZM6 11h4m-2-2v4m7-1h.5m2-2h.5"/>',
'<rect x="3" y="5" width="18" height="16" rx="3" fill="#e5eddc"/><path d="M3 10h18M8 3v4m8-4v4M8 15l3 3 5-5"/>',
'<circle cx="12" cy="12" r="9" fill="#e4ecd6"/><path d="M7 12l3 3 7-7"/>']
const icon=(i,w=22)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" fill="none">'+paths[i]+'</svg>'
 function medals(data,g){
  const last=(data?.out||[]).filter(b=>b.group===g&&b.won).sort((a,b)=>String(b.won).localeCompare(String(a.won))).slice(0,3);
  return last.length?last.map(b=>'<reward-art data-file="'+b.file+'"></reward-art>').join(''):'<span class="emptyPin">'+icon(3,34)+'</span>';
 }
 function draw(){
  const rewards=window.Rewards?.refresh();
  const rows=list(),all=stats(rows),done=sum(all.map(x=>x.d)),earned=sum(all.map(x=>x.earned));
  show(`<header><h2>${icon(0,34)} 나의 탐구 기록</h2><small>${J.status(J.sid())}</small><button onclick="Book.login()">${J.sid()}번 · 학생 전환</button></header>
  <nav><button data-tab="0" aria-pressed="${tab===0}">${icon(1)}나의 성장 기록</button><button data-tab="1" aria-pressed="${tab===1}">${icon(2)}단계별 진도</button><button onclick="Rewards.open()">${icon(3)}배지 도감</button>${window.ArcadeLink?'<button data-tab="2" aria-pressed="'+(tab===2)+'">'+icon(4)+'생각 오락실</button>':''}</nav>
  <section id="bookBody"></section>`);
  const body=$('#bookBody');
  if(tab===2)return ArcadeLink.draw(body);
  if(!tab){
   const recent=[...new Map([...rows].reverse().map(r=>[code(r),r])).values()].sort((a,b)=>b.at-a.at).slice(0,3);
   body.innerHTML=`<div class="bkStats"><div>${icon(6,26)}해결한 문제 <span><b>${done}</b>문항</span></div><div>${icon(3,27)}탐구 배지 <span><b>${rewards?.count||0}</b> / 181개</span></div><div>${icon(5,25)}탐구한 날 <span><b>${rewards?.days||0}</b>일</span></div></div>
   <div class="bkCards">${all.map(({pct,d,n,next,earned},i)=>`<article ${tone(areas[i])}><div class="bkArt"><img alt="" src="journal-art/${i}.webp"></div>
   <div class="bkPad"><p>${names[i]} <b>${pct}%</b></p><div class="bkTrack"><div style="width:${pct}%"></div></div><div class="bkCount">${d} / ${n}문항 해결</div>
   <button class="medals" onclick="Rewards.open(${i})" aria-label="${names[i]} 성장 배지 ${earned}개 · 도감 열기"><span>${medals(rewards,i)}</span>${d===n?top[i]+' · ':''}성장 배지 ${earned}개 ›</button>
   <a href="${route(next)||areas[i]+'/home.html'}">${d===n?'다시 도전':rows.some(r=>r.a===areas[i])?'이어서 탐구하기':'시작하기'}　→</a></div></article>`).join('')}</div>
   ${window.ArcadeLink?'<button type="button" class="ar-summary" data-tab="2"><span>'+icon(4,28)+' 생각 오락실</span><span>'+(ArcadeLink.preview?.()||'')+' 배지 '+ArcadeLink.count()+' / 61개</span><span>게임 기록 보기　›</span></button>':''}
   <h3>최근 탐구 활동</h3>${recent.map(r=>`<a class="bkRow bkTone ${r.a}" href="${route(r)}"><em>${names[areas.indexOf(r.a)]}</em><small>${r.mode==='task'?'오늘의 학습':'자유탐구'}</small><strong>${title(r.a,r.t)}</strong> ${r.l+1}단계 ${r.p+1}번 <b>${r.done?'해결 완료':'도전 중'} ›</b></a>`).join('')||'<p>첫 문제를 열면 여기에 탐구 발자국이 남아요.</p>'}`;
  }else{
   const a=areas[which],s=all[which],cur=s.topics[focus],next=cur.stages.find(x=>x.left.length);
   body.innerHTML=`<div class="bkShelves">${books.map((b,i)=>`<button data-book="${i}" aria-pressed="${i===which}">${b} · ${all[i].earned}/48</button>`).join('')}</div>
   <div ${tone(a)}><div class="bkGrid">${s.topics.map(({t,level,rank,d,n})=>`<button data-topic="${t-1}" aria-pressed="${focus===t-1}"><reward-art style="display:block;margin:auto;width:62px;filter:${level?'none':'grayscale(1) opacity(.5)'}" data-file="main/${a}/topic${String(t).padStart(2,'0')}-${['sprout','bronze','silver','gold'][Math.max(0,level-1)]}.png"></reward-art><span>${title(a,t)}<small>${rank} · ${d}/${n}</small><span class="bkTicks">${s.topics[t-1].stages.map(st=>'<i class="'+(st.left.length?'':'filled')+'"></i>').join('')}</span></span></button>`).join('')}</div>
   <div class="bkDetail"><b>${title(a,focus+1)} · ${awards[which]}</b>
   ${cur.previous?'<small>개편 전 획득한 연구 인증서 · '+cur.previous+'</small>':''}
   <p>${cur.stages.map(x=>(x.left.length?'○':'✓')+' '+(x.l+1)+'단계 '+(x.n-x.left.length)+'/'+x.n).join('　')}</p>
   ${next?`<a href="${route(next.left[0])}">${next.l+1}단계 ${next.left.length}문항 더 풀고 ${ranks[which][cur.level]} 받기 →</a>`:'모든 단계를 해결했어요!'} </div></div>`;
  }
 }
 dlg.addEventListener('click',e=>{
  const d=e.target.closest('button')?.dataset;if(!d)return;
  if('tab'in d)tab=+d.tab;
  else if('book'in d){tab=1;which=+d.book;focus=page=0}
  else if('topic'in d)focus=+d.topic;
  else if('page'in d){page=+d.page;focus=page*6}
  else return;draw();if("topic" in d)dlg.querySelector(".bkDetail")?.scrollIntoView({block:"nearest"});
 });
 function lessonCount(lesson){
  return new Set(list().filter(r=>r.done&&r.mode==='task'&&r.a===lesson.series&&info(r.a,r.t).id===String(lesson.topicId)&&(r.lesson?r.lesson===String(lesson.id):r.date===lesson.date)&&lesson.levels.map(Number).includes(r.l+(r.a==='math'?1:0))).map(code)).size;
 }
 const stateLabel=r=>r.done?'완료':r.hints>=2||r.tries>=5?'도움 필요':'도전 중';
 const helpLabel=r=>r.done?(r.solveLevel==null?'이전 기록':r.solveLevel?r.solveLevel+'차 도움':'스스로 해결'):(r.hintLevel?'최고 '+r.hintLevel+'차':'풀이 중');
 function monitor(){
  const box=$('#bookMonitor');if(!box)return;
  const expanded=new Set([...box.querySelectorAll('details[open]')].map(el=>el.dataset.sid));
  const students=[...new Set([...Object.keys(ls).filter(k=>k.startsWith(J.prefix)).map(k=>k.slice(J.prefix.length)),...Object.keys(cloud)])].filter(s=>/^\d{4}$/.test(s)).sort();
  const csv=[['학생번호','날짜','활동','영역','주제','단계','문항','상태','시도','힌트','초','최고 힌트 단계','완료 시 도움','도형 달성률','수리 달성률','논리 달성률','완료 단계 수']];
  let n=0;
  const contents=students.map(s=>{
   const data={...cloud[s]};
   for(const [k,r] of Object.entries(J.read(s)))if(!data[k]||r.at>=data[k].at)data[k]=r;
   const rows=sorted(Object.values(data)).filter(r=>(!filter||r.mode===filter)&&(!dateFilter||r.date===dateFilter));
   if(!rows.length)return '';n++;
   const all=stats(rows),aw=sum(all.map(x=>x.earned)),sec=sum(rows.map(x=>x.sec)),pending=rows.filter(x=>!x.done);
   const solved=new Map();
   for(const r of rows)if(r.done&&!solved.has(code(r)))solved.set(code(r),r);
   const byLevel=[0,1,2,3].map(level=>[...solved.values()].filter(r=>r.solveLevel===level).length);
   const unknown=solved.size-sum(byLevel);
   const details=rows.map(r=>{
    const fields=[r.date,r.mode==='task'?'과제':'자유탐구',names[areas.indexOf(r.a)],title(r.a,r.t),r.l+1,r.p+1,stateLabel(r),r.tries,r.hints,r.sec];
    csv.push([s,...fields,r.hintLevel??(r.hints?"미분류":0),helpLabel(r),...all.map(x=>x.pct+'%'),aw]);
    return `<p class="${stateLabel(r)==='도움 필요'?'bkHelp':''}">${fields.slice(0,4).join(' · ')}　${r.l+1}단계 ${r.p+1}번　${fields[6]} · 시도 ${r.tries} · 힌트 ${r.hints}회 · ${helpLabel(r)} · ${r.sec}초</p>`;
   }).join('');
   return `<details data-sid="${s}" ${expanded.has(s)?"open":""}><summary><b>${s}번</b>　${all.map((x,i)=>names[i].slice(0,2)+' '+x.pct+'%').join('　')}　완료 단계 ${aw}개　미완료 ${pending.length}건　도움 ${pending.filter(r=>stateLabel(r)==='도움 필요').length}건<br>스스로 ${byLevel[0]} · 1차 도움 ${byLevel[1]} · 2차 도움 ${byLevel[2]} · 3차 도움 ${byLevel[3]} · 미분류 ${unknown}<br>최근 활동 ${rows[0].date} · ${Math.floor(sec/60)}분 ${sec%60}초</summary>${details}</details>`;
  }).join('');
  box.innerHTML=`<h3>${J.year}학년도 탐구 기록 · ${n}명</h3>
   <select aria-label="활동 구분"><option value="">전체 활동</option><option value="task">오늘의 학습</option><option value="free">자유탐구</option></select>
   <input aria-label="탐구 날짜" type="date" value="${dateFilter}"><button id="bkCsv">CSV 다운로드</button><button id="bkFetch">다른 기기 기록 불러오기</button>
   <p>도움 단계는 선택 범위에서 문항별 최근 완료 기록을 기준으로 집계합니다. 학생번호를 누르면 문항별 기록이 보입니다.</p>${contents||'아직 기록이 없습니다.'}`;
  const sel=box.querySelector('select');sel.value=filter;sel.onchange=()=>{filter=sel.value;monitor()};
  box.querySelector('input').onchange=e=>{dateFilter=e.target.value;monitor()};
  $('#bkCsv').onclick=()=>{
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='탐구기록-'+J.day()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
  $('#bkFetch').onclick=async()=>{
   try{const {url,secret}=credentials();
   const {rows}=await teacherRequest(undefined,{teacher:true});
   cloud={};for(const [s,k,r] of rows)if(/^\d{4}$/.test(s)&&valid(r))(cloud[s]??={})[k]=r;monitor();showToast('탐구 기록을 불러왔습니다.')}
   catch(e){alert(e.message)}
        
  };
 }
 addEventListener('pageshow',e=>{badge();prepare();if(e.persisted&&dlg.open){if(J.sid()&&$('#bookBody'))draw();else dlg.close()}});

 
 addEventListener('storage',e=>{if(e.key===ACTIVE_STUDENT_KEY){dlg.close();badge()}});
 $('#hub-student-badge').onkeydown=e=>{if(e.key==='Enter')login()};
 function clearTeacher(){cloud={};$('#bookMonitor').replaceChildren()}
 return {open,login,enter,monitor,lessonCount,prepare,clearTeacher};
})();
