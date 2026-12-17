import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Sem preferência por menos movimento: rolagem suave e cenas presas à rolagem.
// Com ela (ou sem JS), a página fica como documento comum, tudo empilhado.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion');
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({ autoRaf: false, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  hero();
  prologue();
  chapterLW();
  chapterHarve();
  chapterRapido();
  reveals();
}

function hero() {
  gsap.from('.hero .line > span', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.12 });
  gsap.from('.hero .kicker, .hero .lead, .hero .actions', { y: 24, opacity: 0, duration: 0.8, delay: 0.4, stagger: 0.1 });
  gsap.from('[data-sticker]', { scale: 0, rotate: 30, duration: 0.7, delay: 0.7, ease: 'back.out(2)', stagger: 0.1 });
  gsap.to('[data-sticker]', {
    yPercent: (i) => -80 - i * 60,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
}

function prologue() {
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.prologue', start: 'top 70%', end: 'center 40%', scrub: 1 } });
  tl.to('#pro-folder', { y: 20, opacity: 0.35, scale: 0.9, transformOrigin: '50% 100%' })
    .from('#pro-screen', { scaleY: 0.05 }, '<')
    .from('#pro-code rect', { scaleX: 0, transformOrigin: '0 50%', stagger: 0.1 });
}

type Hold = { dur: number; build: (tl: gsap.core.Timeline, at: string) => void };

// Capítulo com cena: a seção trava na tela e a trilha anda painel a painel.
// Um "hold" segura a trilha num painel enquanto a animação dele roda.
function sceneChapter(name: string, holds: Record<number, Hold> = {}) {
  const section = document.querySelector<HTMLElement>(`[data-scene="${name}"]`);
  if (!section) return;
  const track = section.querySelector<HTMLElement>('.track')!;
  const sky = section.querySelector<SVGElement>('.skyline')!;
  const lane = section.querySelector<HTMLElement>('.lane')!;
  const avatar = section.querySelector<HTMLElement>('.avatar')!;
  const panels = track.children.length;
  // o card fica logo abaixo da placa, que quebra em mais linhas em telas estreitas
  const sign = section.querySelector<HTMLElement>('.chapter-sign')!;
  new ResizeObserver(() => section.style.setProperty('--sign-h', `${sign.offsetHeight}px`)).observe(sign);
  const panelX = (i: number) => () => -i * window.innerWidth;
  const length = panels - 1 + Object.values(holds).reduce((sum, h) => sum + h.dur, 0);

  let lastX = 0;
  let stopTimer = 0;
  const onUpdate = () => {
    const x = gsap.getProperty(track, 'x') as number;
    gsap.set(sky, { x: x * 0.35 });
    lane.style.backgroundPositionX = `${x * 1.3}px`;
    if (Math.abs(x - lastX) > 0.5) {
      avatar.classList.add('walking');
      avatar.classList.toggle('back', x > lastX);
      clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => avatar.classList.remove('walking'), 140);
    }
    lastX = x;
  };

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: 'top top',
      end: () => `+=${window.innerHeight * length}`,
      scrub: 0.8,
      invalidateOnRefresh: true,
      onUpdate,
    },
  });
  for (let i = 1; i < panels; i++) {
    tl.to(track, { x: panelX(i), duration: 1 });
    const hold = holds[i];
    if (hold) {
      const at = `hold${i}`;
      tl.addLabel(at);
      hold.build(tl, at);
      tl.set({}, {}, `${at}+=${hold.dur}`);
    }
  }
}

function chapterLW() {
  const section = document.querySelector<HTMLElement>('[data-scene="lw"]');
  if (!section) return;
  const pct = section.querySelector('#pl-pct')!;
  const steps = gsap.utils.toArray<SVGElement>('.chapter-lw .step');
  const lit = (n: number) => () => steps.forEach((s, i) => s.classList.toggle('on', i <= n));
  const progress = { v: 0 };
  // SVG dentro da trilha transformada: anima atributos em vez de transform CSS
  const gear = section.querySelector('#pl-gear')!;
  const spin = { r: 0 };
  gsap.set('#pl-bar', { attr: { width: 0 } });
  pct.textContent = '0%';

  sceneChapter('lw', {
    2: {
      dur: 3,
      build: (tl, at) => {
        tl.call(lit(-1), [], at)
          .to('#pl-token', { x: 125, duration: 0.35, ease: 'power1.inOut' }, at)
          .call(lit(0), [], at)
          .to('#pl-token', { y: 60, scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.25 }, `${at}+=0.35`)
          .call(lit(1), [], `${at}+=0.5`)
          .to('#pl-flow', { strokeDashoffset: 0.5, duration: 0.4 }, `${at}+=0.5`)
          .call(lit(2), [], `${at}+=0.7`)
          .to('#pl-flow', { strokeDashoffset: 0, duration: 0.4 }, `${at}+=0.9`)
          .call(lit(3), [], `${at}+=1`)
          .call(lit(4), [], `${at}+=1.3`)
          .to(spin, { r: 540, duration: 1.2, onUpdate: () => gear.setAttribute('transform', `rotate(${spin.r} 435 150)`) }, `${at}+=1`)
          .to('#pl-bar', { attr: { width: 510 }, duration: 1.2 }, `${at}+=1`)
          .to(progress, { v: 100, duration: 1.2, onUpdate: () => { pct.textContent = `${Math.round(progress.v)}%`; } }, `${at}+=1`)
          .to('.chapter-lw .pl-row', {
            fill: (_i: number, el: Element) => (el.getAttribute('data-ok') === 'true' ? '#2bc48a' : '#ff5a5f'),
            stagger: 0.1,
            duration: 0.1,
          }, `${at}+=1.05`)
          .to('#pl-err', { opacity: 1, duration: 0.1 }, `${at}+=2.25`)
          .to('#pl-err', { x: -375, y: -20, duration: 0.5, ease: 'power1.inOut' }, `${at}+=2.35`);
      },
    },
  });
}

