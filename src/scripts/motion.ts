/** 화면 밖으로 나간 움직임 요소에 data-paused를 붙여 애니메이션을 멈춘다 (global.css가 처리). */
export function pauseOffscreen(selector: string): void {
  const els = document.querySelectorAll<HTMLElement>(selector);
  if (!('IntersectionObserver' in window) || els.length === 0) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.toggleAttribute('data-paused', !e.isIntersecting);
  });
  els.forEach((el) => io.observe(el));
}
