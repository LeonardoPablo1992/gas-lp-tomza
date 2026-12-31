# TOMZA Querétaro · Gas LP a domicilio

Landing page de una sola página para pedidos de gas LP en Querétaro. Los pedidos llegan por WhatsApp.

## Qué incluye
- Calculadora con tanque estacionario y medidor que se gira: según el nivel actual, calcula los litros y el costo para llenar hasta 90%.
- Ventana "¿Cuánto me alcanza?": el cliente escribe el precio del día y el monto, y ve los litros.
- Formulario de pedido que abre WhatsApp con el mensaje ya escrito.
- Sección **TOMZA Negocios**: ventajas, comparativa y formulario de cotización.
- Consejos de seguridad y preguntas frecuentes.


## Novedades (diciembre 2026)
- **App instalable (PWA):** `manifest.webmanifest`, `sw.js` e `icons/`. Se agrega a la pantalla de inicio en iPhone (Compartir → Agregar a inicio) y Android/Chrome (botón Instalar).
- **¿Cuánto gas ocupo?:** calculadora de consumo por aparatos (estufa/horno, agua caliente de paso/depósito/solar, secadora, calefactor) con la tabla de datos técnicos y fuentes (SENER, Conuee, CRE/CNE, NOM-003-ENER-2021, fichas técnicas).
- **Medidor interactivo** rediseñado con los colores de la marca.
- Para publicar cambios grandes, sube el número de `VERSION` en `sw.js` (por ejemplo `tomza-v5`).

## Cómo actualizarla
Todo lo que se edita está en el objeto `CONFIG`, al final de `index.html`:

```js
const CONFIG = {
  whatsapp: "524424090631",          // 52 + número a 10 dígitos
  precioLitro: 11.24,                // actualizar cada semana con el precio máximo de la CNE
  vigencia: "precio de referencia",
  zonas: [ ... ]                     // zonas de entrega reales
};
```

## Publicación
Se publica con GitHub Pages desde la rama `main`, carpeta raíz, en el dominio **www.gaslpadomicilio.com** (archivo `CNAME`).

DNS del dominio:

| Tipo | Nombre | Valor |
|---|---|---|
| CNAME | www | leonardopablo1992.github.io |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
