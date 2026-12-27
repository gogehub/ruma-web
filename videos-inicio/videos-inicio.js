/* Videos del inicio: carrusel de videos verticales (9:16) con el producto debajo.
   - Tocar el video o el producto lleva a la ficha; el "+" agrega al carrito con la función nativa de Mernet
     (si el producto tiene variantes, abre el selector de variantes de Mernet).
   - Los videos no se descargan hasta que el visitante llega a la sección, y solo se reproducen los que están en pantalla.
   Para cambiar los videos: editar VIDEOS (archivo dentro de videos-inicio/videos/ + link del producto). */
(function () {
  var ETIQUETA = "Videos reales";
  var TITULO_1 = "Miralos funcionar";
  var TITULO_2 = "antes de comprarlos";
  var SUBTITULO = "Grabamos cada producto en nuestro depósito: lo sacamos de la caja, lo probamos y te mostramos cómo funciona de verdad. Tocá el video para ver la ficha completa o sumalo al carrito con el +.";
  /* titulo: nombre corto que se ve completo debajo del video (si se deja vacío, usa el nombre de la ficha) */
  var VIDEOS = [
    { video: "kit-jardin", titulo: "Kit de jardín TOTAL", producto: "kit-jardin-total-pistola-de-riego-regador-giratorio-y-tridente" },
    { video: "reflector-sensor", titulo: "Reflector LED con sensor", producto: "reflector-led-exterior-con-sensor-de-movimiento-30w-o-50w" },
    { video: "velador", titulo: "Velador Imola vintage", producto: "velador-imola-con-lampara-led-filamento-vintage-st64" },
    { video: "llave-impacto", titulo: "Llave de impacto 350 Nm", producto: "llave-de-impacto-inalambrica-350-nm-total-tiwli2035-4" }
  ];
  var DESCUENTO_TRANSFERENCIA = 0.30;

  if (!/^\/?$/.test(location.pathname)) return; // solo en el inicio
  var script = document.currentScript;
  var BASE = (script && script.src.indexOf("/dist/") > -1 ? script.src.split("/dist/")[0] : "https://cdn.jsdelivr.net/gh/gogehub/ruma-web@main") + "/videos-inicio/videos/";

  var CSS = ".rxv{padding:56px 0 60px;background:#fff}" +
    ".rxv__head{text-align:center;max-width:760px;margin:0 auto 28px}" +
    ".rxv__tag{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#d62222;background:#fdecec;border-radius:999px;padding:6px 14px;margin-bottom:14px}" +
    ".rxv__tag i{width:8px;height:8px;border-radius:50%;background:#d62222;animation:rxvp 1.4s infinite}" +
    "@keyframes rxvp{0%{box-shadow:0 0 0 0 rgba(214,34,34,.6)}70%{box-shadow:0 0 0 8px rgba(214,34,34,0)}100%{box-shadow:0 0 0 0 rgba(214,34,34,0)}}" +
    ".rxv__title{font-family:Montserrat,sans-serif!important;font-weight:800!important;text-transform:uppercase;font-size:clamp(1.9rem,3.6vw,3rem)!important;line-height:1.02!important;letter-spacing:-.5px;color:#1a3465!important;margin:0 0 16px!important}" +
    ".rxv__title span{display:block;color:#d62222}" +
    ".rxv__sub{font-size:clamp(.95rem,1.3vw,1.08rem);line-height:1.5;color:#4a5568;margin:0}" +
    ".rxv__track{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 48px)/4);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}" +
    ".rxv__track::-webkit-scrollbar{display:none}" +
    ".rxv__card{scroll-snap-align:start;display:flex;flex-direction:column;gap:10px;min-width:0}" +
    ".rxv__media{position:relative;display:block;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#e9edf3}" +
    ".rxv__media video,.rxv__media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}" +
    ".rxv__snd{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;z-index:2}" +
    ".rxv__prod{display:flex;align-items:center;gap:10px;border:1px solid #e6e8ec;border-radius:12px;padding:8px;background:#fff;min-height:64px}" +
    ".rxv__prod>a{display:flex;align-items:center;gap:10px;min-width:0;flex:1;color:inherit;text-decoration:none}" +
    ".rxv__prod img{width:46px;height:46px;object-fit:cover;border-radius:8px;flex:none}" +
    ".rxv__name{font-size:13.5px;font-weight:600;line-height:1.25}" +
    ".rxv__price{font-weight:700;font-size:15px;margin-top:2px}.rxv__tr{display:block;color:#228E2A;font-size:11.5px;font-weight:600}" +
    ".rxv__add{flex:none;width:38px;height:38px;border-radius:10px!important;padding:0!important;font-size:20px;line-height:1}" +
    ".rxv__ss{flex:none;font-size:11px;color:#888}" +
    "@media(max-width:991.98px){.rxv{padding:40px 0 44px}.rxv__head{margin-bottom:20px}.rxv__track{grid-auto-columns:62%;gap:12px}}";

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
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; v.className = "rxv__vid";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.poster = BASE + item.video + ".webp";
    v.dataset.src = BASE + item.video + ".mp4";
    var snd = el("button", "rxv__snd", "<i class='bi bi-volume-mute-fill'></i>");
    snd.type = "button"; snd.setAttribute("aria-label", "Activar sonido");
    snd.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var activar = v.muted;
      document.querySelectorAll(".rxv__vid").forEach(function (o) { o.muted = true; });
      document.querySelectorAll(".rxv__snd").forEach(function (b) { b.innerHTML = "<i class='bi bi-volume-mute-fill'></i>"; });
      v.muted = !activar;
      if (activar && v.paused) { var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); }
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
      a.querySelector(".rxv__name").textContent = item.titulo || p.nombre;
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
    var head = el("div", "rxv__head", "<span class='rxv__tag'><i></i></span><h2 class='rxv__title'><span></span></h2><p class='rxv__sub'></p>");
    head.querySelector(".rxv__tag").appendChild(document.createTextNode(ETIQUETA));
    var h2 = head.querySelector(".rxv__title"); h2.insertBefore(document.createTextNode(TITULO_1), h2.firstChild);
    h2.querySelector("span").textContent = TITULO_2;
    head.querySelector(".rxv__sub").textContent = SUBTITULO;
    cont.appendChild(head);
    var track = el("div", "rxv__track");
    cont.appendChild(track); sec.appendChild(cont); main.appendChild(sec);

    // 1) Cerca de la sección (1500 px): arma las tarjetas, pide los datos de los productos y las portadas.
    // 2) Cerca de cada video (800 px): empieza a descargarlo.  3) Visible: se reproduce; fuera de pantalla: pausa.
    var cargarVideo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !e.target.src) { e.target.preload = "auto"; e.target.src = e.target.dataset.src; e.target.load(); cargarVideo.unobserve(e.target); }
      });
    }, { rootMargin: "800px 800px" });
    var verVideo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v.src) { v.src = v.dataset.src; }
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        } else { v.pause(); }
      });
    }, { threshold: 0.4 });

    var armado = false;
    new IntersectionObserver(function (es, obs) {
      if (armado || !es.some(function (e) { return e.isIntersecting; })) return;
      armado = true; obs.disconnect();
      VIDEOS.forEach(function (it) { var t = tarjeta(it); track.appendChild(t.card); cargarVideo.observe(t.video); verVideo.observe(t.video); });
    }, { rootMargin: "1500px 0px" }).observe(sec);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})();
