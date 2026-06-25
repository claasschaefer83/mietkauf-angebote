// mietkauf-angebote.de – Mitgliederbereich JS
(function(){
  // ---- Mobile sidebar ----
  var burger=document.querySelector('.burger'),
      sidebar=document.querySelector('.app-sidebar'),
      backdrop=document.querySelector('.app-backdrop');
  function closeSide(){if(sidebar)sidebar.classList.remove('open');if(backdrop)backdrop.classList.remove('show');}
  if(burger&&sidebar){
    burger.addEventListener('click',function(){
      sidebar.classList.toggle('open');
      if(backdrop)backdrop.classList.toggle('show');
    });
  }
  if(backdrop)backdrop.addEventListener('click',closeSide);
  document.querySelectorAll('.app-nav a').forEach(function(a){a.addEventListener('click',closeSide);});

  // ---- Generic modals: [data-open="#id"] opens, [data-close] / backdrop closes ----
  document.querySelectorAll('[data-open]').forEach(function(t){
    t.addEventListener('click',function(e){
      e.preventDefault();
      var sel=t.getAttribute('data-open'),m=document.querySelector(sel);
      if(m){m.classList.add('open');
        // prefill object name if provided
        var obj=t.getAttribute('data-object');
        if(obj){var f=m.querySelector('[data-object-field]');if(f)f.textContent=obj;
          var h=m.querySelector('input[name="objekt"]');if(h)h.value=obj;}
      }
    });
  });
  document.querySelectorAll('.modal').forEach(function(m){
    m.addEventListener('click',function(e){
      if(e.target===m||e.target.matches('[data-close]'))m.classList.remove('open');
    });
  });

  // ---- Premium tool stepper ----
  document.querySelectorAll('[data-stepper]').forEach(function(wrap){
    var steps=wrap.querySelectorAll('[data-step]'),
        inds=wrap.querySelectorAll('.steps-ind .si'),
        i=0;
    function render(){
      steps.forEach(function(s,k){s.style.display=k===i?'block':'none';});
      inds.forEach(function(s,k){s.classList.toggle('active',k===i);s.classList.toggle('done',k<i);});
    }
    wrap.querySelectorAll('[data-next]').forEach(function(b){b.addEventListener('click',function(){
      // very light validation: require filled required inputs in current step
      var cur=steps[i],ok=true;
      cur.querySelectorAll('[required]').forEach(function(inp){if(!inp.value.trim()){ok=false;inp.style.borderColor='#c0392b';}else{inp.style.borderColor='';}});
      if(!ok)return;
      if(i<steps.length-1){i++;render();}
    });});
    wrap.querySelectorAll('[data-prev]').forEach(function(b){b.addEventListener('click',function(){if(i>0){i--;render();}});});
    render();
  });

  // ---- Form submit feedback ----
  document.querySelectorAll('form.app-form').forEach(function(f){
    f.addEventListener('submit',function(e){
      var b=f.querySelector('button[type="submit"]');
      if(b){b.textContent='Wird gesendet …';b.disabled=true;}
    });
  });
})();
