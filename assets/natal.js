/* Dafilgest — Época Festiva 2026/2027 (temporário)
   Liga-se sozinho e desliga-se sozinho: a partir de 4 de janeiro de 2027, às 00h00, não faz nada e o site fica exatamente como antes.
   Inclui: neve leve, faixa no topo, barrete de Natal no logótipo e cartão de boas festas (uma vez por visita).
   Não usa cookies nem rastreio. Para pré-visualizar outra data: endereço?natal=2026-12-24 */
(function(){
  'use strict';
  var D=document, H=D.documentElement, W=window;

  /* ---------- datas (hora local de quem visita) ---------- */
  var INICIO=new Date(2026,11,1,0,0,0);   /* 1 de dezembro de 2026 */
  var FECHO=new Date(2026,11,23,0,0,0);   /* encerrado a partir de 23 de dezembro */
  var FIM=new Date(2027,0,4,0,0,0);       /* 4 de janeiro de 2027: tudo volta ao normal */

  var agora=new Date();
  try{
    var m=/[?&]natal=(\d{4})-(\d{2})-(\d{2})/.exec(location.search);
    if(m) agora=new Date(+m[1],+m[2]-1,+m[3],12,0,0);
  }catch(e){}
  if(agora<INICIO||agora>=FIM) return;

  var FERIAS=agora>=FECHO;
  var REDUZ=W.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MOVEL=W.matchMedia&&matchMedia('(max-width:640px)').matches;
  var ss=function(k,v){ try{ if(v===undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k,v); }catch(e){ return null; } };

  /* ---------- textos ---------- */
  var FAIXA=FERIAS
    ? {l:'Estamos de férias&nbsp;&nbsp;·&nbsp;&nbsp;Regressamos a 4 de janeiro de 2027&nbsp;&nbsp;·&nbsp;&nbsp;Festas Felizes', c:'De férias · Regressamos a 4 de janeiro'}
    : {l:'Festas Felizes&nbsp;&nbsp;·&nbsp;&nbsp;Encerrado de 23 de dezembro a 3 de janeiro&nbsp;&nbsp;·&nbsp;&nbsp;Regressamos a 4 de janeiro', c:'Festas Felizes · Encerrado de 23/12 a 3/1'};
  var CARTAO_DATAS=FERIAS
    ? 'Estamos de férias até 3 de janeiro<br>Regressamos a 4 de janeiro de 2027'
    : 'Encerrado de 23 de dezembro a 3 de janeiro<br>Regressamos a 4 de janeiro de 2027';

  /* ---------- estilos ---------- */
  var OURO='#D9B36A';
  var css=''
  +'html.natal{--nb:32px}'
  +'@media (max-width:640px){html.natal{--nb:30px}}'
  +'.nt-faixa{position:fixed;top:0;left:0;right:0;height:var(--nb);z-index:110;display:flex;align-items:center;justify-content:center;gap:10px;padding:0 14px;background:#08131F;border-bottom:1px solid '+OURO+';color:'+OURO+';font-family:var(--sans,Arial,sans-serif);font-size:12.5px;font-weight:600;letter-spacing:.04em;white-space:nowrap;overflow:hidden}'
  +'.nt-faixa .nt-c{display:none}'
  +'.nt-faixa svg{flex:none}'
  +'@media (max-width:760px){.nt-faixa .nt-l{display:none}.nt-faixa .nt-c{display:inline}.nt-faixa{font-size:12px}}'
  +'html.natal .hd{top:var(--nb)}'
  +'html.natal.book .folha{padding-top:var(--nb)}'
  +'html.natal.book .folha>.fx{min-height:calc(100vh - var(--nb));min-height:calc(100svh - var(--nb))}'
  +'html.natal:not(.book) .livro{padding-top:var(--nb)}'
  +'@media (max-width:900px){html.natal .nav{top:calc(82px + var(--nb))}}'
  +'@media (max-width:640px){html.natal .nav{top:calc(76px + var(--nb))}}'
  /* barrete */
  +'.nt-barrete{position:absolute;left:-13px;top:-15px;width:34px;height:28px;z-index:3;pointer-events:none;transform:rotate(-20deg);transform-origin:60% 80%;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}'
  +'@media (max-width:640px){.nt-barrete{left:-11px;top:-13px;width:28px;height:23px}}'
  /* neve */
  +'.nt-neve{position:fixed;inset:0;z-index:95;pointer-events:none}'
  /* cartão */
  +'.nt-fundo{position:fixed;inset:0;z-index:600;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,8,14,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .6s ease}'
  +'.nt-fundo.nt-on{opacity:1}'
  +'.nt-cartao{position:relative;width:min(440px,100%);background:linear-gradient(160deg,#0E2033 0%,#08131F 100%);border:1px solid '+OURO+';border-radius:6px;padding:7px;box-shadow:0 40px 90px -30px rgba(0,0,0,.85);transform:translateY(18px) scale(.97);transition:transform .8s cubic-bezier(.2,.7,.2,1)}'
  +'.nt-fundo.nt-on .nt-cartao{transform:none}'
  +'.nt-in{border:1px solid rgba(217,179,106,.45);border-radius:3px;padding:34px 30px 30px;text-align:center;position:relative;overflow:hidden}'
  +'.nt-in::before,.nt-in::after{content:"";position:absolute;width:18px;height:18px;border-color:'+OURO+';border-style:solid}'
  +'.nt-in::before{top:8px;left:8px;border-width:1px 0 0 1px}'
  +'.nt-in::after{bottom:8px;right:8px;border-width:0 1px 1px 0}'
  +'.nt-sup{color:'+OURO+';font-family:var(--sans,Arial,sans-serif);font-size:11.5px;font-weight:600;letter-spacing:.32em}'
  +'.nt-ln{width:46px;height:1px;background:'+OURO+';margin:16px auto}'
  +'.nt-floco{color:'+OURO+';display:block;margin:0 auto 4px}'
  +'.nt-tit{color:#F4ECDD;font-family:var(--serif,Georgia,serif);font-style:italic;font-weight:600;font-size:44px;line-height:1.05;margin:0}'
  +'.nt-txt{color:#C3CEDA;font-family:var(--sans,Arial,sans-serif);font-size:15px;line-height:1.7;margin:14px 0 0}'
  +'.nt-dt{color:'+OURO+';font-family:var(--sans,Arial,sans-serif);font-size:13px;font-weight:600;line-height:1.7}'
  +'.nt-bt{margin-top:22px;display:inline-block;cursor:pointer;background:transparent;border:1px solid '+OURO+';color:'+OURO+';font-family:var(--sans,Arial,sans-serif);font-size:12px;font-weight:600;letter-spacing:.22em;padding:12px 26px;border-radius:2px;transition:background .25s,color .25s}'
  +'.nt-bt:hover,.nt-bt:focus-visible{background:'+OURO+';color:#08131F;outline:none}'
  +'.nt-x{position:absolute;top:12px;right:12px;width:34px;height:34px;border:0;background:transparent;color:#8FA0B2;cursor:pointer;font-size:22px;line-height:1;border-radius:50%}'
  +'.nt-x:hover{color:#fff;background:rgba(255,255,255,.08)}'
  +'@media (max-width:480px){.nt-in{padding:30px 20px 26px}.nt-tit{font-size:38px}.nt-txt{font-size:14.5px}}'
  +'@media print{.nt-faixa,.nt-neve,.nt-fundo,.nt-barrete{display:none!important}html.natal .hd{top:0}html.natal.book .folha{padding-top:0}}';

  var st=D.createElement('style'); st.id='natal-css'; st.textContent=css; D.head.appendChild(st);
  H.classList.add('natal');

  var FLOCO='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9.5 3.5 2.5 2 2.5-2M9.5 20.5l2.5-2 2.5 2"/></svg>';
  var BARRETE='<svg class="nt-barrete" viewBox="0 0 34 28" aria-hidden="true" focusable="false">'
    +'<path d="M4 21 C7 9 15 2.5 24 4.5 C27.5 5.3 30 8 31 11.5 C27.5 9.8 24.5 10.6 23 13.5 C22 15.6 22.6 18.5 24.5 21 Z" fill="#C0222C"/>'
    +'<path d="M8 19 C10.5 11 16 6.2 23 6.5" fill="none" stroke="#E2434C" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>'
    +'<path d="M23 13.5 C22 15.6 22.6 18.5 24.5 21 L20 21 C19 17.5 20 14.5 23 13.5 Z" fill="#8E1820" opacity=".55"/>'
    +'<rect x="1.5" y="19.2" width="26" height="6.6" rx="3.3" fill="#F7F3EA"/>'
    +'<circle cx="31" cy="12.5" r="3" fill="#F7F3EA"/></svg>';

  function arranca(){
    /* faixa */
    var fx=D.createElement('div'); fx.className='nt-faixa'; fx.setAttribute('role','note');
    fx.innerHTML=FLOCO+'<span class="nt-l">'+FAIXA.l+'</span><span class="nt-c">'+FAIXA.c+'</span>'+FLOCO;
    D.body.insertBefore(fx,D.body.firstChild);

    /* barrete no logótipo do cabeçalho */
    var br=D.querySelector('.hd .brand');
    if(br) br.insertAdjacentHTML('beforeend',BARRETE);

    neve();
    cartao();
  }

  /* ---------- neve leve ---------- */
  function neve(){
    var cv=D.createElement('canvas'); cv.className='nt-neve'; cv.setAttribute('aria-hidden','true');
    D.body.appendChild(cv);
    var cx=cv.getContext('2d'); if(!cx) return;
    var dpr=Math.min(W.devicePixelRatio||1,2), w=0, h=0, flocos=[];
    function tam(){ w=W.innerWidth; h=W.innerHeight; cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); cv.style.width=w+'px'; cv.style.height=h+'px'; cx.setTransform(dpr,0,0,dpr,0,0); }
    function novo(topo){ var r=Math.random(); return {x:Math.random()*w, y:topo?-6:Math.random()*h, r:0.8+r*2.2, v:0.25+r*0.75, a:Math.random()*6.28, va:0.004+Math.random()*0.012, o:0.45+r*0.45}; }
    tam();
    var n=MOVEL?32:Math.min(85,Math.round(w*h/22000));
    for(var i=0;i<n;i++) flocos.push(novo(false));
    function desenha(){
      cx.clearRect(0,0,w,h);
      for(var i=0;i<flocos.length;i++){
        var f=flocos[i];
        cx.beginPath(); cx.arc(f.x,f.y,f.r,0,6.2832);
        cx.fillStyle='rgba(255,255,255,'+f.o+')'; cx.fill();
        cx.lineWidth=0.6; cx.strokeStyle='rgba(110,150,185,'+(f.o*0.45)+')'; cx.stroke();
      }
    }
    W.addEventListener('resize',function(){ tam(); if(REDUZ) desenha(); });
    if(REDUZ){ desenha(); return; }
    var ult=0;
    (function passo(t){
      requestAnimationFrame(passo);
      if(D.hidden) { ult=t; return; }
      var dt=ult?Math.min((t-ult)/16.7,3):1; ult=t;
      for(var i=0;i<flocos.length;i++){
        var f=flocos[i]; f.a+=f.va*dt; f.y+=f.v*dt; f.x+=Math.sin(f.a)*0.35*dt;
        if(f.y>h+6||f.x<-10||f.x>w+10){ flocos[i]=novo(true); }
      }
      desenha();
    })(0);
  }

  /* ---------- cartão de boas festas (uma vez por visita) ---------- */
  function cartao(){
    if(ss('dfg-natal')==='1') return;
    ss('dfg-natal','1');
    var comIntro=!!D.getElementById('intro');
    setTimeout(function(){
      var ant=D.activeElement;
      var fd=D.createElement('div'); fd.className='nt-fundo';
      fd.innerHTML='<div class="nt-cartao" role="dialog" aria-modal="true" aria-labelledby="nt-tit">'
        +'<button type="button" class="nt-x" aria-label="Fechar">&times;</button>'
        +'<div class="nt-in">'
        +'<div class="nt-sup">DAFILGEST · 2026</div>'
        +'<div class="nt-ln"></div>'
        +'<span class="nt-floco">'+FLOCO.replace('width="14" height="14"','width="22" height="22"')+'</span>'
        +'<h2 class="nt-tit" id="nt-tit">Festas Felizes</h2>'
        +'<p class="nt-txt">Obrigado pela confiança que nos dedicou ao longo deste ano. Votos de um Natal sereno, junto de quem mais estima, e de um 2027 próspero.</p>'
        +'<div class="nt-ln"></div>'
        +'<div class="nt-dt">'+CARTAO_DATAS+'</div>'
        +'<button type="button" class="nt-bt">ENTRAR NO SITE</button>'
        +'</div></div>';
      D.body.appendChild(fd);
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ fd.classList.add('nt-on'); }); });
      var bt=fd.querySelector('.nt-bt'); try{ bt.focus({preventScroll:true}); }catch(e){ bt.focus(); }
      var fechado=false;
      function fecha(){
        if(fechado) return; fechado=true;
        fd.classList.remove('nt-on'); D.removeEventListener('keydown',tecla,true);
        setTimeout(function(){ fd.remove(); },REDUZ?0:600);
        if(ant&&ant.focus) try{ ant.focus({preventScroll:true}); }catch(e){}
      }
      function tecla(e){
        if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); fecha(); return; }
        if(e.key==='Tab'){ var x=fd.querySelector('.nt-x'); if(D.activeElement===bt&&!e.shiftKey){ e.preventDefault(); x.focus(); } else if(D.activeElement===x&&e.shiftKey){ e.preventDefault(); bt.focus(); } }
        else if(['ArrowLeft','ArrowRight','PageUp','PageDown',' ','Home','End'].indexOf(e.key)>=0){ e.stopPropagation(); }
      }
      D.addEventListener('keydown',tecla,true);
      bt.addEventListener('click',fecha);
      fd.querySelector('.nt-x').addEventListener('click',fecha);
      fd.addEventListener('click',function(e){ if(e.target===fd) fecha(); });
    }, comIntro?2900:700);
  }

  if(D.readyState==='loading') D.addEventListener('DOMContentLoaded',arranca); else arranca();
})();
