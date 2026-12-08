const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.look-card')];
filters.forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.filter;
  filters.forEach(item=>{const active=item===button;item.classList.toggle('is-active',active);item.setAttribute('aria-pressed',String(active));});
  cards.forEach(card=>{card.hidden=key!=='all'&&card.dataset.kind!==key;});
}));
document.querySelectorAll('.ask').forEach(button=>button.addEventListener('click',()=>{
  const look=button.dataset.look;
  const text=`Oi! Vim pela vitrine da Renah e queria consultar ${look}. Vocês podem me dizer quais cores e tamanhos estão disponíveis? Posso enviar as medidas de uma peça que veste bem.`;
  window.open(`https://wa.me/5582999581352?text=${encodeURIComponent(text)}`,'_blank','noopener');
}));
const menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('.site-header').classList.toggle('menu-open',open);});
