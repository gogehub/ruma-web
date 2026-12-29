/* RUMA - código de la tienda. Generado con build.py: no editar a mano. */
/* --- entrega/entrega.js --- */
try{
/* Entrega: fecha estimada de llegada y costo de envío según zona/código postal, corte de las 12 h y feriados.
   Para agregar un feriado, sumarlo al array de fechas (formato "AAAA-MM-DD"). */
(()=>{var e="18g-18n,18p,19g-19n,19t-1a2,1af-1ar,1av,1b3-1bb|rs-15n,19o-19r,1a3-1a7,1as-1au,1aw-1b2,1bd-1bk|18o,18q-19f,19s,1a8-1ae,1bc,1bl-1i2,25s,25w,266,564,56a,56c".split("|"),t=["3.450","5.200","6.500"],a="55.000",r=12,n=["2026-11-23","2026-12-08","2026-12-24","2026-12-25","2027-01-01"],o=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];function c(){try{return localStorage.getItem("rumaCP")||""}catch(e){return""}}function i(e){try{localStorage.setItem("rumaCP",e)}catch(e){}}function l(e,t){var a=e.getDay();return 0!==a&&(t||6!==a)&&n.indexOf((e=>e.toLocaleDateString("sv"))(e))<0}function u(e,t){var a=new Date(e);a.setHours(0,0,0,0);var r=0;do{a.setDate(a.getDate()+1),r++}while(!l(a,t)&&r<10);return 1===r?"mañana":"el "+o[a.getDay()]}function s(e){var t=60*r-(60*e.getHours()+e.getMinutes()),a=Math.floor(t/60),n=t-60*a;return(a?a+" h":"")+(n?(a?" ":"")+n+" min":"")}function d(n,o){var i,d,m,g,f,v,b=document.activeElement;if(!b||"INPUT"!==b.tagName||!n.contains(b)){var p=(d=(new Date).toLocaleString("en-US",{timeZone:"America/Argentina/Buenos_Aires"}),m=new Date(d),g=c(),f=g?(t=>{t=+t;for(var a=0;a<3;a++)for(var r=e[a].split(","),n=0;n<r.length;n++){var o=r[n].split("-");if(t>=parseInt(o[0],36)&&t<=parseInt(o[1]||o[0],36))return a+1}return 0})(g):-1,v=l(m,0!==f)&&m.getHours()<r,i=0===f?v?"Lo despachamos <b>hoy</b> por Andreani. Te quedan <b class=rt-t>"+s(m)+"</b>":"Lo despachamos <b>"+u(m,!1)+"</b> por Andreani":v?"Pedilo en <b class=rt-t>"+s(m)+"</b> y te llega <b>hoy antes de las 22 h</b>":"En AMBA, pedilo ahora y te llega <b>"+u(m,!0)+"</b>",f>0&&(i+=" <small>· Envío a "+g+": $"+t[f-1]+" (gratis desde $"+a+")</small>"),i+(g?" \x3ca data-rc>Cambiar\x3c/a>":" \x3cform data-rf>\x3cinput inputmode=numeric placeholder='Código postal' maxlength=8>\x3cbutton>Ver\x3c/button>\x3c/form>"));n.__h!==p&&(n.querySelector(".rt-x").innerHTML=p,n.__h=p)}}function m(e,t){var a=document.createElement("div");return a.className="rt "+e,a.innerHTML="<span class=rt-x></span>",a.__c=t,a.addEventListener("submit",(e=>{e.preventDefault();var t=(e.target.querySelector("input").value.match(/\d{4}/)||[""])[0];t&&(document.activeElement.blur(),i(t),p())})),a.addEventListener("click",(e=>{if(e.target.hasAttribute("data-rc")){i(""),p();var t=a.querySelector("input");t&&t.focus()}})),a}function g(e,t){return[].slice.call((t||document).querySelectorAll(e))}function f(e,t){try{if(void 0===t)return sessionStorage.getItem(e);sessionStorage.setItem(e,t)}catch(e){}}var v=[];function b(){var e=document.getElementById("btnAddToCart");if(e&&!e.disabled&&!document.querySelector(".rt-prod")){var r=e.closest(".product-buy-row");if(r){var n=m("rt-box rt-prod",!0);r.after(n),v.push(n)}}var o=document.querySelector("main #cartContentContainer");if(o&&!o.querySelector(".rt-cart")){var c=m("rt-box rt-cart",!0);o.prepend(c),v.push(c)}}function p(){b(),v.forEach((e=>{e.__h="",document.body.contains(e)&&d(e,e.__c)}))}function h(){var e,t;y=0,e=document.querySelector("[name=postal_code]"),t=c(),e&&e.offsetParent&&!e.value&&t&&!e.__r&&(e.__r=1,e.value=t,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0}))),b(),(v=v.filter((e=>document.body.contains(e)))).forEach((e=>{d(e,e.__c)}))}var y=0;"loading"!==document.readyState?h():document.addEventListener("DOMContentLoaded",h),new MutationObserver((()=>{y||(y=1,requestAnimationFrame(h))})).observe(document.documentElement,{childList:!0,subtree:!0}),setInterval(h,2e4)})();setInterval(()=>{var q=s=>document.querySelector(s),k=(x,y,f)=>{x=q('[data-method'+x+']');if(x&&!self[f]){self[f]=1;q('.bg-light[data-method'+y+']')&&x.click()}},t=q('#divSubtotal'),b=q('[data-method=bank] .ms-3'),v,p=sessionStorage.rumaPago=='m';k('^=C','^=A','R');k(p?'=mp':'=bank',p?'=bank':'=mp','P');if(b&&t&&!q('.rt'))b.innerHTML+='<b class=rt>30% OFF: $'+((v=t.innerText.replace(/\D/g,''))*.007+.5|0).toLocaleString('de')+'</b>'},700)

}catch(e){console.error('RUMA entrega/entrega.js',e)}
/* --- aviso-stock/aviso-stock.js --- */
try{
/* Aviso de stock: en productos sin stock, arma el link de WhatsApp (11-7347-0617) con el nombre del producto, la variante elegida y el link. */
setInterval(()=>{var D=document,q=s=>D.querySelector(s),t=q(".rx-sh .t"),p=q("p.fw-bold"),w=q(".whatsapp"),v=[...D.querySelectorAll(".variant-option.selected")].map(b=>b.innerText.trim()).join(", ");p&&t&&(p.dataset.l=t.textContent);w&&(w.href="//wa.me/5491173470617?text="+encodeURIComponent("Hola! Quiero que me avisen cuando haya stock de "+D.title.split(" |")[0]+(v?" ("+v+")":"")+" "+location.href))},999)

}catch(e){console.error('RUMA aviso-stock/aviso-stock.js',e)}
/* --- carrito/carrito.js --- */
try{
/* Carrito: barra de envío gratis en AMBA (desde $55.000, con confeti al desbloquearlo), Garantía Extendida 24 meses (5%) y precios por medio de pago. */
!function(){var t=55e3,e=[],r=30,n=79699,a=100,o=.05,c=null,i=0,d="";function u(t,e){return[].slice.call((e||document).querySelectorAll(t))}function s(t){return"$"+Math.round(t).toLocaleString("es-AR")}function l(t,e){try{if(void 0===e)return sessionStorage.getItem(t);sessionStorage.setItem(t,e)}catch(t){}}function f(t,e){var r=new FormData;for(var n in e)r.append(n,e[n]);return fetch(t,{method:"POST",body:r})}function p(){return fetch("/ajax/components/get_cart_content").then((t=>t.json())).then((t=>(c=t,t)))}function m(){u("#cartContentContainer").forEach((t=>{window.fetchCartContent&&fetchCartContent(t)}))}function _(){return c&&c.products.filter((t=>t.product_id==n))[0]}function v(){return c.products.reduce(((t,e)=>e.product_id==n?t:t+e.price*e.quantity),0)}function h(){return Math.max(1,Math.round(v()*o/a))}function b(){i=0,d="",p().then(m)}function w(t,e,r,n){var a=t.querySelector("."+e);return a||((a=document.createElement("div")).className=e),"top"===r?t.firstChild!==a&&t.insertBefore(a,t.firstChild):n&&a.parentNode!==n.parentNode&&n.parentNode.insertBefore(a,n),a}function g(t,e){t.__h!==e&&(t.innerHTML=e,t.__h=e)}function C(t){return"\x3cdiv class=rf-bar>\x3ci style='width:"+Math.max(3,Math.min(100,t))+"%'>\x3c/i>\x3c/div>"}function E(o){if(c){if(!c.products.length)return l("rumaFree","0"),void u(".rf,.rw,.rp",o).forEach((t=>{t.remove()}));var d,p=+c.cart.subtotal,m=+c.cart.total+ +(c.cart.payment_discount_amount||0);p<t?d="\x3cp>Te faltan \x3cb>"+s(t-p)+"\x3c/b> para el \x3cb>envío gratis en AMBA\x3c/b>\x3c/p>"+C(p/t*100):(d="\x3cp class=rf-ok>¡Envío gratis en AMBA desbloqueado! 🎉\x3c/p>"+C(100),"0"===l("rumaFree")&&(()=>{var t=()=>{confetti({particleCount:140,spread:80,origin:{y:.3},zIndex:3e3,colors:["#193566","#D62222","#228E2A","#FAB900"]})};if(window.confetti)return t();var e=document.createElement("script");e.src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js",e.addEventListener("load",t),document.head.appendChild(e)})(),l("rumaFree","1")),p<t&&l("rumaFree","0"),g(w(o,"rf","top"),"\x3ci class='bi bi-truck'>\x3c/i>\x3cdiv>"+d+"\x3c/div>");var y=_();u("[id^=productRow_]",o).forEach((t=>{t.classList.toggle("rw-row",!!y&&t.id==="productRow_"+y.cart_product_id)}));var A=o.querySelector("#btnContinueShopping");if(A){var F=A.closest(".row")||A.parentNode,q=(y?y.quantity:h())*a,x=w(o,"rw","before",F);x.classList.toggle("on",!!y),g(x,"\x3ci class='bi bi-shield-check'>\x3c/i>\x3cdiv>\x3cb>Garantía Extendida 24 meses\x3c/b>\x3csmall>\x3c/small>\x3cem>"+s(q)+"\x3c/em>\x3c/div>\x3cbutton>"+(y?"✓ Agregada":"Agregar")+"\x3c/button>"),x.__l||(x.__l=1,x.addEventListener("click",(t=>{t.target.closest("button")&&(x.classList.remove("ask"),(()=>{if(!i){i=1;var t=_();(t?f("/ajax/cart/remove_product",{cartProductId:t.cart_product_id}):f("/ajax/cart/add_product",{productId:n,quantity:h(),variantId:""})).then(b)}})())})));var I=w(o,"rp","before",F);g(I,"\x3cbutton data-p=t>TRANSFERENCIA · "+s(m*(1-r/100))+"\x3c/button>\x3cbutton data-p=m>PAGO CON TARJETA O MERCADO PAGO · "+s(m)+"\x3csmall>\x3c/small>\x3c/button>"),I.__w=x,I.__b=A,I.__l||(I.__l=1,I.addEventListener("click",(t=>{var e=t.target.closest("button");if(e){if(!_()&&"1"!==l("rumaAsk"))return l("rumaAsk","1"),I.__w.classList.add("ask"),void I.__w.scrollIntoView({block:"center",behavior:"smooth"});l("rumaPago",e.getAttribute("data-p")),I.__b.click()}})))}}}function y(){if(c){var t=c.products.reduce(((t,e)=>e.product_id==n?t:t+ +e.quantity),0);u("#spanTotalQuantity,.productos_total").forEach((e=>{e.textContent!=t&&(e.textContent=t)}))}else y.l||(y.l=1,p())}var A=0;function F(){var t;A=0,(t=window.add_to_cart)&&!t.__r&&(window.add_to_cart=function(e,r,n){var a=t.apply(this,arguments);return n||setTimeout((()=>{var t=document.getElementById("cartDrawer");if(t&&window.bootstrap){bootstrap.Offcanvas.getOrCreateInstance(t).show();var e=t.querySelector("#cartContentContainer");e&&window.fetchCartContent&&fetchCartContent(e)}}),700),a},window.add_to_cart.__r=1),function(){var t=u("#cartContentContainer");if(t.length){var e=t.map((t=>u("[id^=productRow_]",t).map((t=>t.id+t.textContent.replace(/\s+/g,""))).join()+u(".row",t).length)).join("|");e!==d?(d=e,p().then((()=>{var e;(e=_())&&!i&&(v()?e.quantity!==h()&&(i=1,f("/ajax/cart/update_quantity",{cartProductId:e.cart_product_id,quantity:h()}).then(b)):(i=1,f("/ajax/cart/remove_product",{cartProductId:e.cart_product_id}).then(b))),t.forEach(E)}))):t.forEach(E)}}(),y()}p(),"loading"!==document.readyState?F():document.addEventListener("DOMContentLoaded",F),new MutationObserver((()=>{A||(A=1,requestAnimationFrame(F))})).observe(document.documentElement,{childList:!0,subtree:!0}),setInterval(F,5e3)}()

}catch(e){console.error('RUMA carrito/carrito.js',e)}
/* --- videos-inicio/videos-inicio.js --- */
try{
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

}catch(e){console.error('RUMA videos-inicio/videos-inicio.js',e)}
/* --- ficha-videos/ficha-videos.js --- */
try{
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

}catch(e){console.error('RUMA ficha-videos/ficha-videos.js',e)}
/* --- resenas/resenas.js --- */
try{
/* Reseñas: en productos cargados en RESENAS (por ID de producto de Mernet), muestra las opiniones reales
   de compradores en Mercado Libre del mismo producto, indicando la fuente (sin link: nadie sale de la web). */
(function(){
var RESENAS={
  128068:{url:"https://www.mercadolibre.com.ar/cortaseto-inalambrico-20v-18-con-2-baterias-cargador-total-turquesa/p/MLA78600238",prom:5.0,total:25,items:[
    [5,"Realmente sorprendidos, muy resistente podamos un cerco grande, completo y la misma bateria! tiene buena autonomía, es muy liviana y fácil de operar!. 100% recomendable."],
    [5,"Excelente! liviano y potente. Mas que satisfecho."],
    [5,"10 puntos! la batería dura un montón."],
    [4,"Lo probé y funciona muy bien y hace poco ruido. Buen tamaño para el corte."],
    [5,"Excelente producto practico liviano eficiente para uso hogareño."],
    [5,"Fácil de cargar y de usar. Muy conforme con la compra."],
    [5,"Excelente producto funciona a la perfección."],
    [5,"Muy conforme , la recomiendo."]
  ]}
};
function est(n){var s="";for(var i=1;i<=5;i++)s+='<span style="color:'+(i<=Math.round(n)?'#f5a400':'#d9d9d9')+'">★</span>';return s}
function run(){
  var b=document.getElementById("btnAddToCart"),id=b&&b.getAttribute("data-product-id"),R=RESENAS[id];
  if(!R||document.getElementById("rx-resenas"))return;
  var st=document.createElement("style");
  st.textContent="#rx-resenas{margin:28px 0 8px;padding-top:22px;border-top:1px solid #eee}#rx-resenas h2{font-size:22px;font-weight:800;margin:0 0 4px}#rx-resenas .rx-r-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}#rx-resenas .rx-r-prom{font-size:34px;font-weight:800;line-height:1}#rx-resenas .rx-r-est{font-size:20px;letter-spacing:1px}#rx-resenas .rx-r-src{font-size:13px;color:#666;margin:0 0 14px}#rx-resenas .rx-r-src a{color:#666;text-decoration:underline}#rx-resenas .rx-r-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}#rx-resenas .rx-r-card{border:1px solid #e6e6e6;padding:14px 16px;background:#fff}#rx-resenas .rx-r-card p{margin:6px 0 0;font-size:15px;line-height:1.45;color:#222}.rx-r-mini{display:inline-flex;align-items:center;gap:6px;font-size:14px;color:#444;cursor:pointer;margin:4px 0 6px}.rx-r-mini b{font-weight:700}";
  document.head.appendChild(st);
  var h='<h2>Opiniones de compradores</h2><div class="rx-r-top"><span class="rx-r-prom">'+R.prom.toFixed(1).replace(".",",")+'</span><span class="rx-r-est">'+est(R.prom)+'</span><span style="color:#555">'+R.total+' opiniones</span></div>'+
    '<p class="rx-r-src">Calificación y comentarios de compradores de este mismo producto en Mercado Libre.</p><div class="rx-r-grid">';
  R.items.forEach(function(r){h+='<div class="rx-r-card"><div class="rx-r-est" style="font-size:16px">'+est(r[0])+'</div><p>'+r[1]+'</p></div>'});
  var box=document.createElement("section");box.id="rx-resenas";box.innerHTML=h+"</div>";
  var d=document.querySelector(".product-description");
  if(d)d.parentNode.insertBefore(box,d.nextSibling);else return;
  var t=document.querySelector("h1");
  if(t){var m=document.createElement("div");m.className="rx-r-mini";m.innerHTML='<span class="rx-r-est" style="font-size:15px">'+est(R.prom)+'</span><b>'+R.prom.toFixed(1).replace(".",",")+'</b><span>('+R.total+' opiniones en Mercado Libre)</span>';m.onclick=function(){box.scrollIntoView({behavior:"smooth"})};var c=getComputedStyle(t.parentNode).display==="flex"?t.parentNode:t;c.parentNode.insertBefore(m,c.nextSibling)}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();

}catch(e){console.error('RUMA resenas/resenas.js',e)}
