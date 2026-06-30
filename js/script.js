// ==========================================================
// Cristão Barber — script
// Controla o carrossel de fotos da seção "Cortes" (setas)
// ==========================================================

  const track = document.getElementById('galTrack');
  const prev = document.getElementById('galPrev');
  const next = document.getElementById('galNext');
  let pos = 0;
  function step(){
    const item = track.querySelector('.gal-item');
    return item ? item.offsetWidth + 18 : 300;
  }
  function maxPos(){
    return Math.max(0, track.scrollWidth - track.parentElement.offsetWidth);
  }
  next.addEventListener('click', () => {
    pos = Math.min(pos + step(), maxPos());
    track.style.transform = `translateX(-${pos}px)`;
  });
  prev.addEventListener('click', () => {
    pos = Math.max(pos - step(), 0);
    track.style.transform = `translateX(-${pos}px)`;
  });
