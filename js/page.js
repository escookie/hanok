/* 하위 페이지: 스크롤 시 아래에서 올라오는 효과 */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);
    el.style.transitionDelay=(el.dataset.delay||0)+'s';el.classList.add('is-visible')}),{threshold:.12,rootMargin:'0px 0px -10% 0px'});
  document.querySelectorAll('.rv').forEach((el,i)=>{el.classList.add('reveal-up');el.dataset.delay=(i%3)*.1;io.observe(el)});
})();
