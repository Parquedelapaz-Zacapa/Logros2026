# Memoria Institucional de Logros 2026
Parque Deportivo y Recreativo de la Paz «Kevin Cordón», Zacapa.

## Abrir
1. Descomprima el ZIP.
2. Abra `index.html` con Chrome o Edge. No necesita internet ni servidor.

## Navegar
Flechas izquierda/derecha, barra espaciadora, Re Pág/Av Pág, **Inicio** (primera) y **Fin** (última). Botones ‹ › abajo y botón de pantalla completa (o tecla **F**). También puede pulsar la barra de progreso o los puntos para saltar.

## Modificar
- **Textos y cifras:** edite `data/memoria.json` y copie su contenido en `js/data.js` después de `window.MEMORIA=`. Los textos de cada área están en `areas[].slides[]`; las gráficas en `charts` (etiquetas y valores).
- **Fotografías:** sustituya el archivo en `assets/<área>/` conservando el nombre, o cambie la ruta en los datos.
- **Colores:** variables al inicio de `css/styles.css`; cada área tiene su acento en los datos (`accent`).
- Las etiquetas «Pendiente de validación» se quitan eliminando el campo `pending` de la diapositiva.

La documentación de datos está en `documentacion/` y `data/`.
