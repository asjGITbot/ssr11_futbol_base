# SSR11 — cinco portadas R01

| Archivo futuro | Tamaño | Uso |
|---|---|---|
| web.png | 1920 × 1080 | PC horizontal |
| tablet_horizontal.png | 2360 × 1640 | Tablet horizontal |
| tablet_vertical.png | 1640 × 2360 | Tablet vertical |
| movil_horizontal.png | 1688 × 780 | Celular horizontal |
| movil_vertical.png | 780 × 1688 | Celular vertical |

Las tres portadas originales se conservan. El selector de assets/cover.js usa fallbacks existentes hasta recibir los nuevos PNG. Al sustituirlos, actualizar las coordenadas porcentuales de los seis enlaces en assets/responsive-pwa.css y las relaciones de aspecto; no dibujar la navegación legal en las imágenes. La imagen se muestra entera sin deformación; pueden existir márgenes oscuros según la relación de pantalla. Los cinco enlaces legales se mantienen y la navegación móvil reserva su propio espacio.
