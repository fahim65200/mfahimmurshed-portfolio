(function(){
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('nav.links');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* full-size image viewer for certificates and media screenshots */
(function(){
  var overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(overlay);
  var img = overlay.querySelector('img');

  function open(src, alt){
    img.src = src;
    img.alt = alt || '';
    overlay.classList.add('open');
  }
  function close(){
    overlay.classList.remove('open');
    img.src = '';
  }
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });

  document.querySelectorAll('[data-lightbox]').forEach(function(el){
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    var activate = function(e){
      e.preventDefault();
      open(el.getAttribute('data-lightbox'), el.getAttribute('data-lightbox-alt'));
    };
    el.addEventListener('click', activate);
    el.addEventListener('keydown', function(e){
      if (e.key === 'Enter' || e.key === ' ') activate(e);
    });
  });
})();
