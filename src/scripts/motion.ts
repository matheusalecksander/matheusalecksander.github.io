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

function chapterLW() {
  const section = document.querySelector<HTMLElement>('.chapter-lw');
  if (!section) return;
  const track = section.querySelector<HTMLElement>('.track')!;
  const sky = section.querySelector<SVGElement>('.skyline')!;
  const lane = section.querySelector<HTMLElement>('.lane')!;
  const avatar = section.querySelector<HTMLElement>('.avatar')!;
  const pct = section.querySelector('#pl-pct')!;
  const steps = gsap.utils.toArray<SVGElement>('.chapter-lw .step');
  const panelX = (i: number) => () => -i * window.innerWidth;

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

  const lit = (n: number) => () => steps.forEach((s, i) => s.classList.toggle('on', i <= n));
  const progress = { v: 0 };
  // SVG dentro da trilha transformada: anima atributos em vez de transform CSS
  const gear = section.querySelector('#pl-gear')!;
  const spin = { r: 0 };
  gsap.set('#pl-bar', { attr: { width: 0 } });
  pct.textContent = '0%';

  // A cena anda até o painel 3, para enquanto o pipeline roda, e segue para o 4.
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: 'top top',
      end: () => `+=${window.innerHeight * 6}`,
      scrub: 0.8,
      invalidateOnRefresh: true,
      onUpdate,
    },
  });
  tl.to(track, { x: panelX(1), duration: 1 })
    .to(track, { x: panelX(2), duration: 1 })
    .add('pipeline')
    .call(lit(-1))
    .to('#pl-token', { x: 125, duration: 0.35, ease: 'power1.inOut' }, 'pipeline')
    .call(lit(0), [], 'pipeline')
    .to('#pl-token', { y: 60, scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.25 }, 'pipeline+=0.35')
    .call(lit(1), [], 'pipeline+=0.5')
    .to('#pl-flow', { strokeDashoffset: 0.5, duration: 0.4 }, 'pipeline+=0.5')
    .call(lit(2), [], 'pipeline+=0.7')
    .to('#pl-flow', { strokeDashoffset: 0, duration: 0.4 }, 'pipeline+=0.9')
    .call(lit(3), [], 'pipeline+=1')
    .call(lit(4), [], 'pipeline+=1.3')
    .to(spin, { r: 540, duration: 1.2, onUpdate: () => gear.setAttribute('transform', `rotate(${spin.r} 435 150)`) }, 'pipeline+=1')
    .to('#pl-bar', { attr: { width: 510 }, duration: 1.2 }, 'pipeline+=1')
    .to(progress, { v: 100, duration: 1.2, onUpdate: () => { pct.textContent = `${Math.round(progress.v)}%`; } }, 'pipeline+=1')
    .to('.chapter-lw .pl-row', {
      fill: (_i: number, el: Element) => (el.getAttribute('data-ok') === 'true' ? '#2bc48a' : '#ff5a5f'),
      stagger: 0.1,
      duration: 0.1,
    }, 'pipeline+=1.05')
    .to('#pl-err', { opacity: 1, duration: 0.1 }, 'pipeline+=2.25')
    .to('#pl-err', { x: -375, y: -20, duration: 0.5, ease: 'power1.inOut' }, 'pipeline+=2.35')
    .to(track, { x: panelX(3), duration: 1 }, 'pipeline+=3');
}

function reveals() {
  gsap.set('[data-reveal]', { y: 40, opacity: 0 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 85%',
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08 }),
  });
}