function chapterHarve() {
  const section = document.querySelector<HTMLElement>('[data-scene="harve"]');
  if (!section) return;
  const states = gsap.utils.toArray<SVGElement>('.chapter-harve .hb-state');
  const tabs = gsap.utils.toArray<SVGElement>('.chapter-harve .hb-tab rect');
  const bubbles = gsap.utils.toArray<SVGElement>('.chapter-harve .hr-bubble');
  const tabOn = '#2bc48a';
  const tabOff = '#2b5e4c';
  gsap.set(states, { opacity: (i: number) => (i === 0 ? 1 : 0) });
  gsap.set(tabs, { attr: { fill: (i: number) => (i === 0 ? tabOn : tabOff) } });
  gsap.set(bubbles, { opacity: 0, y: 24 });

  sceneChapter('harve', {
    // o quadro troca de módulo enquanto a pessoa rola
    1: {
      dur: 2.4,
      build: (tl, at) => {
        for (let k = 1; k < states.length; k++) {
          const pos = `${at}+=${k * 0.6}`;
          tl.to(states[k - 1], { opacity: 0, duration: 0.15 }, pos)
            .to(states[k], { opacity: 1, duration: 0.15 }, pos)
            .to(tabs[k - 1], { attr: { fill: tabOff }, duration: 0.15 }, pos)
            .to(tabs[k], { attr: { fill: tabOn }, duration: 0.15 }, pos);
        }
      },
    },
    // os comentários do code review aparecem um a um
    2: {
      dur: 1.2,
      build: (tl, at) => {
        tl.to(bubbles, { opacity: 1, y: 0, duration: 0.25, stagger: 0.35, ease: 'back.out(2)' }, at);
      },
    },
  });
}

function chapterRapido() {
  const section = document.querySelector<HTMLElement>('[data-scene="rapido"]');
  if (!section) return;
  const q = (sel: string) => gsap.utils.toArray<SVGElement>(`.chapter-rapido ${sel}`);
  const count = section.querySelector('.rp-count')!;
  const pct = { v: 15 };
  gsap.set(q('.rp-notif'), { opacity: 0, y: 12 });
  gsap.set(q('.rp-node'), { opacity: 0, y: 12 });
  gsap.set(q('.rp-ok'), { opacity: 0, y: 12 });
  gsap.set(q('.rp-laser'), { opacity: 0 });
  count.textContent = '15%';

  sceneChapter('rapido', {
    // pacotes andam na esteira e os status chegam no celular do cliente
    1: {
      dur: 1.6,
      build: (tl, at) => {
        tl.to(q('.rp-boxes'), { x: 120, duration: 1.4 }, at)
          .to(q('.rp-notif'), { opacity: 1, y: 0, duration: 0.25, stagger: 0.4 }, `${at}+=0.2`)
          .to(pct, { v: 80, duration: 1.4, onUpdate: () => { count.textContent = pct.v >= 80 ? '80%+' : `${Math.round(pct.v)}%`; } }, at);
      },
    },
    // as frentes da plataforma se ligam ao centro
    2: {
      dur: 1.2,
      build: (tl, at) => {
        tl.to(q('.rp-link'), { strokeDashoffset: 0, duration: 0.4, stagger: 0.12 }, at)
          .to(q('.rp-node'), { opacity: 1, y: 0, duration: 0.3, stagger: 0.12 }, `${at}+=0.2`);
      },
    },
    // o comprovante entra no scanner e sai aprovado
    3: {
      dur: 1.4,
      build: (tl, at) => {
        tl.to(q('.rp-receipt'), { x: 215, duration: 0.5, ease: 'power1.inOut' }, at)
          .to(q('.rp-laser'), { opacity: 1, duration: 0.05 }, `${at}+=0.5`)
          .to(q('.rp-laser'), { attr: { y: 286 }, duration: 0.4, repeat: 1, yoyo: true }, `${at}+=0.5`)
          .to(q('.rp-laser'), { opacity: 0, duration: 0.05 }, `${at}+=1.3`)
          .to(q('.rp-ok'), { opacity: 1, y: 0, duration: 0.2, ease: 'back.out(2)' }, `${at}+=1.2`);
      },
    },
  });
}

function reveals() {
  gsap.set('[data-reveal]', { y: 40, opacity: 0 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 85%',
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08 }),
  });
}
