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
| `videos-inicio/` | Carrusel de videos de productos del inicio (en preparación). |
| `estilos/` | Respaldo del CSS de la tienda (la tienda no lo carga: el CSS vive en Mernet). |
| `dist/` | `ruma.js`: todo el JS junto, que es lo que carga la tienda. Se genera con `build.py`. |

## Cómo llega a la tienda

En Mernet > Configuraciones > Código externo hay una sola línea que carga `dist/ruma.js`
desde jsDelivr, fijada a una versión (tag) del repositorio:

```html
<script defer src="https://cdn.jsdelivr.net/gh/gogehub/ruma-web@vX/dist/ruma.js"></script>
```

## Cómo hacer un cambio

1. Editar el archivo de la funcionalidad.
2. `python3 build.py` para regenerar `dist/ruma.js`.
3. Commit, crear un tag nuevo (`v2`, `v3`…) y cambiar el número de versión en la línea de Mernet.
4. Para volver atrás: poner en Mernet el tag anterior.
