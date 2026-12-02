(function(){
  var nav=document.getElementById('nav'),menu=document.getElementById('menu'),
      burger=document.getElementById('burger'),top=document.getElementById('totop');
  function onScroll(){
    var y=window.scrollY;
    nav.classList.toggle('solid',y>40);
    top.classList.toggle('show',y>600);
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  burger.addEventListener('click',function(){
    var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);
  });
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
  top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});

  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
  });},{threshold:.15});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});

  function count(el){
    var end=+el.dataset.count,suf=el.dataset.suffix||'',t0=null;
    (function step(t){t0=t0||t;var p=Math.min((t-t0)/1400,1);
      el.textContent=Math.floor(end*(1-Math.pow(1-p,3)))+suf;
      if(p<1)requestAnimationFrame(step);})(performance.now());
  }
  var co=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){count(e.target);co.unobserve(e.target);}
  });},{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el);});

  var links=[].slice.call(menu.querySelectorAll('a'));
  var so=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id);});}
  });},{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('main section[id]').forEach(function(s){so.observe(s);});

  var hero=document.querySelector('.ph-hero img');
  if(hero&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    window.addEventListener('scroll',function(){if(scrollY<900)hero.style.transform='translateY('+scrollY*.15+'px) scale(1.1)';},{passive:true});
  }
})();
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var hero=document.querySelector('.hero'),bg=document.querySelector('.ph-hero'),cv=document.querySelector('.curve');
  if(hero&&matchMedia('(hover:hover)').matches){
    hero.addEventListener('mousemove',function(e){
      var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
      bg.style.transform='translate('+x*-18+'px,'+y*-12+'px)';
      cv.style.transform='translate('+x*14+'px,'+y*8+'px)';
    });
  }
  var im=document.querySelector('.ph-a img');
  if(im)addEventListener('scroll',function(){
    var r=im.parentNode.getBoundingClientRect();
    if(r.bottom>0&&r.top<innerHeight)im.style.transform='translateY('+(r.top-innerHeight/2)*-.05+'px) scale(1.12)';
  },{passive:true});
})();
