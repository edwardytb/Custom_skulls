# custom_skulls

Página web que crea el archivo `custom_skulls.json` para Geyser. Con ese archivo, las cabezas personalizadas de tus menús (por ejemplo los kits de PlayerKits2) se ven bien en Bedrock y no salen como la cabeza de Steve.

Hecho para que cualquiera lo pueda usar, gratis. Si tu servidor tiene jugadores en Bedrock y las cabezas de tus menús salen como Steve, esto te puede ayudar.

Autor: edwardytb

Todo se hace en tu navegador. No se sube ningún archivo a internet.

---

## Cómo se usa

1. Abre la página, o abre `index.html` con doble clic.
2. Si ya tienes un `custom_skulls.json`, cárgalo (es opcional).
3. Arrastra los archivos `.yml` donde usas cabezas, o elige una carpeta completa.
   Los kits de PlayerKits2 están en `plugins/PlayerKits2/kits/`.
4. Si tienes cabezas nuevas, pégalas en el cuadro, una por línea (es opcional).
5. Pulsa **Generar** y luego **Descargar**.

La página junta todo en un solo archivo y quita los repetidos.

## Qué puedes pegar en el cuadro de IDs

- Texturas (texto largo que empieza con `eyJ0ZXh0dXJlcy...`)
- Enlaces de skins de `textures.minecraft.net`
- UUID de un jugador
- Nombre de un jugador

## Instalar el archivo en el servidor

1. Sube `custom_skulls.json` a:
   `plugins/Geyser-Velocity/custom_mappings/`
   (o `Geyser-Spigot` si no usas proxy).
2. Reinicia el servidor o el proxy completo.
3. Entra desde Bedrock. Si no cambia, sal y vuelve a entrar.

## Archivos del proyecto

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página |
| `css/style.css` | El diseño |
| `js/core.js` | Busca las cabezas y arma el archivo |
| `js/app.js` | Los botones y la carga de archivos |

## Límites

- Solo funciona con cabezas fijas, las que registras tú. Las cabezas de jugadores que cambian (un ranking, por ejemplo) seguirán saliendo como Steve.
- Cada cabeza hace un poco más pesado el pack de Geyser.
- Si un plugin guarda las cabezas de otra forma (por ejemplo con HeadDatabase), agrégalas a mano en el paso 4.

## Publicar la página en GitHub

1. Sube el contenido de esta carpeta al repositorio.
2. Entra a **Settings**, luego **Pages**.
3. En *Branch* elige `main` y `/ (root)`, y guarda.
4. En uno o dos minutos la página queda en:
   `https://edwardytb.github.io/custom_skulls/`

## Menús en Bedrock

Si además tus menús se ven cortados o desordenados en celular, hay otra herramienta que lo arregla:

**https://github.com/edwardytb/Geyser_menus/**

## Probado con

Geyser 2.12.1 en Velocity y kits de PlayerKits2.

## Licencia

Creado por edwardytb. Puedes usarlo gratis en tu servidor. Si te sirvió, un enlace a este repositorio se agradece.

No está afiliado a Mojang, Microsoft ni GeyserMC.
