// mietkauf-angebote.de – UX JS
(function(){
  // ---- Mobile nav ----
  var t=document.querySelector('.nav-toggle'),n=document.querySelector('.nav');
  if(t&&n){t.addEventListener('click',function(){n.classList.toggle('open');});}
  document.querySelectorAll('.nav a').forEach(function(a){
    a.addEventListener('click',function(){if(n)n.classList.remove('open');});
  });

  // ---- Two-step lead form ----
  document.querySelectorAll('.lead-steps').forEach(function(form){
    var steps=form.querySelectorAll('.lead-step'),
        dots=form.querySelectorAll('.lead-progress .dot'),
        next=form.querySelector('[data-next]'),
        back=form.querySelector('[data-back]'),
        hidden=form.querySelector('input[name="interesse"]');
    function show(i){
      steps.forEach(function(s,k){s.classList.toggle('active',k===i);});
      dots.forEach(function(d,k){d.classList.toggle('active',k<=i);});
    }
    // choice buttons (step 1)
    form.querySelectorAll('.choice').forEach(function(c){
      c.addEventListener('click',function(){
        form.querySelectorAll('.choice').forEach(function(x){x.classList.remove('sel');});
        c.classList.add('sel');
        if(hidden)hidden.value=c.getAttribute('data-value')||c.textContent.trim();
        setTimeout(function(){show(1);var f=form.querySelector('input[name="name"]');if(f)f.focus();},180);
      });
    });
    if(next)next.addEventListener('click',function(){show(1);});
    if(back)back.addEventListener('click',function(){show(0);});
  });

  // ---- Submit guard + state ----
  document.querySelectorAll('form.lead').forEach(function(f){
    f.addEventListener('submit',function(e){
      var ck=f.querySelector('input[name="dsgvo"]');
      if(ck&&!ck.checked){e.preventDefault();alert('Bitte stimmen Sie den Datenschutzbestimmungen zu.');return;}
      var b=f.querySelector('button[type="submit"]');
      if(b){b.textContent='Wird gesendet …';b.disabled=true;}
    });
  });

  // ---- Exit-intent layer (desktop) ----
  var fired=sessionStorage?false:true;
  try{if(sessionStorage.getItem('mk_exit'))fired=true;}catch(e){}
  function showExit(){
    if(fired)return;fired=true;
    try{sessionStorage.setItem('mk_exit','1');}catch(e){}
    var el=document.getElementById('exit-layer');
    if(el)el.classList.add('open');
  }
  document.addEventListener('mouseout',function(e){
    if(e.clientY<=0&&!e.relatedTarget)showExit();
  });
  document.addEventListener('click',function(e){
    if(e.target&&e.target.matches('[data-exit-close]')){
      var el=document.getElementById('exit-layer');if(el)el.classList.remove('open');
    }
  });
})();
