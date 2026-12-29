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
      etiqueta: "Miralo funcionar",
      titulo: "Ese cerco que venís postergando, listo en un rato",
      texto: "Sin alargues, sin enchufes cerca y sin pasarte la tarde con la tijera de podar. Le ponés la batería y en un rato tenés el frente prolijo.",
      trae: [
        ["Cortacerco TOTAL 20V", "con espada de 46 cm."],
        ["2 baterías de 20V", "mientras usás una, cargás la otra."],
        ["Cargador", "para tenerlo listo cuando lo necesites."]
      ],
      cierre: "Todo viene incluido en la caja.",
      videos: ["cortacerco-abuelo", "cortacerco-prolijo"],
      antesDespues: { titulo: "Así queda tu cerco", antes: "cortacerco-antes", despues: "cortacerco-despues" },
      beneficios: [
        ["unplug", "Sin cables ni alargues", "Llegás a cualquier punto del jardín. No hay cable que se enganche ni que cortes sin querer."],
        ["shield-check", "Seguro de usar", "Se agarra con las dos manos, tiene protector para la mano y se detiene apenas soltás el gatillo."],
        ["timer", "Lo terminás en minutos", "La cuchilla corta de una pasada. Lo que te llevaba una mañana con la tijera, lo hacés en un rato."],
        ["battery-charging", "No te quedás a mitad de camino", "Vienen dos baterías: mientras usás una, cargás la otra."]
      ],
      pasos: [
        ["battery-charging", "Cargá la batería", "Enchufá el cargador incluido y dejala cargar."],
        ["zap", "Colocala en el mango", "Empujala hasta que haga clic. No hace falta nada más."],
        ["hand", "Agarralo con las dos manos", "Apretá el gatillo y pasalo por el costado y la parte de arriba del cerco."]
      ],
      faq: [
        ["¿Viene con batería y cargador?", "Sí. Es el kit completo: trae 2 baterías de 20V y el cargador, listo para usar."],
        ["¿Qué largo de corte tiene?", "La espada mide 46 cm. Sirve para cercos de ligustro, arbustos y setos."],
        ["¿Sirven las baterías para otras herramientas?", "Sí. Son baterías TOTAL de 20V y funcionan con toda la línea inalámbrica TOTAL 20V: soplador, bordeadora, taladros y más, que podés comprar sin batería."],
        ["¿Es pesado?", "No. Al no tener motor a nafta ni cable, se maneja cómodo con las dos manos, incluso con los brazos en alto."],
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
  var FOTOS = BASE.replace("/videos/", "/fotos/");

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
    ".rxf p{font-size:17px;line-height:1.6;color:#222}" +
    ".rxf ol{padding-left:22px;margin:16px 0}.rxf ol li{margin:8px 0;font-size:17px;line-height:1.5;color:#222}" +
    ".rxf__cierre{font-weight:700;margin:10px 0 18px}" +
    ".rxf__cta{padding:14px 30px!important;font-weight:600!important;font-size:17px!important}" +
    ".rxf__sec{margin-top:52px}" +
    ".rxf__sec h3{font-family:Montserrat,sans-serif!important;font-weight:800!important;font-size:clamp(1.4rem,2.2vw,1.8rem)!important;color:#1a3465!important;margin:0 0 20px!important}" +
    ".rx-ico{display:block;flex:none}" +
    /* antes / después */
    ".rxf__ad{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:860px}" +
    ".rxf__ad figure{position:relative;margin:0}.rxf__ad img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block}" +
    ".rxf__ad figcaption{position:absolute;left:12px;top:12px;padding:6px 14px;font-weight:700;font-size:15px;letter-spacing:.5px;text-transform:uppercase;color:#fff;background:#1a3465}" +
    ".rxf__ad figure:first-child figcaption{background:#555}" +
    /* beneficios */
    ".rxf__ben{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}" +
    ".rxf__ben>div{background:#f4f6f9;padding:22px 20px}" +
    ".rxf__ic{width:52px;height:52px;border-radius:50%!important;background:#1a3465;color:#fff;display:flex;align-items:center;justify-content:center;margin-bottom:14px}" +
    ".rxf__ben b{display:block;font-size:18px;color:#1a3465;margin-bottom:6px;line-height:1.25}" +
    ".rxf__ben p{margin:0;font-size:16px;line-height:1.5}" +
    /* cómo se usa */
    ".rxf__pasos{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}" +
    ".rxf__paso{display:flex;gap:14px;align-items:flex-start;border:1px solid #dfe3ea;padding:20px}" +
    ".rxf__paso .rxf__ic{margin:0;background:#fff;color:#1a3465;border:2px solid #1a3465}" +
    ".rxf__paso small{display:block;font-size:13px;font-weight:700;color:#d62222;letter-spacing:1px;text-transform:uppercase}" +
    ".rxf__paso b{display:block;font-size:18px;color:#1a3465;margin:2px 0 4px}" +
    ".rxf__paso p{margin:0;font-size:16px;line-height:1.5}" +
    /* preguntas */
    ".rxf details{border-bottom:1px solid #dfe3ea}.rxf details:first-of-type{border-top:1px solid #dfe3ea}" +
    ".rxf summary{list-style:none;cursor:pointer;padding:18px 40px 18px 0;font-weight:600;font-size:17px;position:relative;color:#222}" +
    ".rxf summary::-webkit-details-marker{display:none}" +
    ".rxf summary:after,.rxf summary:before{content:none!important;display:none!important}" +
    ".rxf summary .rx-ico{position:absolute;right:4px;top:50%;margin-top:-12px;color:#1a3465;transition:transform .2s}" +
    ".rxf details[open] summary .rx-ico{transform:rotate(180deg)}" +
    ".rxf details p{margin:0 0 18px}" +
    "@media(max-width:991.98px){.rxf__hero{grid-template-columns:1fr;gap:22px}.rxf__vids{gap:8px}.rxf__ben{grid-template-columns:1fr 1fr;gap:10px}.rxf__ben>div{padding:16px 14px}.rxf__pasos{grid-template-columns:1fr;gap:10px}.rxf__ad{grid-template-columns:1fr;gap:8px}.rxf__ad figcaption{font-size:13px;padding:4px 10px;left:8px;top:8px}}" +
    "@media(max-width:400px){.rxf__ben b{font-size:16px}.rxf__ben p{font-size:15px}}" +
    /* 4) completá tu compra */
    ".rxc{margin:16px 0 4px;padding:14px;border:2px solid #1a3465;background:#fff}" +
    ".rxc__h{font-weight:800;font-size:18px;color:#1a3465;margin-bottom:2px}.rxc__nota{font-size:15px;color:#444;margin-bottom:10px}" +
    ".rxc__i{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #eee}" +
    ".rxc__i img{width:56px;height:56px;object-fit:cover;flex:none}" +
    ".rxc__i .n{flex:1;min-width:0;font-size:15px;line-height:1.35}.rxc__i .n a{color:inherit;text-decoration:none;font-weight:600}" +
    ".rxc__i .n b{display:block;font-size:16px;margin-top:2px}" +
    ".rxc__i button{flex:none;font-size:15px!important;padding:9px 14px!important;white-space:nowrap}" +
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
      t.appendChild(txt(el("span", "rxf__tag"), F.etiqueta || "Miralo funcionar"));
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
    var ic = function (n, t) { return window.RUMA_ICONO ? RUMA_ICONO(n, t || 26) : ""; };
    if (F.antesDespues) {
      var A = F.antesDespues, sa = el("div", "rxf__sec");
      sa.appendChild(txt(el("h3"), A.titulo || "Antes y después"));
      var g = el("div", "rxf__ad");
      [["Antes", A.antes], ["Después", A.despues]].forEach(function (x) {
        var f = el("figure", "", "<img loading='lazy' alt=''><figcaption></figcaption>");
        f.querySelector("img").src = FOTOS + x[1] + ".webp"; f.querySelector("img").alt = x[0];
        txt(f.querySelector("figcaption"), x[0]); g.appendChild(f);
      });
      sa.appendChild(g); s.appendChild(sa);
    }
    if (F.beneficios && F.beneficios.length) {
      var sb = el("div", "rxf__sec rxf__ben");
      F.beneficios.forEach(function (x) {
        var c = el("div", "", "<span class='rxf__ic'>" + ic(x[0]) + "</span><b></b><p></p>");
        txt(c.querySelector("b"), x[1]); txt(c.querySelector("p"), x[2]); sb.appendChild(c);
      });
      s.appendChild(sb);
    }
    if (F.pasos && F.pasos.length) {
      var sp = el("div", "rxf__sec");
      sp.appendChild(txt(el("h3"), "Cómo se usa"));
      var ps = el("div", "rxf__pasos");
      F.pasos.forEach(function (x, k) {
        var c = el("div", "rxf__paso", "<span class='rxf__ic'>" + ic(x[0]) + "</span><div><small></small><b></b><p></p></div>");
        txt(c.querySelector("small"), "Paso " + (k + 1)); txt(c.querySelector("b"), x[1]); txt(c.querySelector("p"), x[2]); ps.appendChild(c);
      });
      sp.appendChild(ps); s.appendChild(sp);
    }
    if (F.faq && F.faq.length) {
      var sf = el("div", "rxf__sec");
      sf.appendChild(txt(el("h3"), "Preguntas frecuentes"));
      F.faq.forEach(function (q) {
        var d = el("details"), su = txt(el("summary"), q[0]);
        su.insertAdjacentHTML("beforeend", ic("chevron-down", 24));
        d.appendChild(su); d.appendChild(txt(el("p"), q[1])); sf.appendChild(d);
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
