/** 화면 밖으로 나간 움직임 요소에 data-paused를 붙여 애니메이션을 멈춘다 (global.css가 처리). */
export function pauseOffscreen(selector: string): void {
  const els = document.querySelectorAll<HTMLElement>(selector);
  if (!('IntersectionObserver' in window) || els.length === 0) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.toggleAttribute('data-paused', !e.isIntersecting);
  });
  els.forEach((el) => io.observe(el));
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** data-to="670+" 같은 값을 화면에 들어올 때 0부터 올린다. HTML에는 이미 최종값이 있다. */
export function countUp(el: HTMLElement): void {
  const m = /^([\d,]+)(.*)$/.exec(el.dataset.to ?? '');
  if (!m || reduced() || !('IntersectionObserver' in window)) return;
  const target = Number(m[1].replace(/,/g, ''));
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1200);
      el.textContent = Math.round(target * (1 - (1 - t) ** 3)).toLocaleString('ko-KR') + m[2];
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
  io.observe(el);
}

/** 분류 칩: [data-filter] 버튼이 카드 [data-cat]을 거른다. */
export function bindFilter(root: HTMLElement): void {
  const chips = root.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const cards = root.querySelectorAll<HTMLElement>('[data-cat]');
  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      const key = chip.dataset.filter;
      const apply = () => {
        chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        cards.forEach((card) => card.closest('li')!.toggleAttribute('hidden', key !== 'all' && card.dataset.cat !== key));
      };
      if (document.startViewTransition && !reduced()) document.startViewTransition(apply);
      else apply();
    }),
  );
}

/** 마우스를 따라 카드가 최대 6° 기울고 빛이 따라온다. 터치·움직임 줄이기에서는 동작하지 않는다. */
export function bindTilt(selector: string): void {
  if (reduced()) return;
  document.querySelectorAll<HTMLElement>(selector).forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', `${(x - 0.5) * 12}deg`);
      card.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/** 모달 공통: 닫기 버튼·바깥 클릭으로 닫고, 닫히면 연 버튼으로 포커스를 돌려준다. 반환값으로 연다. */
function wireDialog(dialog: HTMLDialogElement): (opener: HTMLElement) => void {
  let opener: HTMLElement | null = null;
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); }); // 바깥(backdrop) 클릭
  dialog.addEventListener('close', () => opener?.focus());
  return (btn) => { opener = btn; dialog.showModal(); };
}

/** [data-activity=id] 버튼 → <template id="act-id"> 내용을 패널 하나에 채워 연다. */
export function bindActivityPanel(root: HTMLElement): void {
  const dialog = root.querySelector<HTMLDialogElement>('dialog.act-panel')!;
  const body = dialog.querySelector<HTMLElement>('.p-body')!;
  const open = wireDialog(dialog);
  root.querySelectorAll<HTMLElement>('[data-activity]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const tpl = root.querySelector<HTMLTemplateElement>(`#act-${btn.dataset.activity}`);
      if (!tpl) return;
      body.replaceChildren(tpl.content.cloneNode(true));
      dialog.setAttribute('aria-label', body.querySelector('.p-title')?.textContent ?? '활동 상세');
      open(btn);
    }),
  );
}

/** [data-open=i] 버튼 → dialog.lightbox에 i번째 큰 이미지. ←/→(버튼·키)로 넘기고 Esc로 닫는다. */
export function bindGallery(root: HTMLElement): void {
  const dialog = root.querySelector<HTMLDialogElement>('dialog.lightbox');
  if (!dialog) return;
  const items: { src: string; alt: string }[] = JSON.parse(dialog.dataset.items ?? '[]');
  const img = dialog.querySelector('img')!;
  const counter = dialog.querySelector('.lb-count');
  const open = wireDialog(dialog);
  let i = 0;
  const show = (n: number) => {
    i = (n + items.length) % items.length;
    img.src = items[i].src;
    img.alt = items[i].alt;
    if (counter) counter.textContent = `${i + 1} / ${items.length}`;
  };
  root.querySelectorAll<HTMLElement>('[data-open]').forEach((btn) =>
    btn.addEventListener('click', () => { show(Number(btn.dataset.open)); open(btn); }),
  );
  dialog.querySelector('[data-prev]')?.addEventListener('click', () => show(i - 1));
  dialog.querySelector('[data-next]')?.addEventListener('click', () => show(i + 1));
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'ArrowRight') show(i + 1);
  });
}

/** data-copy 값을 클립보드에 넣고 버튼 글자를 2초간 "복사됨"으로 바꾼다. 클립보드를 못 쓰면 아무것도 안 한다(옆의 mailto 링크가 대신한다). */
export function bindCopy(btn: HTMLElement): void {
  const label = btn.querySelector<HTMLElement>('[aria-live]') ?? btn;
  const text = label.textContent;
  let timer = 0;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? '');
    } catch {
      return;
    }
    label.textContent = '복사됨';
    clearTimeout(timer);
    timer = window.setTimeout(() => (label.textContent = text), 2000);
  });
}
