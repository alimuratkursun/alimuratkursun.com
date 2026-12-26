// Site rule: links to other sites open in a new tab, so visitors stay on alimuratkursun.com.
(function(){
  var ext=function(a){return /^https?:$/.test(a.protocol)&&a.host!==location.host};
  var mark=function(a){if(ext(a)){a.target='_blank';a.rel='noopener noreferrer'}};
  var all=function(){document.querySelectorAll('a[href]').forEach(mark)};
  document.addEventListener('DOMContentLoaded',all);
  // lists drawn by script (publications, talks) are caught on click as well
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)mark(a)},true);
  // Site rule: links within the same page scroll there without adding #… to the address
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
    if(a.origin!==location.origin||a.pathname!==location.pathname||a.closest('.body sup, .notes'))return;
    var id=a.hash.slice(1),t=id&&id!=='top'?document.getElementById(id):null;if(id&&id!=='top'&&!t)return;
    e.preventDefault();var smooth=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(t)t.scrollIntoView({behavior:smooth?'smooth':'auto'});else window.scrollTo({top:0,behavior:smooth?'smooth':'auto'});
    var h=document.getElementById('hdr');if(h&&h.classList.contains('open')){h.classList.remove('open');var g=document.getElementById('tog');if(g)g.setAttribute('aria-expanded','false')}
  });
  new MutationObserver(all).observe(document.documentElement,{childList:true,subtree:true});
})();
