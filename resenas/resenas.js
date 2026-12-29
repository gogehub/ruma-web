/* Reseñas: en productos cargados en RESENAS (por ID de producto de Mernet), muestra las opiniones reales
   de compradores en Mercado Libre del mismo producto, siempre indicando la fuente y el link a la publicación. */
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
    '<p class="rx-r-src">Calificación y comentarios de compradores de este mismo producto en Mercado Libre. <a href="'+R.url+'" target="_blank" rel="noopener nofollow">Ver en Mercado Libre</a></p><div class="rx-r-grid">';
  R.items.forEach(function(r){h+='<div class="rx-r-card"><div class="rx-r-est" style="font-size:16px">'+est(r[0])+'</div><p>'+r[1]+'</p></div>'});
  var box=document.createElement("section");box.id="rx-resenas";box.innerHTML=h+"</div>";
  var d=document.querySelector(".product-description");
  if(d)d.parentNode.insertBefore(box,d.nextSibling);else return;
  var t=document.querySelector("h1");
  if(t){var m=document.createElement("div");m.className="rx-r-mini";m.innerHTML='<span class="rx-r-est" style="font-size:15px">'+est(R.prom)+'</span><b>'+R.prom.toFixed(1).replace(".",",")+'</b><span>('+R.total+' opiniones en Mercado Libre)</span>';m.onclick=function(){box.scrollIntoView({behavior:"smooth"})};var c=getComputedStyle(t.parentNode).display==="flex"?t.parentNode:t;c.parentNode.insertBefore(m,c.nextSibling)}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();
