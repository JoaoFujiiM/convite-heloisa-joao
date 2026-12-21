/* motor comum: abertura, toque para abrir e revelação ao rolar */
window.convite = function(estilo){
  var capa = document.getElementById('capa'), main = document.getElementById('convite'), botao = document.getElementById('tocar');
  var calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, temGsap = !!window.gsap;
  var entrada, abrindo = false;

  // seletor de versões: só na prévia local, os convidados não veem
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && location.pathname.indexOf('/estilos/') > -1) {
    var n = document.createElement('nav'); n.className = 'seletor'; n.setAttribute('aria-label','Versões');
    n.innerHTML = [1,2,3,4,5].map(function(i){
      return '<a href="v'+i+'.html"'+(location.pathname.endsWith('v'+i+'.html') ? ' aria-current="page"' : '')+'>'+i+'</a>';
    }).join('');
    document.body.appendChild(n);
  }

  function pronto(){
    capa.remove();
    document.body.classList.remove('fechado');
    main.focus({preventScroll:true});
    if (!temGsap || calmo || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.set('main section > *', {autoAlpha:0, y:34});
    ScrollTrigger.batch('main section > *', {start:'top 92%', once:true, onEnter:function(els){
      gsap.to(els, {autoAlpha:1, y:0, duration:1.1, stagger:.12, ease:'expo.out'});
    }});
  }

  var fontes = document.fonts ? document.fonts.ready : Promise.resolve();
  fontes.then(function(){
    if (!temGsap) return;
    if (window.SplitText) gsap.registerPlugin(SplitText);
    entrada = gsap.timeline();
    estilo.entrada(entrada);
    if (calmo) entrada.progress(1);
    window.entrada = entrada;
  });

  botao.addEventListener('click', function(){
    if (abrindo) return;
    if (!temGsap || calmo) { pronto(); return; }
    if (entrada && entrada.progress() < .92) { entrada.progress(1); return; }  // primeiro toque pula a entrada
    abrindo = true;
    var saida = gsap.timeline({onComplete:pronto});
    estilo.abrir(saida);
    window.saida = saida;
  });
};
