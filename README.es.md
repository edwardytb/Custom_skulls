# custom_skulls

[🇺🇸 English](README.md) | 🇪🇸 Español

**Genera el archivo `custom_skulls.json` para Geyser y evita que las cabezas personalizadas salgan como Steve en Bedrock.**

En servidores de Java con Geyser, las cabezas de menús o kits (como los de PlayerKits2) suelen verse como la cabeza de Steve en Bedrock. Esta herramienta crea tu `custom_skulls.json` a partir de tus archivos y entradas de cabezas.

* **Herramienta web:** [edwardytb.github.io/Custom_skulls](https://edwardytb.github.io/Custom_skulls/)
* **Hecho por:** [edwardytb](https://github.com/edwardytb)

Todo ocurre en tu navegador: ningún archivo se sube a internet.

---

## 🚀 Cómo usarla

1. **Abre la página:** Entra a [edwardytb.github.io/Custom_skulls](https://edwardytb.github.io/Custom_skulls/).
2. **Carga tu archivo actual (opcional):** Si ya tienes un `custom_skulls.json`, cárgalo primero para no perder lo que ya tenías. Si no, pasa al siguiente paso.
3. **Sube tus archivos o carpetas:** Arrastra los `.yml` donde uses cabezas o selecciona una carpeta completa (por ejemplo, `plugins/PlayerKits2/kits/`).
4. **Agrega cabezas sueltas (opcional):** Si tienes cabezas aparte, escríbelas en el cuadro, una por línea. Puedes usar:
   * Cadenas de textura (las que empiezan con `eyJ0ZXh0dXJlcy`)
   * Enlaces de `textures.minecraft.net`
   * UUID de jugador
   * Nombres de jugador
5. **Genera y descarga:** Haz clic en **Generar** y luego en **Descargar**. Reúne todo en un solo `custom_skulls.json` y borra las entradas repetidas.

---

## 🛠️ Instalar en el servidor

1. Sube `custom_skulls.json` a la carpeta de mapeos de Geyser:
   * **Velocity:** `plugins/Geyser-Velocity/custom_mappings/`
   * **Spigot / Paper:** `plugins/Geyser-Spigot/custom_mappings/`
2. Reinicia por completo el servidor o el proxy.
3. Entra desde Bedrock y revisa las cabezas. Si siguen viéndose como Steve, sal y vuelve a entrar.

---

## 📌 Ten en cuenta

* **Solo cabezas fijas:** Funciona con cabezas estáticas que tú defines. Las que cambian según el jugador o el momento (como un top o ranking en vivo) seguirán saliendo como Steve.
* **Tamaño del pack:** Mientras más cabezas agregues, un poco más pesado será el pack que descarga Bedrock.
* **Otros plugins:** Si un plugin guarda las cabezas de otra manera (por ejemplo, HeadDatabase), pégalas a mano en el paso 4.

---

## 📱 ¿Los menús de cofre se ven mal en celular?

Si además de las cabezas los menús de cofre salen cortados o desordenados en móvil, revisa [Geyser_menus](https://github.com/edwardytb/Geyser_menus/).

---

## 🌐 Publicar tu propia copia

Sube los archivos a un repositorio de GitHub, entra en **Settings → Pages** y selecciona la rama `main` y la carpeta `/ (root)`.

---

## 📄 Compatibilidad y licencia

* **Probado en:** Geyser `2.12.1` en Velocity y kits de PlayerKits2.
* **Uso libre:** Úsalo gratis en tu servidor. Si te ayuda, se agradece un enlace a este repositorio.
* **Aviso:** Este proyecto no tiene relación con Mojang Studios, Microsoft ni GeyserMC.
