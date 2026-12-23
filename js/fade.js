/* 사진 전환 효과: 객실 카드와 갤러리 라이트박스가 함께 사용합니다 (FADE_MS 값을 키우면 더 천천히 바뀝니다) */
const FADE_MS=450;
function fadeTo(im,src,alt){
 if(im._done)im._done(); // 연속 클릭: 진행 중인 전환을 바로 마무리
 im.alt=alt;
 if(!im.getClientRects().length||matchMedia('(prefers-reduced-motion: reduce)').matches){im.src=src;return}
 const top=im.cloneNode();
 top.removeAttribute('id');top.alt='';top.loading='eager';top.src=src;
 top.style.cssText='position:absolute;left:0;top:0;width:100%;height:'+im.getBoundingClientRect().height+'px;max-height:none;opacity:0;pointer-events:none';
 im.after(top);
 let anims=[];
 const done=()=>{if(im._done!==done)return;im._done=null;im.src=src;
  im.decode().catch(()=>{}).then(()=>{top.remove();anims.forEach(a=>a.cancel())})};
 im._done=done;
 top.decode().catch(()=>{}).then(()=>{
  if(im._done!==done){top.remove();return}
  const opt={duration:FADE_MS,easing:'ease-in-out',fill:'forwards'};
  const a=top.animate([{opacity:0},{opacity:1}],opt);
  anims.push(a);
  // 비율이 다른 사진은 여백에 이전 사진이 남지 않도록 함께 fade out
  if(getComputedStyle(im).objectFit==='contain')anims.push(im.animate([{opacity:1},{opacity:0}],opt));
  a.onfinish=done;
 });
}
