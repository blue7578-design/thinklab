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
 const scope=k=>preview?k+':preview':id?k+':'+year+':'+id:k;
 const read=(s=sid())=>JSON.parse(ls.getItem(prefix+s)||'{}');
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
   for(const [k,r] of rows||[])if(!data[k]||r.at>data[k].at)data[k]=r;
   ls.setItem(prefix+s,JSON.stringify(data));ls[state]='동기화 완료';
  }catch(e){ls[state]='기기 저장 · 연결 재시도 필요'}
 }
 function celebrate(data,l){
  const n=area==='shape'?Object.values(ShapeCatalog.counts)[topic-1][l]:area==='math'?15:12;
  const completed=new Set(Object.values(data).filter(r=>r.a===area&&r.t===topic&&r.l===l&&r.done).map(r=>r.p));
  const key='won:'+year+':'+id+':'+area+':'+topic+':'+l;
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
   const k=[device,date,mode,lesson,area,topic,l,n].join('|');
   const r=data[k] ||= {date,mode,lesson,levels:q.get("levels"),taskDate:q.get("date"),a:area,t:topic,l,p:n,tries:0,hints:0,resets:0,sec:0,done:false};
   r.at=now-(twin?1:0);r.dirty=true;
   if(!twin){
    r.sec+=seconds;
    if(type==='attempt'){r.tries++;lastTry=now}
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
  if(type==='solved')celebrate(data,l);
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
   if(q.has('item')&&Number.isInteger(L)&&Number.isInteger(P)&&L>=0&&L<4&&P>=0&&P<100){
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
