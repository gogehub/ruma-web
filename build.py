#!/usr/bin/env python3
"""Arma dist/ruma.js juntando el JS de cada funcionalidad (en el orden de MODULOS).
Cada módulo va aislado: si uno falla, los demás siguen funcionando.
Uso: python3 build.py"""
import os
MODULOS = [
    "iconos/iconos.js",
    "entrega/entrega.js",
    "aviso-stock/aviso-stock.js",
    "carrito/carrito.js",
    "videos-inicio/videos-inicio.js",
    "resenas/resenas.js",
    "ficha/ficha.js",
]
out = ["/* RUMA - código de la tienda. Generado con build.py: no editar a mano. */"]
for m in MODULOS:
    src = open(m, encoding="utf-8").read()
    out.append(f"/* --- {m} --- */\ntry{{\n{src}\n}}catch(e){{console.error('RUMA {m}',e)}}")
os.makedirs("dist", exist_ok=True)
open("dist/ruma.js", "w", encoding="utf-8").write("\n".join(out) + "\n")
print("dist/ruma.js", os.path.getsize("dist/ruma.js"), "bytes")
