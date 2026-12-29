# ruma-web

Recursos públicos de la tienda [distribuidoraruma.com.ar](https://distribuidoraruma.com.ar) (Tienda Mernet).

> Este repositorio es **público**: solo va lo que ya se ve en la tienda.
> Nunca subir contraseñas, claves, tokens, datos de clientes, costos ni información interna.

## Organización: una carpeta por funcionalidad

| Carpeta | Qué hace |
|---|---|
| `entrega/` | Fecha estimada de llegada y costo de envío por zona, corte de las 12 h y feriados. |
| `aviso-stock/` | Link de WhatsApp "avisame cuando haya stock" con producto y variante. |
| `carrito/` | Barra de envío gratis en AMBA, Garantía Extendida 24 meses y precios por medio de pago. |
| `videos-inicio/` | Carrusel de videos de productos del inicio: el código y los videos (`videos/`, en MP4 720×1280 con su portada JPG). Para cambiar videos o productos se edita la lista `VIDEOS`. |
| `estilos/` | Respaldo del CSS de la tienda (la tienda no lo carga: el CSS vive en Mernet). |
| `dist/` | `ruma.js`: todo el JS junto, que es lo que carga la tienda. Se genera con `build.py`. |

## Cómo llega a la tienda

En Mernet > Configuraciones > Código externo hay una sola línea que carga `dist/ruma.js`
desde jsDelivr, fijada a una versión (el ID de un commit) del repositorio:

```html
<script defer src="https://cdn.jsdelivr.net/gh/gogehub/ruma-web@<ID-del-commit>/dist/ruma.js"></script>
```

## Cómo hacer un cambio

1. Editar el archivo de la funcionalidad.
2. `python3 build.py` para regenerar `dist/ruma.js`.
3. Commit y push. Copiar el ID del commit nuevo y reemplazarlo en la línea de Mernet.
4. Para volver atrás: poner en Mernet el ID del commit anterior.

- `resenas/`: opiniones de compradores de Mercado Libre del mismo producto, con la fuente y el link. Se cargan por ID de producto en `RESENAS`.

- `ficha/`: ficha de producto estilo Voltra. Contenido por producto en `FICHAS` (por ID de Mernet); `TODAS` activa la barra fija y la primera pantalla del celular en todas las fichas.

## Versión publicada en la tienda

- `868e3277fcf9d26e348adedcefc80ba79e97581d` (29/12/2026): ficha de producto (carpeta ficha): barra fija de compra, primera pantalla del celular, video, cómo se usa, preguntas frecuentes y completá tu compra; por ahora solo en el cortacerco. Reseñas sin link. **Publicada.**
- `0fe952e764302da61d5173b523e3cf084155e163` (29/12/2026): reseñas de Mercado Libre en la ficha de producto (carpeta resenas).
- `59d3f2f546324479f5f48af57f5cb06d772c4b4b` (27/12/2026): videos con sonido y más livianos, carga anticipada, títulos cortos y nuevo encabezado.
- `d852b22b9938144bff43c246fd03dfcebc5aac53` (27/12/2026): carrusel de videos del inicio (prueba con 4 videos, al final de la página).
- `790a0ec1a32221252d735f93c7853b8cd2f5b6d8` (27/12/2026): migración del código que estaba en Mernet > Código externo.
