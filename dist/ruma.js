/* RUMA - código de la tienda. Generado con build.py: no editar a mano. */
/* --- iconos/iconos.js --- */
try{
/* Íconos de la tienda: set Lucide (licencia ISC, https://lucide.dev), trazo fino y redondeado, en el color del texto.
   Uso desde otros módulos: RUMA_ICONO("shield-check", 28) devuelve el <svg> listo para insertar.
   Para sumar un ícono: copiar sus <path> de lucide.dev al objeto I. */
(function(){
var I={"unplug": "<svgclass=\"lucide lucide-unplug\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"m19 5 3-3\"/><path d=\"m2 22 3-3\"/><path d=\"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z\"/><path d=\"M7.5 13.5 10 11\"/><path d=\"M10.5 16.5 13 14\"/><path d=\"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z\"/>", "shield-check": "<svgclass=\"lucide lucide-shield-check\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>", "timer": "<svgclass=\"lucide lucide-timer\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>", "feather": "<svgclass=\"lucide lucide-feather\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z\"/><path d=\"M16 8 2 22\"/><path d=\"M17.488 15H9\"/>", "battery-charging": "<svgclass=\"lucide lucide-battery-charging\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"m11 7-3 5h4l-3 5\"/><path d=\"M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935\"/><path d=\"M22 14v-4\"/><path d=\"M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936\"/>", "hand": "<svgclass=\"lucide lucide-hand\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\"/><path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\"/><path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\"/><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>", "scissors": "<svgclass=\"lucide lucide-scissors\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M8.12 8.12 12 12\"/><path d=\"M20 4 8.12 15.88\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M14.8 14.8 20 20\"/>", "truck": "<svgclass=\"lucide lucide-truck\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"/><path d=\"M15 18H9\"/><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/>", "credit-card": "<svgclass=\"lucide lucide-credit-card\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/><path d=\"M6 14h2\"/>", "store": "<svgclass=\"lucide lucide-store\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\"/><path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\"/><path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\"/>", "badge-check": "<svgclass=\"lucide lucide-badge-check\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\"/><path d=\"m16 9-5.5 5.5L8 12\"/>", "circle-help": "<svgclass=\"lucide lucide-circle-help\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\"/><path d=\"M12 17h.01\"/>", "package-check": "<svgclass=\"lucide lucide-package-check\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M12 22V12\"/><path d=\"m16 17 2 2 4-4\"/><path d=\"M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753\"/><path d=\"M3.29 7 12 12l8.71-5\"/><path d=\"m7.5 4.27 8.997 5.148\"/>", "zap": "<svgclass=\"lucide lucide-zap\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>", "leaf": "<svgclass=\"lucide lucide-leaf\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\"/><path d=\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\"/>", "sparkles": "<svgclass=\"lucide lucide-sparkles\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>", "hourglass": "<svgclass=\"lucide lucide-hourglass\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M5 22h14\"/><path d=\"M5 2h14\"/><path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"/><path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"/>", "battery-full": "<svgclass=\"lucide lucide-battery-full\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M10 10v4\"/><path d=\"M14 10v4\"/><path d=\"M22 14v-4\"/><path d=\"M6 10v4\"/><rect x=\"2\" y=\"6\" width=\"16\" height=\"12\" rx=\"2\"/>", "plug-zap": "<svgclass=\"lucide lucide-plug-zap\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z\"/><path d=\"m2 22 3-3\"/><path d=\"M7.5 13.5 10 11\"/><path d=\"M10.5 16.5 13 14\"/><path d=\"m18 3-4 4h6l-4 4\"/>", "check": "<svgclass=\"lucide lucide-check\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M20 6 9 17l-5-5\"/>", "clock": "<svgclass=\"lucide lucide-clock\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>", "hand-metal": "<svgclass=\"lucide lucide-hand-metal\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M18 12.5V10a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1.4\"/><path d=\"M14 11V9a2 2 0 1 0-4 0v2\"/><path d=\"M10 10.5V5a2 2 0 1 0-4 0v9\"/><path d=\"m7 15-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v5\"/>", "house": "<svgclass=\"lucide lucide-house\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "wrench": "<svgclass=\"lucide lucide-wrench\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>", "lock": "<svgclass=\"lucide lucide-lock\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "banknote": "<svgclass=\"lucide lucide-banknote\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>", "refresh-ccw": "<svgclass=\"lucide lucide-refresh-ccw\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16\"/><path d=\"M16 16h5v5\"/>", "message-circle": "<svgclass=\"lucide lucide-message-circle\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>", "volume-x": "<svgclass=\"lucide lucide-volume-x\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z\"/><path d=\"m16.5 14.5 5-5\"/><path d=\"m16.5 9.5 5 5\"/>", "volume-2": "<svgclass=\"lucide lucide-volume-2\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>", "shopping-cart": "<svgclass=\"lucide lucide-shopping-cart\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\"/><path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\"/><circle cx=\"18\" cy=\"20\" r=\"2\"/><circle cx=\"8\" cy=\"20\" r=\"2\"/>", "plus": "<svgclass=\"lucide lucide-plus\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>", "chevron-down": "<svgclass=\"lucide lucide-chevron-down\"xmlns=\"http://www.w3.org/2000/svg\"width=\"24\"height=\"24\"viewBox=\"0 0 24 24\"fill=\"none\"stroke=\"currentColor\"stroke-width=\"2\"stroke-linecap=\"round\"stroke-linejoin=\"round\"><path d=\"m6 9 6 6 6-6\"/>"};
window.RUMA_ICONO=function(n,t){t=t||24;return I[n]?'<svg class="rx-ico" xmlns="http://www.w3.org/2000/svg" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>':""};
})();

}catch(e){console.error('RUMA iconos/iconos.js',e)}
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
  st.textContent="#rx-resenas{margin:28px 0 8px;padding-top:22px;border-top:1px solid #eee}#rx-resenas h2{font-family:Montserrat,sans-serif;font-size:clamp(1.4rem,2.2vw,1.8rem);color:#1a3465;font-weight:800;margin:0 0 4px}#rx-resenas .rx-r-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}#rx-resenas .rx-r-prom{font-size:34px;font-weight:800;line-height:1}#rx-resenas .rx-r-est{font-size:20px;letter-spacing:1px}#rx-resenas .rx-r-src{font-size:15px;color:#444;margin:0 0 14px}#rx-resenas .rx-r-src a{color:#666;text-decoration:underline}#rx-resenas .rx-r-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}#rx-resenas .rx-r-card{border:1px solid #e6e6e6;padding:14px 16px;background:#fff}#rx-resenas .rx-r-card p{margin:6px 0 0;font-size:16px;line-height:1.45;color:#222}.rx-r-mini{display:inline-flex;align-items:center;gap:6px;font-size:14px;color:#444;cursor:pointer;margin:4px 0 6px}.rx-r-mini b{font-weight:700}";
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
/* --- ficha/ficha.js --- */
try{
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
    ".rxf__ad{display:grid;grid-template-columns:1fr 1fr;gap:12px}" +
    ".rxf__ad figure{position:relative;margin:0}.rxf__ad img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block}" +
    ".rxf__ad figcaption{position:absolute;left:12px;top:12px;padding:6px 14px;font-weight:700;font-size:15px;letter-spacing:.5px;text-transform:uppercase;color:#fff;background:#1a3465}" +
    ".rxf__ad figure:first-child figcaption{background:#555}" +
    /* beneficios */
    ".rxf__ben{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}" +
    ".rxf__ben>div{background:#f4f6f9;padding:22px 20px}" +
    ".rxf__ic{width:52px;height:52px;border-radius:50%;background:#1a3465;color:#fff;display:flex;align-items:center;justify-content:center;margin-bottom:14px}" +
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
    ".rxf summary .rx-ico{position:absolute;right:4px;top:50%;margin-top:-12px;color:#1a3465;transition:transform .2s}" +
    ".rxf details[open] summary .rx-ico{transform:rotate(180deg)}" +
    ".rxf details p{margin:0 0 18px}" +
    "@media(max-width:991.98px){.rxf__hero{grid-template-columns:1fr;gap:22px}.rxf__vids{gap:8px}.rxf__ben{grid-template-columns:1fr 1fr;gap:10px}.rxf__ben>div{padding:16px 14px}.rxf__pasos{grid-template-columns:1fr;gap:10px}.rxf__ad{gap:8px}.rxf__ad figcaption{font-size:13px;padding:4px 10px;left:8px;top:8px}}" +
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

}catch(e){console.error('RUMA ficha/ficha.js',e)}
