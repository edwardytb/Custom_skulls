# custom_skulls

🇺🇸 English | [🇪🇸 Español](README.es.md)

**Generate `custom_skulls.json` for Geyser so custom player heads display properly on Bedrock.**

On Java servers with Geyser, custom heads in menus or kits (such as PlayerKits2) often show up as default Steve heads on Bedrock. This browser tool scans your configs and head entries to build a ready-to-use `custom_skulls.json` file.

* **Live Tool:** [edwardytb.github.io/Custom_skulls](https://edwardytb.github.io/Custom_skulls/)
* **Created by:** [edwardytb](https://github.com/edwardytb)

Everything runs locally in your browser—no files are uploaded to any server.

---

## 🚀 How to Use

1. **Open the tool:** Go to [edwardytb.github.io/Custom_skulls](https://edwardytb.github.io/Custom_skulls/).
2. **Load existing mappings (optional):** If you already have a `custom_skulls.json` file, load it first so you keep your current entries. Otherwise, skip this step.
3. **Add config files or folders:** Drag and drop your `.yml` files that use custom heads, or select an entire folder (for example, `plugins/PlayerKits2/kits/`).
4. **Paste individual heads (optional):** Add extra heads in the text box—one per line. Supported formats:
   * Base64 texture strings (starting with `eyJ0ZXh0dXJlcy`)
   * `textures.minecraft.net` URLs
   * Player UUIDs
   * Player usernames
5. **Generate and download:** Click **Generar**, then click **Descargar**. Combine your entries into one `custom_skulls.json` file and remove any duplicates.

---

## 🛠️ Server Setup

1. Upload `custom_skulls.json` to your Geyser custom mappings folder:
   * **Velocity:** `plugins/Geyser-Velocity/custom_mappings/`
   * **Spigot / Paper:** `plugins/Geyser-Spigot/custom_mappings/`
2. Do a full restart of your server or proxy.
3. Join from Bedrock and check your heads. If they still look like Steve, reconnect to the server.

---

## 📌 Good to Know

* **Static heads only:** This works for fixed heads you define. Dynamic player heads that change over time (like live leaderboards) will still appear as Steve.
* **Pack size:** Every custom head adds a bit of weight to the resource pack Geyser sends to Bedrock players.
* **Other plugins:** If a plugin stores head data in a format not auto-detected (such as HeadDatabase), paste those entries manually in Step 4.

---

## 📱 Chest Menus Broken on Mobile?

If your chest menus look cut off or misaligned on Bedrock phones, check out [Geyser_menus](https://github.com/edwardytb/Geyser_menus/).

---

## 🌐 Hosting Your Own Copy

Upload the project files to a GitHub repository, go to **Settings → Pages**, and set the source to the `main` branch and `/ (root)` folder.

---

## 📄 Compatibility & License

* **Tested with:** Geyser `2.12.1` on Velocity and PlayerKits2 kits.
* **Free to use:** Free for personal and server use. A link back to this repository is always appreciated.
* **Disclaimer:** Not affiliated with, endorsed by, or associated with Mojang Studios, Microsoft, or GeyserMC.
