/* 공통: 헤더 스크롤 효과 + 모바일 메뉴 + 숙소 정보 */
window.SITE={
  addr:'전북 전주시 완산구 은행로 56-1',   // 예) '전북 전주시 완산구 ○○로 00'
  bank:'',   // 예) '농협 000-0000-0000-00 (예금주: 홍길동)'
  tel:'',    // 예) '063-000-0000'
  naver:'https://map.naver.com/p/search/%ED%95%9C%EC%98%A5%EC%88%99%EB%B0%95%EC%B2%B4%ED%97%98%EA%B4%80/place/97130487'
};
(function(){
  const hd=document.getElementById('hd');if(!hd)return;
  const on=()=>hd.classList.toggle('solid',scrollY>60);
  addEventListener('scroll',on,{passive:true});on();
  const b=hd.querySelector('.menu-btn');
  b.addEventListener('click',()=>{const o=hd.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'×':'☰'});
  hd.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{hd.classList.remove('open');b.textContent='☰'}));
})();
