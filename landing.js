import { mountRoom } from './assets/vendor/room.js';

const host = document.querySelector('#content-wrap');
host.innerHTML = roomPage();
const destinations = { overview: '/console/', quickstart: '/docs/', mobile: '/docs/#mobile', 'developer-api': '/console/', webhooks: '/docs/#webhooks', authentication: '/docs/#authentication', learn: '/docs/#learn' };
host.querySelectorAll('a[data-page]').forEach(link => { link.href = destinations[link.dataset.page] || '/docs/'; link.removeAttribute('data-page'); });
const cleanup = mountRoom(host.querySelector('.developer-room'));
window.addEventListener('pagehide', cleanup, { once: true });
document.dispatchEvent(new CustomEvent('vedoy-page-change', { detail: { page: 'landing' } }));
// Intro content remains readable before the scene and animations are ready.
const room = host.querySelector('.developer-room');
room.style.setProperty('--room-reveal', '1');
const roomStatus = room.querySelector('[data-room-status]');
roomStatus.setAttribute('role', 'status');
roomStatus.setAttribute('aria-live', 'polite');
const updateSceneStatus = () => room.classList.toggle('room-loading', !roomStatus.textContent.toLowerCase().includes('ready'));
updateSceneStatus();
new MutationObserver(updateSceneStatus).observe(roomStatus, { childList: true, characterData: true, subtree: true });
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const jump = target => document.querySelector(target).scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
const mission = document.querySelector('#mission-entry');
const labels = ['CHOOSE YOUR MISSION','PERSONAL PHONE','BUSINESS CONTROL','AI AGENTS','MARITIME EDGE','API COMMAND'];
const swiper = new Swiper('#mission-deck', {
  direction: 'vertical', slidesPerView: 1, speed: reduced ? 0 : 720, grabCursor: true,
  touchReleaseOnEdges: true, resistanceRatio: 0,
  mousewheel: { sensitivity: .62, thresholdDelta: 18, thresholdTime: 420, releaseOnEdges: true },
  keyboard: { enabled: true, onlyInViewport: true },
  on: { slideChange() { mission.dataset.scene = this.activeIndex; document.querySelector('#mission-progress').textContent = String(this.activeIndex + 1).padStart(2, '0'); document.querySelector('#mission-objective').textContent = labels[this.activeIndex] || labels[0]; } }
});
document.querySelector('#enter-core')?.addEventListener('click', () => jump('#content-wrap'));
document.querySelector('#entry-nav-toggle')?.addEventListener('click', () => jump('#workspace-choice'));
document.querySelectorAll('[data-mission]').forEach(button => button.addEventListener('click', () => { const index = ['personal','business','agents','maritime'].indexOf(button.dataset.mission); swiper.slideTo(index + 1); }));
document.querySelectorAll('.api-laptop-row').forEach(button => button.addEventListener('click', () => { document.querySelector('#laptop-response').textContent = JSON.stringify({ status: 'mock', route: button.dataset.apiRoute }, null, 2); }));
document.querySelectorAll('#mission-entry a[data-page]').forEach(link => { link.href = destinations[link.dataset.page] || '/docs/'; });
const hash = location.hash.slice(1).split(/[&?]/)[0];
if (['app-modules','developer-api','credits','dashboard','api-builder','studio'].includes(hash)) location.replace('/console/' + (hash === 'app-modules' ? '#modules' : hash === 'credits' ? '#billing' : ''));
else if (hash && !['overview','landing','room','missions'].includes(hash)) location.replace('/docs/#' + encodeURIComponent(hash));
