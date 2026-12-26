// Site rule: links to other sites open in a new tab, so visitors stay on alimuratkursun.com.
(function(){
  var ext=function(a){return /^https?:$/.test(a.protocol)&&a.host!==location.host};
  var mark=function(a){if(ext(a)){a.target='_blank';a.rel='noopener noreferrer'}};
  var all=function(){document.querySelectorAll('a[href]').forEach(mark)};
  document.addEventListener('DOMContentLoaded',all);
  // lists drawn by script (publications, talks) are caught on click as well
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)mark(a)},true);
  new MutationObserver(all).observe(document.documentElement,{childList:true,subtree:true});
})();
