/* Ficha de producto (estilo Voltra, sin sus puntos débiles):
   1) Celular: primera pantalla más corta (foto cuadrada sin bandas blancas, sin el ícono de play sobre la foto y título más chico).
   2) Barra fija de compra (celular y computadora): aparece cuando el botón "Agregar al carrito" sale de la pantalla.
      Usa el botón nativo de Mernet; si el producto tiene variantes, lleva al selector.
   3) Por producto (FICHAS, por ID de Mernet): bloque de video con el beneficio y lo que trae, "Cómo se usa",
      preguntas frecuentes y "Completá tu compra" con productos relacionados (agregar al carrito sin salir de la ficha).
   Videos: archivos en ficha/videos/ (mp4 540x960 con sonido + portada webp). */
(function () {
  if (location.pathname.indexOf("/producto/") !== 0) return;

  var FICHAS = {
    128068: {
      titulo: "Dejá el cerco prolijo en minutos, sin cables",
      texto: "Le ponés la batería y listo: sin alargues ni enchufes cerca. Es liviano para trabajar con los brazos en alto, y la espada de 46 cm te deja emparejar el ligustro de una pasada.",
      trae: [
        ["Cortacerco TOTAL 20V", "con espada de 46 cm."],
        ["2 baterías de 20V", "mientras usás una, cargás la otra."],
        ["Cargador", "para tenerlo listo cuando lo necesites."]
      ],
      cierre: "Todo viene incluido en la caja.",
      videos: ["cortacerco-abuelo", "cortacerco-prolijo"],
      pasos: [
        "Cargá las baterías con el cargador incluido.",
        "Colocá la batería en el mango hasta que haga clic.",
        "Agarralo con las dos manos y apretá el gatillo con el seguro liberado.",
        "Pasalo de abajo hacia arriba por los costados del cerco y terminá emparejando la parte de arriba."
      ],
      faq: [
        ["¿Viene con batería y cargador?", "Sí. Es el kit completo: trae 2 baterías de 20V y el cargador, listo para usar."],
        ["¿Qué largo de corte tiene?", "La espada mide 46 cm (18 pulgadas), ideal para cercos de ligustro, arbustos y setos."],
        ["¿Sirven las baterías para otras herramientas?", "Sí. Son baterías TOTAL de 20V y sirven para toda la línea inalámbrica TOTAL 20V: soplador, bordeadora, taladros y más, que podés comprar sin batería."],
        ["¿Es pesado?", "No. Al no tener motor a nafta ni cable, es liviano y se maneja cómodo con las dos manos, incluso con los brazos en alto."],
        ["¿Cuándo me llega?", "En AMBA, si comprás antes de las 12, te llega hoy antes de las 22 h. Al interior lo despachamos por Andreani. También podés retirarlo sin costo en nuestro depósito de Villa Maipú."],
        ["¿Tiene garantía?", "Sí. En el carrito podés sumar la Garantía Extendida de 24 meses: si falla por un defecto propio, te lo cambiamos sin complicaciones."]
      ],
      completa: {
        titulo: "Completá tu compra",
        nota: "Las herramientas TOTAL 20V sin batería funcionan con las baterías de este kit.",
        productos: [
          "bordeadora-inalambrica-20v-corte-30-cm-total-industrial-tgtli20018-sin-bateria",
          "soplador-inalambrico-20v-velocidad-variable-total-tabli20028-sin-bateria",
          "tijera-de-podar-220-mm-total-industrial",
          "pala-de-mano-para-jardin-total",
          "tridente-de-mano-para-jardin-total",
          "regador-oscilante-para-jardin-dyllu"
        ]
      }
    }
  };
  var DESCUENTO_TRANSFERENCIA = 0.30;
  var TODAS = false; // barra fija y primera pantalla del celular en todas las fichas

  var script = document.currentScript;
  var BASE = (script && script.src.indexOf("/dist/") > -1 ? script.src.split("/dist/")[0] : "https://cdn.jsdelivr.net/gh/gogehub/ruma-web@main") + "/ficha/videos/";

  var CSS =
    /* 1) primera pantalla en celular */
    "@media(max-width:991.98px){" +
    ".product-swiper-mobile .swiper,.product-swiper-mobile .swiper-wrapper,.product-swiper-mobile .swiper-slide{height:auto!important}" +
    ".product-swiper-mobile .swiper-slide{aspect-ratio:1/1;overflow:hidden}" +
    ".product-swiper-mobile .swiper-slide>img{width:100%!important;height:100%!important;object-fit:cover}" +
    ".product-swiper-mobile .swiper-slide>video{height:100%!important}" +
    ".product-swiper-mobile .video-shortcut-badge{display:none!important}" +
    "body .product-info-mobile h1.fs-5{font-size:19px!important;line-height:1.3!important;margin-bottom:2px!important}" +
    ".product-info-mobile{margin-top:4px!important}" +
    "}" +
    /* 2) barra fija */
    ".rxb{position:fixed;left:0;right:0;bottom:0;z-index:1035;background:#fff;box-shadow:0 -4px 18px rgba(0,0,0,.12);transform:translateY(110%);transition:transform .25s ease;padding:10px 0;padding-bottom:calc(10px + env(safe-area-inset-bottom))}" +
    ".rxb.on{transform:none}" +
    ".rxb__in{display:flex;align-items:center;gap:12px}" +
    ".rxb img{width:48px;height:48px;object-fit:cover;flex:none}" +
    ".rxb__t{flex:1;min-width:0}.rxb__n{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".rxb__p{font-size:15px;font-weight:700}.rxb__p span{color:#228E2A;font-size:12.5px;font-weight:600;margin-left:6px}" +
    ".rxb__btn{flex:none;padding:12px 22px!important;font-weight:600!important;white-space:nowrap}" +
    "@media(max-width:575.98px){.rxb img{display:none}.rxb__n{font-size:12.5px}.rxb__btn{padding:12px 16px!important}}" +
    /* 3) bloque de la ficha */
    ".rxf{margin:34px 0 10px}" +
    ".rxf__hero{display:grid;grid-template-columns:minmax(0,560px) 1fr;gap:44px;align-items:center}" +
    ".rxf__vids{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:12px}" +
    ".rxf__media{position:relative;aspect-ratio:9/16;background:#e9edf3;overflow:hidden}" +
    ".rxf__media video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}" +
    ".rxf__snd{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.5);color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;z-index:2}" +
    ".rxf__tag{display:inline-block;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#d62222;margin-bottom:10px}" +
    ".rxf h2{font-family:Montserrat,sans-serif!important;font-weight:800!important;font-size:clamp(1.6rem,2.6vw,2.3rem)!important;line-height:1.1!important;color:#1a3465!important;margin:0 0 14px!important}" +
    ".rxf p{font-size:16px;line-height:1.55;color:#333}" +
    ".rxf ol{padding-left:22px;margin:16px 0}.rxf ol li{margin:7px 0;font-size:15.5px;line-height:1.45}" +
    ".rxf__cierre{font-weight:700;margin:10px 0 18px}" +
    ".rxf__cta{padding:13px 28px!important;font-weight:600!important}" +
    ".rxf__sec{margin-top:44px}" +
    ".rxf__sec h3{font-family:Montserrat,sans-serif!important;font-weight:800!important;font-size:1.45rem!important;color:#1a3465!important;margin:0 0 16px!important}" +
    ".rxf__pasos{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;list-style:none;padding:0!important;margin:0!important;counter-reset:p}" +
    ".rxf__pasos li{counter-increment:p;border:1px solid #e6e8ec;padding:16px!important;margin:0!important;background:#fff}" +
    ".rxf__pasos li:before{content:counter(p);display:flex;align-items:center;justify-content:center;width:30px;height:30px;background:#1a3465;color:#fff;font-weight:700;margin-bottom:10px}" +
    ".rxf details{border-bottom:1px solid #e6e8ec}.rxf details:first-of-type{border-top:1px solid #e6e8ec}" +
    ".rxf summary{list-style:none;cursor:pointer;padding:15px 34px 15px 0;font-weight:600;font-size:16px;position:relative}" +
    ".rxf summary::-webkit-details-marker{display:none}" +
    ".rxf summary:after{content:'+';position:absolute;right:6px;top:10px;font-size:24px;font-weight:400;color:#1a3465}" +
    ".rxf details[open] summary:after{content:'–'}" +
    ".rxf details p{margin:0 0 16px;color:#444}" +
    "@media(max-width:991.98px){.rxf__hero{grid-template-columns:1fr;gap:22px}.rxf__vids{gap:8px}.rxf__pasos{grid-template-columns:1fr 1fr}}" +
    /* 4) completá tu compra */
    ".rxc{margin:16px 0 4px;padding:14px;border:2px solid #1a3465;background:#fff}" +
    ".rxc__h{font-weight:800;font-size:16px;color:#1a3465;margin-bottom:2px}.rxc__nota{font-size:13px;color:#555;margin-bottom:10px}" +
    ".rxc__i{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #eee}" +
    ".rxc__i img{width:56px;height:56px;object-fit:cover;flex:none}" +
    ".rxc__i .n{flex:1;min-width:0;font-size:13.5px;line-height:1.3}.rxc__i .n a{color:inherit;text-decoration:none;font-weight:600}" +
    ".rxc__i .n b{display:block;font-size:14.5px;margin-top:2px}" +
    ".rxc__i button{flex:none;font-size:13px!important;padding:7px 12px!important;white-space:nowrap}" +
    ".rxc__i button.ok{background:#228E2A!important;border-color:#228E2A!important}";

  function money(n) { return "$" + Math.round(n).toLocaleString("es-AR"); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function txt(e, t) { e.textContent = t; return e; }

  function abrirCarrito() {
    var d = document.getElementById("cartDrawer");
    if (d && window.bootstrap) {
      bootstrap.Offcanvas.getOrCreateInstance(d).show();
      var c = d.querySelector("#cartContentContainer");
      if (c && window.fetchCartContent) fetchCartContent(c);
    }
  }

  /* ---------- 2) barra fija ---------- */
  function barra(btn) {
    var ds = btn.dataset, precio = parseFloat(ds.productPrice) || 0;
    var b = el("div", "rxb", "<div class='container rxb__in'><img alt=''><div class='rxb__t'><div class='rxb__n'></div><div class='rxb__p'></div></div><button type='button' class='btn btn-primary rxb__btn'>Agregar al carrito</button></div>");
    if (ds.productImage) b.querySelector("img").src = ds.productImage; else b.querySelector("img").remove();
    txt(b.querySelector(".rxb__n"), ds.productName || document.title.split(" |")[0]);
    var p = b.querySelector(".rxb__p");
    if (precio) { p.appendChild(document.createTextNode(money(precio))); p.appendChild(txt(el("span"), money(precio * (1 - DESCUENTO_TRANSFERENCIA)) + " con transferencia")); }
    document.body.appendChild(b);
    var fila = btn.closest(".product-buy-row") || btn;
    b.querySelector("button").addEventListener("click", function () {
      var variantes = document.getElementById("variantSelectors");
      if (btn.disabled || (variantes && !document.querySelector(".variant-option.selected"))) {
        (variantes || fila).scrollIntoView({ behavior: "smooth", block: "center" });
      } else { btn.click(); }
    });
    // visible solo cuando el botón original no está en pantalla
    new IntersectionObserver(function (es) {
      var e = es[0];
      b.classList.toggle("on", !e.isIntersecting);
    }, { threshold: 0 }).observe(btn);
  }

  /* ---------- 4) completá tu compra ---------- */
  function datosProducto(slug) {
    return fetch("/producto/" + slug).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, "text/html");
      var b = d.querySelector("#btnAddToCart[data-product-id]");
      if (!b || b.disabled) return null; // sin stock: no se ofrece
      var vs = d.getElementById("variantSelectors"), variante = "";
      if (vs) {
        var ok = JSON.parse(vs.getAttribute("data-variants") || "[]").filter(function (v) { return v.in_stock; });
        if (!ok.length) return null;
        variante = ok[0].id;
      }
      return { slug: slug, id: b.dataset.productId, nombre: b.dataset.productName, precio: parseFloat(b.dataset.productPrice) || 0, imagen: b.dataset.productImage || "", variante: variante };
    }).catch(function () { return null; });
  }

  function completa(cfg, ancla) {
    Promise.all(cfg.productos.map(datosProducto)).then(function (ps) {
      ps = ps.filter(Boolean).slice(0, cfg.max || 4); // los que no tienen stock se saltean
      if (!ps.length) return;
      var box = el("div", "rxc");
      box.appendChild(txt(el("div", "rxc__h"), cfg.titulo || "Completá tu compra"));
      if (cfg.nota) box.appendChild(txt(el("div", "rxc__nota"), cfg.nota));
      ps.forEach(function (p) {
        var i = el("div", "rxc__i", "<a><img loading='lazy' alt=''></a><div class='n'><a></a><b></b></div><button type='button' class='btn btn-outline-primary'>+ Agregar</button>");
        i.querySelectorAll("a").forEach(function (a) { a.href = "/producto/" + p.slug; });
        if (p.imagen) i.querySelector("img").src = p.imagen; else i.querySelector("img").remove();
        txt(i.querySelector(".n a"), p.nombre);
        txt(i.querySelector(".n b"), money(p.precio));
        var bt = i.querySelector("button");
        bt.addEventListener("click", function () {
          if (bt.disabled) return;
          bt.disabled = true;
          var fd = new FormData();
          fd.append("productId", p.id); fd.append("quantity", 1); fd.append("variantId", p.variante || "");
          fetch("/ajax/cart/add_product", { method: "POST", body: fd }).then(function (r) { return r.json(); })
            .then(function () { bt.textContent = "✓ Agregado"; bt.classList.add("ok"); abrirCarrito(); })
            .catch(function () { bt.disabled = false; });
        });
        box.appendChild(i);
      });
      ancla.parentNode.insertBefore(box, ancla);
    });
  }

  /* ---------- 3) bloque de la ficha ---------- */
  function videoConSonido(nombre) {
    var m = el("div", "rxf__media");
    var v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.poster = BASE + nombre + ".webp";
    var snd = el("button", "rxf__snd", "<i class='bi bi-volume-mute-fill'></i>");
    snd.type = "button"; snd.setAttribute("aria-label", "Activar sonido");
    function sonido() {
      var activar = v.muted;
      document.querySelectorAll(".rxf__media video").forEach(function (o) { o.muted = true; });
      document.querySelectorAll(".rxf__snd").forEach(function (b) { b.innerHTML = "<i class='bi bi-volume-mute-fill'></i>"; });
      v.muted = !activar;
      if (!v.muted && v.paused) { var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); }
      snd.innerHTML = v.muted ? "<i class='bi bi-volume-mute-fill'></i>" : "<i class='bi bi-volume-up-fill'></i>";
    }
    snd.addEventListener("click", function (e) { e.stopPropagation(); sonido(); });
    v.addEventListener("click", sonido);
    m.appendChild(v); m.appendChild(snd);
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          if (!v.src) { v.preload = "auto"; v.src = BASE + nombre + ".mp4"; }
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        } else { v.pause(); }
      });
    }, { threshold: 0.35 }).observe(m);
    return m;
  }

  function ficha(F, btn) {
    var desc = document.querySelector(".product-description");
    if (!desc) return;
    var s = el("section", "rxf");
    var vids = F.videos || (F.video ? [F.video] : []);
    if (vids.length) {
      var hero = el("div", "rxf__hero");
      var fila = el("div", "rxf__vids"); // videos uno al lado del otro, fijos (sin deslizar)
      fila.style.setProperty("--n", Math.min(vids.length, 3));
      vids.slice(0, 3).forEach(function (n) { fila.appendChild(videoConSonido(n)); });
      hero.appendChild(fila);
      var t = el("div", "rxf__txt");
      t.appendChild(txt(el("span", "rxf__tag"), "Miralo funcionar"));
      t.appendChild(txt(el("h2"), F.titulo));
      if (F.texto) t.appendChild(txt(el("p"), F.texto));
      if (F.trae && F.trae.length) {
        var ol = el("ol");
        F.trae.forEach(function (x) { var li = el("li"); li.appendChild(txt(el("b"), x[0] + ": ")); li.appendChild(document.createTextNode(x[1])); ol.appendChild(li); });
        t.appendChild(ol);
      }
      if (F.cierre) t.appendChild(txt(el("p", "rxf__cierre"), F.cierre));
      var cta = txt(el("button", "btn btn-primary rxf__cta"), "Lo quiero");
      cta.type = "button";
      cta.addEventListener("click", function () { (btn.closest(".product-buy-row") || btn).scrollIntoView({ behavior: "smooth", block: "center" }); });
      t.appendChild(cta);
      hero.appendChild(t);
      s.appendChild(hero);
    }
    if (F.pasos && F.pasos.length) {
      var sp = el("div", "rxf__sec");
      sp.appendChild(txt(el("h3"), "¿Cómo se usa?"));
      var ul = el("ol", "rxf__pasos");
      F.pasos.forEach(function (x) { ul.appendChild(txt(el("li"), x)); });
      sp.appendChild(ul); s.appendChild(sp);
    }
    if (F.faq && F.faq.length) {
      var sf = el("div", "rxf__sec");
      sf.appendChild(txt(el("h3"), "Preguntas frecuentes"));
      F.faq.forEach(function (q) {
        var d = el("details"); d.appendChild(txt(el("summary"), q[0])); d.appendChild(txt(el("p"), q[1])); sf.appendChild(d);
      });
      s.appendChild(sf);
    }
    desc.parentNode.insertBefore(s, desc);
  }

  function montar() {
    var btn = document.getElementById("btnAddToCart");
    if (!btn) return;
    var F = FICHAS[btn.dataset.productId];
    // Por ahora solo en los productos cargados en FICHAS (prueba en el cortacerco). Para todas las fichas: TODAS = true.
    if (!F && !TODAS) return;
    var st = el("style"); st.textContent = CSS; document.head.appendChild(st);
    barra(btn);
    if (!F) return;
    ficha(F, btn);
    if (F.completa && !document.querySelector(".rx-xs")) {
      var g = document.querySelector(".product-info-mobile .product-guarantees") || document.querySelector(".product-guarantees");
      if (g) completa(F.completa, g);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})();
