/* Videos en la ficha de producto (estilo Voltra): debajo del bloque de compra, un bloque con el video
   vertical en reproducción automática (sin sonido, en bucle) y al lado el beneficio principal y lo que trae.
   Si el producto tiene más de un video, debajo se agrega un carrusel "Miralo funcionar".
   El sonido se activa tocando el botón del video (suena uno solo a la vez).
   Para sumar un producto: agregar su ID de Mernet en FICHAS con los videos (archivos en ficha-videos/videos/). */
(function () {
  var FICHAS = {
    128068: {
      titulo: "Dejá el cerco prolijo en minutos, sin cables",
      texto: "Lo cargás, le ponés la batería y listo: sin alargues ni enchufes cerca. Liviano para trabajar con los brazos en alto y con espada de 46 cm para avanzar rápido.",
      lista: [
        ["Cortacerco TOTAL 20V", "espada de 46 cm."],
        ["2 baterías de 20V", "mientras usás una, cargás la otra."],
        ["Cargador", "para tenerlo listo cuando lo necesites."]
      ],
      cierre: "Todo viene incluido.",
      videos: ["cortacerco-abuelo"],
      carrusel: "Miralo funcionar"
    }
  };

  var b = document.getElementById("btnAddToCart"), id = b && b.getAttribute("data-product-id"), F = FICHAS[id];
  if (!F || document.getElementById("rx-fv")) return;
  var script = document.currentScript;
  var BASE = (script && script.src.indexOf("/dist/") > -1 ? script.src.split("/dist/")[0] : "https://cdn.jsdelivr.net/gh/gogehub/ruma-web@main") + "/ficha-videos/videos/";

  var css = "#rx-fv{margin:36px 0 8px}" +
    ".rx-fv__a{display:grid;grid-template-columns:minmax(0,420px) 1fr;gap:40px;align-items:center;background:#f6f7f9;padding:28px}" +
    ".rx-fv__v{position:relative;aspect-ratio:9/16;background:#111;overflow:hidden}" +
    ".rx-fv__v video{width:100%;height:100%;object-fit:cover;display:block}" +
    ".rx-fv__snd{position:absolute;right:10px;bottom:10px;width:40px;height:40px;border:0;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center}" +
    ".rx-fv__t h2{font-family:Montserrat,sans-serif!important;font-weight:800!important;font-size:clamp(1.6rem,2.6vw,2.3rem)!important;line-height:1.1!important;color:#1a3465!important;margin:0 0 14px!important}" +
    ".rx-fv__t p{font-size:16px;line-height:1.55;color:#333;margin:0 0 16px}" +
    ".rx-fv__t ol{margin:0 0 14px;padding-left:22px}.rx-fv__t li{font-size:15.5px;line-height:1.5;margin-bottom:6px;color:#222}" +
    ".rx-fv__t .rx-fv__c{font-weight:700;color:#d62222;margin:0}" +
    ".rx-fv__h{font-family:Montserrat,sans-serif!important;font-weight:800!important;text-align:center;font-size:clamp(1.4rem,2.2vw,2rem)!important;color:#1a3465!important;margin:40px 0 18px!important}" +
    ".rx-fv__row{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 32px)/3);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory}" +
    ".rx-fv__row .rx-fv__v{scroll-snap-align:start}" +
    "@media(max-width:767px){.rx-fv__a{grid-template-columns:1fr;gap:20px;padding:16px}.rx-fv__v{max-width:420px;margin:0 auto;width:100%}.rx-fv__row{grid-auto-columns:72%}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function vid(n) {
    return '<div class="rx-fv__v"><video muted loop playsinline preload="none" poster="' + BASE + n + '.webp" data-src="' + BASE + n + '.mp4"></video>' +
      '<button type="button" class="rx-fv__snd" aria-label="Activar sonido">🔇</button></div>';
  }
  var h = '<div class="rx-fv__a">' + vid(F.videos[0]) + '<div class="rx-fv__t"><h2>' + F.titulo + '</h2><p>' + F.texto + '</p><ol>';
  F.lista.forEach(function (l) { h += '<li><b>' + l[0] + ':</b> ' + l[1] + '</li>'; });
  h += '</ol><p class="rx-fv__c">' + F.cierre + '</p></div></div>';
  if (F.videos.length > 1) {
    h += '<h2 class="rx-fv__h">' + F.carrusel + '</h2><div class="rx-fv__row">';
    F.videos.slice(1).forEach(function (n) { h += vid(n); });
    h += '</div>';
  }
  var box = document.createElement("section"); box.id = "rx-fv"; box.innerHTML = h;
  var d = document.querySelector(".product-description");
  if (!d) return;
  d.parentNode.insertBefore(box, d);

  var vs = [].slice.call(box.querySelectorAll("video"));
  vs.forEach(function (v) {
    var btn = v.parentNode.querySelector(".rx-fv__snd");
    btn.onclick = function () {
      var on = v.muted;
      vs.forEach(function (o) { o.muted = true; o.parentNode.querySelector(".rx-fv__snd").textContent = "🔇"; });
      v.muted = !on; btn.textContent = on ? "🔊" : "🔇";
      if (on) { v.currentTime = 0; v.play(); }
    };
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (!v.src) v.src = v.getAttribute("data-src"); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { rootMargin: "400px 0px" });
  vs.forEach(function (v) { io.observe(v); });
})();
