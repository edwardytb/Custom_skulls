# custom_skulls

Página para crear el archivo `custom_skulls.json` de Geyser. Sirve para que las cabezas personalizadas de tus menús (los kits de PlayerKits2, por ejemplo) se vean bien en Bedrock y no salgan como la cabeza de Steve.

Es gratis, úsala en tu servidor. Hecha por edwardytb.

Funciona en tu navegador, no se sube ningún archivo a internet.

## Cómo usarla

1. Abre la página: https://edwardytb.github.io/custom_skulls/ (o abre `index.html` con doble clic).
2. Si ya tienes un `custom_skulls.json`, cárgalo. Si no, sáltate este paso.
3. Arrastra los `.yml` donde usas cabezas o elige la carpeta completa. Los kits de PlayerKits2 están en `plugins/PlayerKits2/kits/`.
4. Si tienes cabezas sueltas, pégalas en el cuadro, una por línea. Acepta texturas (el texto largo que empieza con `eyJ0ZXh0dXJlcy`), enlaces de `textures.minecraft.net`, UUID o nombres de jugador.
5. Pulsa **Generar** y luego **Descargar**. Junta todo en un solo archivo y quita los repetidos.

## Ponerlo en el servidor

1. Sube `custom_skulls.json` a `plugins/Geyser-Velocity/custom_mappings/` (o `Geyser-Spigot` si no usas proxy).
2. Reinicia el servidor o el proxy completo.
3. Entra desde Bedrock. Si no cambia, sal y vuelve a entrar.

## Cosas a tener en cuenta

- Solo sirve para cabezas fijas, las que registras tú. Las de jugadores que cambian (un ranking, por ejemplo) van a seguir saliendo como Steve.
- Cada cabeza hace un poco más pesado el pack de Geyser.
- Si un plugin guarda las cabezas de otra forma (con HeadDatabase, por ejemplo), pégalas a mano en el paso 4.

## ¿Los menús se ven mal en celular?

Si además de las cabezas tus cofres se ven cortados o desordenados, mira esto: https://github.com/edwardytb/Geyser_menus/

## Para publicar tu propia copia

Sube estos archivos a un repositorio y en **Settings, Pages** elige la rama `main` y `/ (root)`.

Lo probé con Geyser 2.12.1 en Velocity y kits de PlayerKits2.

## Licencia

Úsala gratis. Si te sirvió, un enlace a este repo se agradece. No tiene relación con Mojang, Microsoft ni GeyserMC.
