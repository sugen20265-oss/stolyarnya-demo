
(function(){
  'use strict';
  var root=document.documentElement;

  /* palette switcher */
  var themes=(root.dataset.themes||'').split(',').filter(Boolean);
  var toggle=document.querySelector('.theme-toggle');
  if(toggle&&themes.length>1){
    var idx=Math.max(0,themes.indexOf(root.dataset.theme));
    toggle.addEventListener('click',function(){
      idx=(idx+1)%themes.length;
      root.dataset.theme=themes[idx];
      toggle.setAttribute('aria-label','Сменить палитру: '+themes[idx]);
    });
  }

  /* mobile nav */
  var header=document.querySelector('.site-header');
  var burger=document.querySelector('.burger');
  if(burger&&header){
    burger.addEventListener('click',function(){
      var open=header.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded',open?'true':'false');
    });
    header.addEventListener('click',function(e){
      if(e.target.closest('.nav a')){header.classList.remove('nav-open');
        burger.setAttribute('aria-expanded','false');}
    });
  }

  /* before/after sliders */
  document.querySelectorAll('.ba').forEach(function(ba){
    var range=ba.querySelector('.ba-range');
    if(!range)return;
    var sync=function(){ba.style.setProperty('--reveal',range.value+'%');};
    range.addEventListener('input',sync);
    sync();
  });

  /* reveal on scroll */
  var items=document.querySelectorAll('[data-reveal]');
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){en.target.classList.add('is-in');io.unobserve(en.target);}
      });
    },{rootMargin:'0px 0px -8% 0px',threshold:.12});
    items.forEach(function(el){io.observe(el);});
  }else{
    items.forEach(function(el){el.classList.add('is-in');});
  }
})();
