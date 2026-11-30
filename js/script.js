(function(){
  var notes={
    controller:"Controller: receives the request, checks it, and returns a clean JSON response. I test these endpoints in Postman.",
    service:"Service: holds the business logic, so rules live in one place and not scattered across endpoints.",
    repository:"Repository: talks to MySQL or Oracle through Hibernate/JPA, using entity mapping and queries."
  };
  var btns=document.querySelectorAll('[data-layer]');
  var note=document.getElementById('layerNote');
  btns.forEach(function(b){
    b.addEventListener('click',function(){
      btns.forEach(function(x){x.setAttribute('aria-pressed','false')});
      b.setAttribute('aria-pressed','true');
      note.textContent=notes[b.dataset.layer];
    });
  });
  var t=document.getElementById('theme'),root=document.documentElement;
  function isDark(){
    var a=root.getAttribute('data-theme');
    if(a)return a==='dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function label(){t.textContent=isDark()?'Light':'Dark'}
  label();
  t.addEventListener('click',function(){
    root.setAttribute('data-theme',isDark()?'light':'dark');
    label();
  });
})();
