// 문제판 주변의 실제 빈 공간만 사용한다. 조작 중에는 DOM을 교체하지 않는다.
(() => {
  const media = matchMedia('(min-width: 768px)');
  let frame = 0, previousBoard;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(fit);
  }
  const observer = new ResizeObserver(schedule);
  // 풀이판만 맞춘다. 문제 조건, 단계/번호, 힌트 및 확인 버튼은 원래 크기를 유지한다.
  function fitOverflow(area, math) {
    const pane = math ? area : area.parentElement;
    const content = math ? area.firstElementChild : area;
    content.style.removeProperty('zoom');
    if (!media.matches) return false;
    const fits = () => pane.scrollHeight <= pane.clientHeight + 1 &&
      pane.scrollWidth <= pane.clientWidth + 1;
    if (fits()) return false;
    const floor = document.querySelector("#studyHint") ? .64 : area.id === "wsBoardArea" ? .74 : .76;
    let lo = floor, hi = 1;
    content.style.zoom = String(lo);
    if (fits()) {
      for (let i=0; i<5; i++) {
        const mid=(lo+hi)/2;
        content.style.zoom=String(mid);
        if (fits()) lo=mid; else hi=mid;
      }
    }
    content.style.zoom=String(Math.floor(lo*100)/100);
    return true;
  }
  function fit() {
    frame = 0;
    const area = document.querySelector('#board-viewport,#wsBoardArea,.problem-stage-body');
    if (!area) return;
    const math = area.matches('.problem-stage-body');
    const board = math ? area.firstElementChild?.firstElementChild : area.firstElementChild;
    if (!board) return;
    if (previousBoard !== board) {
      observer.disconnect();
      previousBoard = board;
      observer.observe(math ? area : area.parentElement);
      if (!math) observer.observe(area.parentElement.firstElementChild);
      if (math) observer.observe(area.closest('.lab-main-column'));
    }
    // 기하판과 구슬은 전용 컨테이너 단위로 크기를 정한다.
    if (board.matches('.bead-panel') || board.querySelector('.geo-one,.geo-pair,.geo-wide')) return;
    if (math) board.style.removeProperty('zoom');
    else board.style.removeProperty('scale');
    if (!area.clientWidth || !board.offsetWidth) return;
    if (fitOverflow(area, math) || !media.matches) return;
    const box = area.getBoundingClientRect(), rect = board.getBoundingClientRect();
    if (math) {
      // 숫자 카드 및 풀이 안내를 위한 오른쪽 공간을 확보한다.
      const right = board.nextElementSibling;
      if (!right || box.width < 740 || area.scrollHeight > area.clientHeight + 2) return;
      const maxWidth = box.width - Math.min(385, Math.max(320, right.offsetWidth)) - 24;
      const factor = Math.min(1.25, maxWidth / rect.width, (box.height - 18) / rect.height);
      if (factor < 1.04) return;
      board.style.zoom = String(Math.floor(factor * 100) / 100);
      if (area.scrollWidth > area.clientWidth + 2 || area.scrollHeight > area.clientHeight + 2 ||
          right.scrollWidth > right.clientWidth + 3 || board.scrollWidth > board.clientWidth + 3)
        board.style.removeProperty('zoom');
      return;
    }
    const side = [...area.children].find(el => el !== board && el.offsetWidth);
    const edge = side ? side.getBoundingClientRect().left - 8 : box.right;
    const dx = Math.min(rect.left - box.left, edge - rect.right);
    const dy = Math.min(rect.top - box.top, box.bottom - rect.bottom);
    const factor = Math.min(1.25, 1 + 2*(dx - 8)/rect.width, 1 + 2*(dy - 8)/rect.height);
    if (factor > 1.02) board.style.scale = String(Math.floor(factor * 100)/100);
  }
  function start() {
    const area = document.querySelector('#board-viewport,#wsBoardArea,.problem-stage-body');
    if (!area) return;
    new MutationObserver(schedule).observe(area.parentElement, {childList:true,subtree:true});
    if (!area.matches('.problem-stage-body')) {
      const feedback = document.getElementById('wsFeedbackBox');
      if (feedback) new MutationObserver(schedule).observe(feedback,{attributes:true,attributeFilter:['class']});
    }
    window.addEventListener('resize',schedule);
    window.addEventListener("studyfit",schedule);
    document.fonts.ready.then(schedule);
    schedule();
  }
  function scheduleStart() { requestAnimationFrame(start); }
  if (document.readyState !== 'complete') window.addEventListener('DOMContentLoaded',scheduleStart);
  else start();
})();
