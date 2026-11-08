# Flyers de clase

Los mismos cinco flyers en dos formatos:

```
png/       historia · 1080×1920 (9:16)
png-post/  feed     · 1080×1350 (4:5)
```

con `pilates`, `funcional`, `fuerza`, `hibrido` y `boxeo` en cada carpeta.
Listos para subir. El generador es `flyer.html`.

El 4:5 **no es el 9:16 recortado**: cambia la proporción, no el tamaño. En la
historia sobran 570 px de alto para que la foto respire; en el post hay que
apretar el bloque de texto o se come la imagen. Por eso bajan los cuerpos de
letra y los márgenes, y no todo por igual.

## Por qué están en el repo

La primera versión se generó en una carpeta temporal y Windows la borró. Acá
quedan versionadas: no se pierden y se regeneran en cualquier computador con el
repo clonado.

`marketing/` está FUERA de `public/`, así que no se publica en el sitio ni suma
peso al build. Son para redes, no para la web.

## Regenerarlos

Desde la raíz del repo:

```bash
python -m http.server 8080
```

y abrir `http://localhost:8080/marketing/flyers/flyer.html?clase=pilates`.
Clases: `pilates`, `funcional`, `fuerza`, `hibrido`, `boxeo`.

Para el del feed, agregar `&formato=post`.

Capturar al tamaño que corresponda —1080×1920 o 1080×1350— sin márgenes. La página avisa que terminó de cargar
poniendo `data-listo="1"` en el `<html>`; hay que esperar eso antes de capturar,
o la foto o las fuentes salen a medias.

## Lo que hay que saber antes de tocarlos

**Los horarios están duplicados.** Viven acá y en la parrilla del sitio
(`src/app/entrenamiento/EntrenamientoClient.tsx`). Si cambias uno allá, hay que
cambiarlo acá y volver a exportar. Es el precio de que el flyer sea una imagen.

**Las fotos salen de `public/`**, las mismas del sitio. Si cambia una foto, el
flyer cambia con ella al regenerar.

**Las fuentes son Bebas Neue y Montserrat**, las de la marca, cargadas de Google
Fonts igual que en el sitio. Hace falta internet para regenerar.
