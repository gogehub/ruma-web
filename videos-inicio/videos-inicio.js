/* Videos del inicio: carrusel de videos verticales (9:16) con el producto debajo.
   - Tocar el video o el producto lleva a la ficha; el "+" agrega al carrito con la función nativa de Mernet
     (si el producto tiene variantes, abre el selector de variantes de Mernet).
   - Los videos no se descargan hasta que el visitante llega a la sección, y solo se reproducen los que están en pantalla.
   Para cambiar los videos: editar VIDEOS (archivo dentro de videos-inicio/videos/ + link del producto). */
(function () {
  var TITULO = "Productos en acción";
  var VIDEOS = [
    { video: "kit-jardin", producto: "kit-jardin-total-pistola-de-riego-regador-giratorio-y-tridente" },
    { video: "reflector-sensor", producto: "reflector-led-exterior-con-sensor-de-movimiento-30w-o-50w" },
    { video: "velador", producto: "velador-imola-con-lampara-led-filamento-vintage-st64" },
    { video: "llave-impacto", producto: "llave-de-impacto-inalambrica-350-nm-total-tiwli2035-4" }
  ];
  var DESCUENTO_TRANSFERENCIA = 0.30;

  if (!/^\/?$/.test(location.pathname)) return; // solo en el inicio
  var script = document.currentScript;
  var BASE = (script && script.src.indexOf("/dist/") > -1 ? script.src.split("/dist/")[0] : "https://cdn.jsdelivr.net/gh/gogehub/ruma-web@main") + "/videos-inicio/videos/";

  var CSS = ".rxv{padding:48px 0 56px;background:#fff}.rxv h2{font-weight:700;font-size:1.6rem;margin:0 0 20px}" +
    ".rxv__track{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 48px)/4);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}" +
    ".rxv__track::-webkit-scrollbar{display:none}" +
    ".rxv__card{scroll-snap-align:start;display:flex;flex-direction:column;gap:10px;min-width:0}" +
    ".rxv__media{position:relative;display:block;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#e9edf3}" +
    ".rxv__media video,.rxv__media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}" +
    ".rxv__snd{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;z-index:2}" +
    ".rxv__prod{display:flex;align-items:center;gap:10px;border:1px solid #e6e8ec;border-radius:12px;padding:8px;background:#fff;min-height:64px}" +
    ".rxv__prod>a{display:flex;align-items:center;gap:10px;min-width:0;flex:1;color:inherit;text-decoration:none}" +
    ".rxv__prod img{width:46px;height:46px;object-fit:cover;border-radius:8px;flex:none}" +
    ".rxv__name{font-size:13px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}" +
    ".rxv__price{font-weight:700;font-size:15px;margin-top:2px}.rxv__tr{display:block;color:#228E2A;font-size:11.5px;font-weight:600}" +
    ".rxv__add{flex:none;width:38px;height:38px;border-radius:10px!important;padding:0!important;font-size:20px;line-height:1}" +
    ".rxv__ss{flex:none;font-size:11px;color:#888}" +
    "@media(max-width:991.98px){.rxv{padding:32px 0 40px}.rxv h2{font-size:1.3rem}.rxv__track{grid-auto-columns:62%;gap:12px}}";

  function money(n) { return "$" + Math.round(n).toLocaleString("es-AR"); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function datosProducto(slug) {
    return fetch("/producto/" + slug).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, "text/html");
      var b = d.querySelector("button.add_to_cart[data-product-id]");
      var f = d.querySelector("[data-favorite-toggle][data-product-id]");
      var og = d.querySelector('meta[property="og:image"]');
      var src = b || f;
      if (!src) return null;
      return {
        url: "/producto/" + slug,
        nombre: src.dataset.productName,
        precio: parseFloat(src.dataset.productPrice) || 0,
        imagen: (b && b.dataset.productImage) || (og && og.content) || "",
        boton: b && (!b.disabled || b.dataset.hasVariants === "1") ? b.dataset : null
      };
    }).catch(function () { return null; });
  }

  function tarjeta(item) {
    var card = el("div", "rxv__card");
    var media = el("a", "rxv__media");
    media.href = "/producto/" + item.producto;
    var v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.poster = BASE + item.video + ".jpg";
    v.dataset.src = BASE + item.video + ".mp4";
    var snd = el("button", "rxv__snd", "<i class='bi bi-volume-mute-fill'></i>");
    snd.type = "button"; snd.setAttribute("aria-label", "Activar sonido");
    snd.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      v.muted = !v.muted;
      snd.innerHTML = v.muted ? "<i class='bi bi-volume-mute-fill'></i>" : "<i class='bi bi-volume-up-fill'></i>";
    });
    media.appendChild(v); media.appendChild(snd);
    var prod = el("div", "rxv__prod");
    card.appendChild(media); card.appendChild(prod);

    datosProducto(item.producto).then(function (p) {
      if (!p) { card.remove(); return; }
      var a = el("a", "", (p.imagen ? "<img loading='lazy' alt='' src='" + p.imagen + "'>" : "") +
        "<div style='min-width:0'><div class='rxv__name'></div><div class='rxv__price'>" + money(p.precio) +
        "<span class='rxv__tr'>" + money(p.precio * (1 - DESCUENTO_TRANSFERENCIA)) + " con transferencia</span></div></div>");
      a.href = p.url;
      a.querySelector(".rxv__name").textContent = p.nombre;
      prod.appendChild(a);
      if (p.boton) {
        var add = el("button", "btn btn-primary rxv__add", "+");
        add.type = "button"; add.title = "Agregar al carrito";
        for (var k in p.boton) add.dataset[k] = p.boton[k];
        add.addEventListener("click", function (e) {
          e.preventDefault();
          if (add.dataset.hasVariants === "1" && typeof VariantModal !== "undefined") {
            VariantModal.open(add.dataset.productId, false, add); // selector de variantes nativo de Mernet
          } else if (typeof add_to_cart === "function" && typeof createProductObjectFromButton === "function") {
            add_to_cart(add, createProductObjectFromButton(add));
          } else { location.href = p.url; }
        });
        prod.appendChild(add);
      } else {
        prod.appendChild(el("span", "rxv__ss", "Sin stock"));
      }
    });
    return { card: card, video: v };
  }

  function montar() {
    var main = document.querySelector("main") || document.body;
    var st = el("style"); st.textContent = CSS; document.head.appendChild(st);
    var sec = el("section", "rxv"), cont = el("div", "container");
    cont.appendChild(el("h2", "", TITULO));
    var track = el("div", "rxv__track");
    cont.appendChild(track); sec.appendChild(cont); main.appendChild(sec);
    var vids = [];

    var verVideo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v.src) { v.src = v.dataset.src; }
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        } else { v.pause(); }
      });
    }, { threshold: 0.4 });

    var cargado = false;
    new IntersectionObserver(function (es, obs) {
      if (cargado || !es.some(function (e) { return e.isIntersecting; })) return;
      cargado = true; obs.disconnect();
      VIDEOS.forEach(function (it) { var t = tarjeta(it); track.appendChild(t.card); vids.push(t.video); verVideo.observe(t.video); });
    }, { rootMargin: "400px 0px" }).observe(sec);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})();
