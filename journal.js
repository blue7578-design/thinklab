// 2026.12 수리 연구소. 이전 번호와 새 번호는 0부터 센다.
window.MathProgress48=(()=>{
 const order=[null,[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,31,32,33,34,35,16,17,18,0,19,20,21,22,23,24,25,26,27,28,29,30,36,37,38,39,40,41,42,43,44,45,0],[12,13,15,2,11,14,1,7,8,9,10,3,0,4,5,6,30,19,27,28,29,20,21,22,0,16,17,18,23,24,25,26,36,37,38,39,40,41,42,43,33,34,32,35,44,45,31,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,16,17,18,19,20,21,22,23,0,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,16,17,18,19,20,21,22,23,0,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,16,17,18,19,20,21,22,23,0,24,25,31,32,36,37,38,39,40,41,42,33,34,35,43,44,45,26,27,28,29,30,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,16,17,18,19,20,31,32,33,0,34,35,21,22,23,24,25,26,27,28,29,30,36,37,38,39,40,41,42,43,44,45,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,21,22,23,24,25,31,32,33,0,34,35,16,17,18,19,20,26,27,28,29,30,36,37,38,39,40,41,42,43,44,45,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,16,17,18,19,20,21,22,23,0,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,16,17,18,19,20,26,27,30,0,21,22,23,24,25,28,29,36,37,38,39,40,31,32,33,34,35,41,42,43,44,45,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,16,17,18,19,20,21,22,23,0,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,16,17,18,19,20,21,22,23,0,24,25,36,37,38,26,27,28,29,30,31,32,33,34,35,39,40,41,42,43,44,45,0],[1,2,3,4,5,6,7,8,9,10,11,12,0,13,14,15,16,17,18,19,20,21,22,23,0,24,25,26,27,28,29,30,31,32,33,34,35,36,37,41,42,43,38,39,40,44,45,0]];
 function target(t,l,p){
  if(!order[t]||l<0||l>=3||p<0||p>=15)return null;
  const i=order[t].indexOf(l*15+Number(p)+1);
  return i<0?null:[Math.floor(i/12),i%12];
 }
 function row(r){
  if(r?.a!=='math'||r.mathRev===48)return r;
  const pos=target(r.t,r.l,r.p);
  if(pos){r.previousMathLevel=Number(r.l);r.previousMathItem=Number(r.p);[r.l,r.p]=pos;r.mathRev=48;if(r.levels)r.levels=String(r.l+1)}
  return r;
 }
 function read(data){Object.values(data).forEach(row);return data}
 function scope(k){
  if(!k.startsWith('math_lab_platform_v5_225_grade3'))return k;
  const dest=k.replace('v5_225_grade3','v6_576_grade4');
  if(localStorage.getItem(dest)!==null)return dest;
  const raw=localStorage.getItem(k);
  if(raw)try{
   const obj=JSON.parse(raw);
   obj.completedByTopic={};
   for(let t=1;t<=12;t++){
    const st=obj['t'+t]||{}, counts=obj.completedByTopic[t]=[0,0,0,0];
    for(const [prop,map] of Object.entries(st)){
     if(!map||typeof map!=='object'||Array.isArray(map))continue;
     const out={};
     for(const [key,v] of Object.entries(map)){
      const m=key.match(/^([123])-(\d+)$/);
      const pos=m&&target(t,m[1]-1,+m[2]);
      if(!pos){out[key]=v;continue}
      const [l,p]=pos;out[(l+1)+'-'+p]=v;
      if(prop==='solvedMap'&&v)counts[l]++;
     }
     st[prop]=out;
    }
   }
   localStorage.setItem(dest,JSON.stringify(obj));
  }catch(e){console.warn('이전 수리 기록 보관 중',e)}
  return dest;
 }
 return {scope,row,read,target};
})();
// 한 학년도의 학생별 기록. 동일 날짜·활동·문항의 재도전은 한 행에 누적한다.
window.Journal=(()=>{
 const ls=localStorage, key='thinking_series_student_num_v1', q=new URLSearchParams(location.search);
 const path=location.pathname.match(/\/(shape|logic|math)\/(topic(\d+)|home)\.html$/);
 const area=path?.[1], topic=Number(path?.[3]), assigned=q.get('mode')==='student', preview=q.get('preview')==='1';
 const day=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
 const year=Number(day().slice(0,4))-(Number(day().slice(5,7))<3?1:0);
 if(ls.bookYear && +ls.bookYear!==year)ls.removeItem(key);
 ls.bookYear=year;
 function login(id){if(/^\d{4}$/.test(id))ls.setItem(key,id);else ls.removeItem(key)}
 function sid(){const id=ls.getItem(key);return /^\d{4}$/.test(id)?id:''}
 if(assigned&&!preview&&/^\d{4}$/.test(q.get('sid')))login(q.get('sid'));
 const id=preview?'':sid(), prefix='book6:'+year+':', free=!!id&&!assigned;
 const scope=k=>MathProgress48.scope(preview?k+':preview':id?k+':'+year+':'+id:k);
 const read=(s=sid())=>MathProgress48.read(JSON.parse(ls.getItem(prefix+s)||'{}'));
 const device=ls.bookDevice ||= Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join('-');
 const mode=assigned?'task':'free', lesson=assigned?(q.get('lessonId')||q.get('date')||'task'):'';
 let active, start=0, ready=false, lastTry=0, lastWin=0, timer;
 const status=s=>ls['bookStatus'+year+s]||'이 기기에 저장';
 async function remote(body){
  const response=await fetch(ls.bookServer,{method:'POST',body:JSON.stringify({...body,year}),redirect:'follow'});
  const result=await response.json();if(!result.ok)throw Error('연결 주소와 연결 키를 확인해 주세요.');return result.rows;
 }
 const token=s=>'bookToken'+year+s;
 async function sync(s=sid(),pull=true){
  if(!s||!ls.bookServer||!ls[token(s)])return;
  const state='bookStatus'+year+s;
  try{
   const entries=Object.entries(read(s)).filter(([,r])=>r.dirty);
   const rows=await remote({sid:s,secret:ls[token(s)],rows:entries.map(([k,r])=>[k,{...r,dirty:false}]),pull});
   const data=read(s);
   for(const [k,r] of entries)if(data[k]?.at===r.at)data[k].dirty=false;
   for(const [k,r] of rows||[])if(!data[k]||r.at>data[k].at)data[k]=MathProgress48.row(r);
   ls.setItem(prefix+s,JSON.stringify(data));ls[state]='동기화 완료';
  }catch(e){ls[state]='기기 저장 · 연결 재시도 필요'}
 }
 function celebrate(data,l){
  const n=area==='shape'?Object.values(ShapeCatalog.counts)[topic-1][l]:12;
  const completed=new Set(Object.values(data).filter(r=>r.a===area&&r.t===topic&&r.l===l&&r.done).map(r=>r.p));
  const key=(area==='math'?'won48:':'won:')+year+':'+id+':'+area+':'+topic+':'+l;
  if(completed.size!==n||ls[key])return;
  ls[key]='1';
  const notice=document.createElement('div');
  notice.setAttribute('role','status');
  notice.style.cssText='position:fixed;z-index:2147483600;pointer-events:none;top:10px;left:50%;transform:translateX(-50%);white-space:nowrap;border:3px solid #d5ad68;border-radius:18px;padding:12px 24px;color:#fff6ce;background:#426144;box-shadow:0 4px 15px #38230f42;font-size:18px;font-weight:800';
  notice.textContent='★ '+(l+1)+'단계 완료 · '+({shape:'탐험 배지',math:'연구 인증서',logic:'사건 해결 카드'})[area]+' 획득!';
  document.body.append(notice);setTimeout(()=>notice.remove(),2800);
 }
 function write(type='',partner=null){
  if(!active||!id||sid()!==id||!ready)return;
  const now=Date.now(), data=read(id), date=day(), [l,p]=active;
  const seconds=start?Math.max(0,Math.round((now-start)/1000)):0;
  start=document.hidden?0:now;
  const update=(n,twin)=>{
   const k=[device,date,mode,lesson,area,topic,l,n].join('|')+(area==='math'?'|m48':'');
   const r=data[k] ||= {date,mode,lesson,levels:q.get("levels"),taskDate:q.get("date"),a:area,t:topic,l,p:n,tries:0,hints:0,resets:0,sec:0,done:false};
   if(area==='math')r.mathRev=48; r.at=now-(twin?1:0);r.dirty=true;
   if(!twin){
    r.sec+=seconds;
    if(type==='attempt'){r.tries++;lastTry=now}
    if(type==='wrong'&&!r.done)r.wrong=(r.wrong||0)+1;
    if(type==='hint'){
     r.hints++;
     r.hintLevel=Math.max(r.hintLevel||0,window.Study?.level()||0);
    }
    if(type==='reset')r.resets++;
    if(type==='solved'&&now-lastTry>600&&now-lastWin>600)r.tries++;
   }
   if(type==='solved'){
    if(!r.done)r.solveLevel=Math.max(r.hintLevel||0,window.Study?.level()||0);
    r.done=true;
   }
  };
  if(Number.isInteger(partner)&&partner>=0&&partner!==p)update(partner,true);
  update(p,false);if(type==='solved')lastWin=now;
  try{ls.setItem(prefix+id,JSON.stringify(data))}catch{alert('저장 공간이 부족해 탐구 기록을 저장하지 못했습니다.');return}
  window.Classroom?.report(l,p,type);if(type==='solved')window.Rewards?.refresh(null,true);
  if(ls[token(id)]){ls['bookStatus'+year+id]='기기 저장 · 동기화 대기';clearTimeout(timer);timer=setTimeout(()=>sync(id,false),1400)}
 }
 function visit(l,p){
  window.Study?.visit(l,p);
  if(!topic||!id||!Number.isInteger(l)||!Number.isInteger(p)||active?.join()===[l,p].join())return;
  write();active=[l,p];lastTry=lastWin=0;start=Date.now();write();
 }
 if(path){
  addEventListener('pageshow',e=>{if(e.persisted&&sid()!==id&&!preview)location.replace('../index.html')});
  addEventListener('storage',e=>{if(e.key===key&&sid()!==id)location.replace('../index.html')});
 }
 if(topic&&id){
  addEventListener('load',()=>{
   const L=Number(q.get('level')),P=Number(q.get('item'));
   if(window.Classroom?.task){
    const [l,p]=Classroom.pick(L,P);
    if(area==='math')window['selectT'+topic+'Problem'](l+1,p);
    if(area==='logic'){selectStage(l);selectProblem(p)}
    if(area==='shape')loadTopicProblemByIndex(l,p,false);
   }else if(q.has('item')&&Number.isInteger(L)&&Number.isInteger(P)&&L>=0&&L<4&&P>=0&&P<(area==='math'?12:100)){
    const stage=document.querySelectorAll('#level-tabs button,#wsStageButtons button,.stage-tabs-bar button')[L];
    if(stage&&!stage.disabled)stage.click();
    if(area==='math')MathLabCommon.closeStrategyModal();else closeStageGuideModal();
    document.querySelectorAll('#problem-tabs button,#wsQuestionGrid button,.problem-num-grid button')[P]?.click();
   }
   ready=true;start=Date.now();write();
  });
  setInterval(()=>{if(!document.hidden)write()},30000);
  document.addEventListener('visibilitychange',()=>write());
  addEventListener('pagehide',()=>write());
 }
 return {sid,login,scope,free,visit,event:write,year,prefix,read,sync,token,remote,status,day};
})();
// Daily assignments. Item keys use zero-based level.problem, including math.
window.Classroom=(()=>{
 const J=window.Journal,ls=localStorage,q=new URLSearchParams(location.search),counts={"brick":[12,12,12,12],"sutile":[12,12,12,12],"tetromino":[12,12,12,12],"pentomino":[12,12,12,6],"geoboard":[12,12,12,12],"mirror":[12,12,12,12],"rotate":[12,12,4,12],"congruent":[12,12,12,12],"perimeter":[12,12,16,12],"area":[12,12,12,12],"cube":[12,12,12,12],"net":[12,12,12,12]};
 const pairs=[[1,0,3,2,5,4,7,6,9,8,11,10],[1,0,3,2],[],[null,null,null,4,3,null,null,null,null,10,9]];
 const offset=x=>+(x.series==='math');
 const size=(x,l)=>x.series==='math'?12:x.series==='logic'?12:counts[x.topicId][l];
 const all=x=>x.levels.flatMap(n=>{const l=n-offset(x);return Array.from({length:size(x,l)},(_,i)=>l+'.'+i)});
 const keys=x=>x.items||all(x);
 function label(x){return x.levels.map(n=>{
   const l=n-offset(x),a=keys(x).filter(k=>+k[0]===l).map(k=>+k.slice(2)+1);
   return (l+1)+'단계'+(a.length===size(x,l)?'':' '+a.join('·')+'번')
 }).join(' · ')}
 function server(){return ['shape_explorer','math_lab','logic_detective'].map(n=>ls.getItem(n+'_gas_url_v1')).find(Boolean)||''}
 const store=()=> 'unified_lessons_v1:'+server();
 const list=d=>JSON.parse(ls.getItem(store())||'[]').filter(x=>x.date===d);
 function completed(x,s=J.sid()){
   if(!s)return [];
   const good=new Set(Object.values(J.read(s)).filter(r=>r.mode==='task'&&r.lesson===x.id&&r.done&&r.a===x.series).map(r=>r.l+'.'+r.p));
   return keys(x).filter(k=>good.has(k))
 }
 function left(x,s){const done=completed(x,s);return keys(x).filter(k=>!done.includes(k))}
 const locked=(a,s)=>a.some(x=>left(x,s).length);
 function pending(s,d){return 'classPending:'+server()+':'+d+':'+s}
 const sending=new Map(),timers=new Map(),delays=new Map();
 function queue(s,date,x,item){
   if(!server())return;
   const done={};for(const t of list(date))done['id_'+t.id]=completed(t,s);
   const key=pending(s,date),old=JSON.parse(ls.getItem(key)||'{}');
   if(!x&&old.lessonId&&list(date).some(t=>t.id===old.lessonId&&keys(t).includes(old.item))){
     x={id:old.lessonId};item=old.item
   }
   ls.setItem(key,JSON.stringify({action:'join',date,sid:s,done,lessonId:x?.id,item}));
   return key
 }
 function notice(text){
   if(bar)bar.lastChild.textContent=text;
 }
 function flush(s,d){
   const url=server(),key=pending(s,d);
   if(!url||!ls.getItem(key))return Promise.resolve();
   if(sending.has(key))return sending.get(key);
   clearTimeout(timers.get(key));timers.delete(key);
   const run=async()=>{
    while(server()===url&&J.sid()===s){
     const body=ls.getItem(key);if(!body)break;
     const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),40000);
     const warn=setTimeout(()=>notice('기기 저장 · 전송 중'),3000);
     try{
       const r=await fetch(url,{method:'POST',body,keepalive:true,signal:ctrl.signal}),v=await r.json();
       if(!v.ok||v.version!==2){
         const reason=v.error||'VERSION';
         const messages={LESSON:'과제가 바뀌었어요. 수업 목록을 새로고침해 주세요.',SETUP:'선생님께 입장 시트 확인을 요청하세요.',KEY:'선생님께 서버 버전 확인을 요청하세요.',VERSION:'선생님께 서버 버전 확인을 요청하세요.',INPUT:'수업 목록을 새로고침해 주세요.'};
         if(messages[reason])throw Object.assign(Error(messages[reason]),{permanent:true});
         throw Error('retry')
       }
       if(ls.getItem(key)===body)ls.removeItem(key);
       delays.delete(key);notice('');
     }catch(e){
       if(e.permanent){
         if(ls.getItem(key)!==body)continue;
         notice('입장 기록 확인 필요');throw e
       }
       const delay=Math.min(60000,(delays.get(key)||2500)*2);
       delays.set(key,delay);
       if(server()===url&&J.sid()===s)timers.set(key,setTimeout(()=>{
          if(server()===url&&J.sid()===s)flush(s,d).catch(()=>{})
       },delay+Math.floor(Math.random()*1500)));
       notice('기기 저장 · 다시 전송');
       throw Error('기기에 저장했어요. 입장 기록은 자동으로 다시 보냅니다.')
     }finally{clearTimeout(timer);clearTimeout(warn)}
    }
   };
   const job=run().finally(()=>sending.delete(key));sending.set(key,job);return job
 }
 async function join(s,d,x,item){if(queue(s,d,x,item))await flush(s,d)}
 function retry(){
   const s=J.sid(),d=q.get('date')||q.get('today')||J.day();
   if(s&&ls.getItem(pending(s,d)))flush(s,d).catch(()=>{})
 }
 window.addEventListener('online',retry);
 window.addEventListener('pageshow',e=>{if(!task||e.persisted)retry()});
 const path=location.pathname||'',match=path.match(/\/(shape|logic|math|playground)\/([^/]+)$/);
 const task=match&&q.get('mode')==='student'&&list(q.get('date')).find(x=>x.id===q.get('lessonId')&&x.series===match[1]&&x.file===match[2]&&q.get('sid')===J.sid());
 const home=d=>location.replace('../index.html?today='+d+'&required=1');
 async function guard(){
   const d=J.day(),url=server();let a=list(d);
   document.documentElement.style.visibility='hidden';
   if(url){
     try{
      const r=await fetch(url+'?date='+d+'&t='+Date.now(),{signal:AbortSignal.timeout(12000)}),v=await r.json();
      if(!v.ok||v.app!=='thinklab-1'||!Array.isArray(v.lessons))throw Error();
      a=v.lessons;
     }catch{if(!a.length||!locked(a))return location.replace('../index.html?today='+d+'&offline=1')}
   }
   if(locked(a))return home(d);
   document.documentElement.style.visibility='';
 }
 if(match&&!task&&(server()||list(J.day()).length)){
   guard();window.addEventListener('pageshow',e=>{if(e.persisted)guard()});
   window.addEventListener('storage',e=>{if(e.key===store()||e.key==='thinking_series_student_num_v1')guard()});
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)guard()});
 }
 let current='',bar,sendTimer;
 function pick(l,p){
   if(!task)return [l,p];
   const a=keys(task),k=l+'.'+p;if(a.includes(k))return [l,p];
   const avail=left(task),same=t=>+t[0]===l;
   return (avail.find(same)||a.find(same)||avail[0]||a[0]).split('.').map(Number)
 }
 function go(k){if(!k)return location.href='../index.html?today='+task.date;
   const [l,p]=k.split('.');q.set('level',l);q.set('item',p);location.replace('?'+q)}
 function updateButtons(){
   if(!task||!current)return;
   for(const b of document.querySelectorAll('.problem-num-grid [data-index]')){
     b.style.display=keys(task).includes(current[0]+'.'+b.dataset.index)?'':'none'
   }
   const nextLabel=bar?.firstChild.textContent.startsWith('✓')?'✓ 오늘의 학습으로':'다음 지정 문제 →';
   for(const b of document.querySelectorAll('#success-next-btn,#successNextBtn,#btn-modal-next-prob,#btn-modal-go-home')){
     if(b.textContent!==nextLabel)b.textContent=nextLabel;
   }
   for(const b of document.querySelectorAll('#problem-tabs button,#wsQuestionGrid button,button[onclick^="selectT"][onclick*="Problem("]')){
     const args=b.getAttribute('onclick')?.match(/\((\d+)(?:,\s*(\d+))?/);
     if(!args)continue;
     const k=args[2]===undefined?current[0]+'.'+args[1]:(+args[1]-offset(task))+'.'+args[2];
     b.style.display=keys(task).includes(k)?'':'none'
   }
 }
 function display(){
   if(!bar)return;
   const a=left(task),n=keys(task).length;
   bar.firstChild.textContent=(a.length?'오늘의 학습':'✓ 완료 · 과제 목록')+' '+(n-a.length)+'/'+n;
   const next=a.find(k=>k!==current);
   bar.children[1].hidden=!next;
   bar.children[1].onclick=()=>go(next);
   updateButtons()
 }
 function report(l,p,type){
   if(!task||!keys(task).includes(l+'.'+p))return;
   const changed=current!==l+'.'+p;current=l+'.'+p;display();
   if(!changed&&type!=='solved')return;
   clearTimeout(sendTimer);
   const s=J.sid();if(s!==q.get('sid'))return;
   queue(s,task.date,task,current);
   const send=()=>flush(s,task.date).catch(e=>{if(e.permanent)alert(e.message)});
   if(type==='solved')send();else sendTimer=setTimeout(send,450);
 }
 if(task){
   document.addEventListener('click',e=>{
     if(e.target.closest('#success-next-btn,#successNextBtn,#btn-modal-next-prob,#btn-modal-go-home')){
       e.preventDefault();e.stopImmediatePropagation();go(left(task)[0])
     }
   },true);
   document.addEventListener('DOMContentLoaded',()=>{
    const wrap=(name,fn)=>{const old=window[name];if(typeof old==='function')window[name]=function(...args){return old.apply(this,fn(...args))}};
    wrap('loadTopicProblemByIndex',(l,p,...rest)=>[...pick(l,p),...rest]);
    wrap('selectT'+task.file.match(/\d+/)[0]+'Problem',(stage,p)=>{const [l,i]=pick(stage-1,p);return [l+1,i]});
    if(task.series==='logic'){
     wrap('renderWorkspace',(...args)=>{[activeStageIdx,currentProblemIdx]=pick(activeStageIdx,currentProblemIdx);return args})
    }
    bar=document.createElement('div');bar.style.cssText='position:fixed;bottom:max(4px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;gap:6px;z-index:2147483640;white-space:nowrap;font:bold 14px sans-serif';
    bar.innerHTML='<button>오늘의 학습</button><button>다음 지정 문제 →</button><button></button>';
    for(const b of bar.children)b.style.cssText='background:#315738;color:white;border-radius:18px;box-shadow:0 2px 6px #0003;padding:9px 13px;cursor:pointer';
    bar.lastChild.style.background='#a34122';
    bar.firstChild.onclick=()=>go();bar.lastChild.onclick=()=>join(J.sid(),task.date,task,current).then(()=>bar.lastChild.textContent='').catch(e=>alert(e.message));
    const style=document.createElement('style');style.textContent='#classNav button:empty,#classNav button[hidden]{display:none!important}';bar.id='classNav';document.head.append(style);
    document.body.append(bar);display();
    new MutationObserver(updateButtons).observe(document.body,{subtree:true,childList:true});
   });
 }
 return {all,keys,size,label,left,completed,locked,join,queue,task,report,pick,pairs,list};
})();
