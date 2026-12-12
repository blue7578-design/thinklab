// 모든 주제의 힌트 표시와 기록은 여기서 처리한다. 퍼즐의 입력 상태는 바꾸지 않는다.
window.Study=(()=>{
 const $=s=>document.querySelector(s);
 const [,area,num]=location.pathname.match(/\/(shape|logic|math)\/topic(\d+)\.html$/);
 const topic=StudyData[+num-1];
 const [title,steps,good]={
  shape:['탐험 안내서',['주변 살피기','탐험 방향','결정적 단서'],'탐험 성공 비결'],
  math:['연구 안내서',['관찰하기','원리 발견','핵심 원리'],'연구 결과'],
  logic:['수사 안내서',['단서 찾기','추리하기','결정적 증거'],'사건 해결 과정']
 }[area];
 const label='.study-tools button:first-child';
 let stage=0,item=0,key='',highest=0,current=0;
 const content=()=>topic.stages[stage].items[item];
 function elem(tag,text,cls){
  const el=document.createElement(tag);if(cls)el.className=cls;
  if(text!==null)el.textContent=text;return el;
 }
 function button(text,action,aria){
  const b=elem('button',text);b.type='button';b.onclick=action;if(aria)b.setAttribute('aria-label',aria);return b;
 }
 function refresh(){
  const el=$(label);if(!el)return;
  const text='💡 힌트 '+highest+'/3';
  if(el.textContent!==text)el.textContent=text;
  el.setAttribute('aria-expanded',String(!!current));
 }
 function close(){current=0;$('#studyHint')?.remove();refresh();window.dispatchEvent(new Event('studyfit'))}
 function visit(l,p){
  if(!topic.stages[l]?.items[p])return;
  const qs=new URLSearchParams(location.search);
  const next=['hint7',Journal.year,qs.get('date')||new Date(Date.now()+32400000).toISOString().slice(0,10),Journal.sid()||'guest',qs.get('preview')||'',qs.get('lessonId')||qs.get('mode')||'free',area,num,l,p].join(':');
  if(next!==key){
   key=next;stage=l;item=p;highest=Number(sessionStorage.getItem(key))||0;close();
  }
  refresh();
 }
 function reveal(n){
  const anchor=area==='math'?$('.problem-header-row'):$('#wsMissionText')?.parentElement;
  if(!anchor||n<1||n>3)return;
  current=n;
  if(n>highest){
   highest=n;sessionStorage.setItem(key,String(n));
   if(area==='logic')window.logStudyHint();else recordTelemetryEvent('hint');
  }
  const bar=elem('div',null,'studyBar');bar.id='studyHint';
  const copy=elem('div',null,'studyCopy');copy.setAttribute('aria-live','polite');
  copy.append(elem('b',n+'차 · '+steps[n-1]),document.createTextNode(' '+content()[n-1]));
  const prev=button('‹',()=>reveal(n-1),'이전 힌트');prev.disabled=n===1;
  const next=button(n===3?'끝':'다음 ›',()=>reveal(n+1),'다음 힌트');next.disabled=n===3;
  bar.append(copy,prev,next,button('×',close,'힌트 닫기'));
  if(n===3&&content()[4]) {
   const mark=content()[4], sk=elem('div',null,'studySketch');
   sk.setAttribute('aria-label',mark[2]||'참고 그림');
   sk.style.width=Math.min(84,mark[0]*(mark[1].some(x=>typeof x==='string'&&x.length>1)?20:12))+'px';sk.style.gridAutoRows=mark[1].some(x=>x!=='*'&&x.trim())?'15px':'8px';
   sk.style.gridTemplateColumns='repeat('+mark[0]+',1fr)';
   for(const v of mark[1])sk.append(elem('i',v==='*'?'':v,v==='*'?'lit':v===' '?'off':''));
   bar.insertBefore(sk,prev);
  }
  $('#studyHint')?.remove();const side=area==='math'?$('#lab-common-sidebar'):$('aside:has(#wsTopicTip)');
  if(side && matchMedia('(min-width:768px) and (orientation:landscape)').matches && side.clientWidth>190){
   side.append(bar);
   if(side.scrollHeight>side.clientHeight+2 || bar.getBoundingClientRect().bottom>innerHeight)anchor.after(bar);
  }else anchor.after(bar);
  refresh();
  window.dispatchEvent(new Event('studyfit'));
 }
 function toggle(){if(current)close();else reveal(highest||1)}
 function guide(l){
  const m=area==='math',s=topic.stages[l];if(!s)return;
  const caption=$(m?'#strategy-modal-title':'#stageGuideModalTitle');
  caption.textContent=topic.name+' · '+(l+1)+'단계';
  if(!m)caption.previousElementSibling.textContent=title;
  else caption.textContent=title+' · '+caption.textContent;
  const original=m?$('#strategy-modal-body'):$('#stageGuideModalRule').parentElement.parentElement;
  original.style.display='none';$('#studyGuide')?.remove();
  const box=elem('section',null,'guideBox');box.id='studyGuide';
  const nav=elem('nav',null),body=elem('div',null,'guideBody');
  const pages=[[s.rule,s.tool],[...s.plan],[s.example]];
  function read(i){
   [...nav.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
   body.replaceChildren();
   pages[i].filter(Boolean).forEach((line,j)=>{
    let row=elem('div',null,'guideRow');
    row.append(elem('b',i===0?['규칙','조작'][j]:i===1?String(j+1):'예시'),elem('p',line));
    body.append(row);
   });
   body.scrollTop=0;
  }
  ;['규칙과 조작법','해결 전략','예시 문제'].slice(0,s.example?3:2).forEach((x,i)=>nav.append(button(x,()=>read(i))));
  box.append(nav,body);original.after(box);read(0);
 }
 function success(anchor){
  close();$('#studyWhy')?.remove();
  const box=elem('div',null,'studyWhy');box.id='studyWhy';
  const explain=content()[3];
  if(anchor.parentElement.textContent.includes(explain))return;
  box.append(elem('b',good),elem('p',explain));anchor.before(box);
 }
 addEventListener('DOMContentLoaded',()=>{
  document.body.dataset.series=area;document.body.dataset.guideTopic=num;refresh();
  let resizeId;window.addEventListener('resize',()=>{clearTimeout(resizeId);resizeId=setTimeout(()=>{if(current)reveal(current)},90)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current)close()});
 });
 return {toggle,guide,visit,success,close,level:()=>highest};
})();
