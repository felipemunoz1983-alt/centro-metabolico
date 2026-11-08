# Flyers de clase

Historias de Instagram (1080×1920) de las cinco disciplinas.

```
png/pilates.png  png/funcional.png  png/fuerza.png  png/hibrido.png  png/boxeo.png
```

Listas para subir. El generador es `flyer.html`.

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

Capturar a 1080×1920 sin márgenes. La página avisa que terminó de cargar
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
