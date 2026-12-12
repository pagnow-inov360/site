/* PagNow · medição e anúncios
   Lê os códigos em window.PAGNOW_TAGS (index.html). Sem código, não carrega nada e não mostra aviso.
   Consentimento (LGPD) pelo Consent Mode v2 do Google: tudo começa negado até a pessoa aceitar. */
(function(){
  var T=window.PAGNOW_TAGS||{},algum=!!(T.ga4||T.ads||T.metaPixel),CH='pagnow_cookies';
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)} window.gtag=gtag;
  function ler(){try{return localStorage.getItem(CH)}catch(e){return null}}
  function gravar(v){try{localStorage.setItem(CH,v)}catch(e){}}
  var escolha=ler(),ok=escolha==='sim';
  gtag('consent','default',{ad_storage:ok?'granted':'denied',ad_user_data:ok?'granted':'denied',ad_personalization:ok?'granted':'denied',analytics_storage:ok?'granted':'denied',wait_for_update:500});
  gtag('set','url_passthrough',true);gtag('set','ads_data_redaction',!ok);

  if(T.ga4||T.ads){
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+(T.ga4||T.ads);document.head.appendChild(s);
    gtag('js',new Date());
    if(T.ga4)gtag('config',T.ga4);
    if(T.ads)gtag('config',T.ads);
  }
  function pixel(){
    if(!T.metaPixel||window.fbq)return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init',T.metaPixel);fbq('track','PageView');
  }
  if(ok)pixel();

  /* eventos: sempre vão para o dataLayer; viram conversão quando há código */
  function evento(nome,dados,rotuloAds,metaEv){
    dados=dados||{};dataLayer.push(Object.assign({event:nome},dados));
    if(T.ga4)gtag('event',nome,dados);
    if(T.ads&&rotuloAds)gtag('event','conversion',{send_to:T.ads+'/'+rotuloAds});
    if(window.fbq&&metaEv)fbq('track',metaEv,dados);
  }
  window.pagnowEvento=evento;
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');if(!a)return;
    if(/wa\.me|whatsapp/.test(a.href))evento('clique_whatsapp',{local:(a.closest('section,header,footer')||{}).id||a.className||'pagina'},T.adsWhats,'Contact');
    else if(a.dataset.plano)evento('escolheu_plano',{plano:a.dataset.plano});
    else if(a.dataset.teste||/app\.pagnow\.com\.br\/teste/.test(a.href))evento('teste_gratis_clique',{local:a.dataset.teste||'link'},T.adsTeste,'StartTrial');
  },true);
  document.addEventListener('submit',function(e){
    if(e.target.id!=='form')return;var f=new FormData(e.target);if(!(f.get('nome')||'').trim())return;
    evento('generate_lead',{plano:f.get('plano')||'',lojas:f.get('lojas')||'',local:f.get('onde')||''},T.adsLead,'Lead');
  },true);

  /* aviso de cookies: só aparece quando existe alguma ferramenta e a pessoa ainda não escolheu */
  if(!algum||escolha)return;
  function mostrar(){
    var css=document.createElement('style');css.textContent=
    '.ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:60;max-width:560px;margin:0 auto;background:#090a0d;color:#e9ebf0;border:1px solid #232630;border-radius:14px;padding:16px 18px;display:flex;gap:14px;align-items:center;font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.35)}'+
    '.ck p{flex:1;margin:0}.ck div{display:flex;gap:8px;flex-shrink:0}.ck button{font:600 14px Inter,system-ui,sans-serif;border-radius:10px;padding:10px 14px;cursor:pointer;border:1px solid #3a3e4a;background:transparent;color:#e9ebf0}'+
    '.ck button.s{background:#FFD60A;border-color:#FFD60A;color:#0b0c0f}.ck button:focus-visible{outline:2px solid #FFD60A;outline-offset:2px}'+
    '@media(max-width:560px){.ck{flex-direction:column;align-items:stretch}.ck div{justify-content:stretch}.ck button{flex:1}}';
    document.head.appendChild(css);
    var d=document.createElement('div');d.className='ck';d.setAttribute('role','dialog');d.setAttribute('aria-label','Aviso de cookies');
    d.innerHTML='<p>Usamos cookies para medir o site e melhorar nossos anúncios. Você escolhe.</p><div><button type="button" class="n">Recusar</button><button type="button" class="s">Aceitar</button></div>';
    document.body.appendChild(d);
    d.querySelector('.s').onclick=function(){gravar('sim');gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});gtag('set','ads_data_redaction',false);pixel();d.remove()};
    d.querySelector('.n').onclick=function(){gravar('nao');d.remove()};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mostrar);else mostrar();
})();
