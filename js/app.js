/* ---- Interfaz ---- */
(function () {
  if (typeof document === "undefined") return;
  var $ = function (id) { return document.getElementById(id); };
  var estado, base, ultimoJson;

  function reiniciar() {
    estado = nuevoConjunto(); base = null; ultimoJson = "";
    $("fileList").innerHTML = ""; $("msgJson").textContent = ""; $("msgJson").className = "msg";
    $("extra").value = ""; $("stats").innerHTML = ""; $("out").hidden = true; $("out").textContent = "";
    $("msgOut").textContent = ""; $("btnDl").disabled = true; $("btnCopy").disabled = true;
    $("fileJson").value = ""; $("fileYml").value = ""; $("fileFolder").value = "";
  }

  function leer(file) {
    return new Promise(function (ok, fail) {
      var r = new FileReader();
      r.onload = function () { ok(String(r.result)); };
      r.onerror = function () { fail(r.error); };
      r.readAsText(file);
    });
  }

  function cargarJsonArchivo(file) {
    leer(file).then(function (t) {
      try {
        base = cargarJson(t, estado);
        var n = estado.profile.length + estado.skin_hash.length + estado.username.length + estado.uuid.length;
        $("msgJson").className = "msg ok";
        $("msgJson").textContent = "Cargado: " + file.name + " (" + n + " cabezas).";
      } catch (e) {
        $("msgJson").className = "msg warn";
        $("msgJson").textContent = "No se pudo leer ese archivo como JSON.";
      }
    });
  }

  function cargarYmls(lista) {
    var archivos = Array.prototype.filter.call(lista, function (f) { return /\.(ya?ml|txt)$/i.test(f.name); });
    Promise.all(archivos.map(function (f) {
      return leer(f).then(function (t) { return { nombre: f.webkitRelativePath || f.name, n: extraerDeTexto(t, estado) }; });
    })).then(function (res) {
      res.forEach(function (r) {
        var li = document.createElement("li");
        var a = document.createElement("span"); a.textContent = r.nombre;
        var b = document.createElement("span");
        b.textContent = r.n ? r.n + " nueva(s)" : "sin cabezas nuevas";
        li.appendChild(a); li.appendChild(b); $("fileList").appendChild(li);
      });
    });
  }

  function generar() {
    var sinProcesar = [], invalidas = 0, nuevasManual = 0;
    var copia = nuevoConjunto();
    Object.keys(estado).forEach(function (k) { copia[k] = estado[k].slice(); });
    $("extra").value.split(/\r?\n/).forEach(function (l) {
      var r = clasificarLinea(l, copia);
      if (r === "invalida") { invalidas++; sinProcesar.push(l.trim().slice(0, 40)); }
      else if (r && r !== "dup") nuevasManual++;
    });
    ultimoJson = construirJson(copia, base);
    $("out").textContent = ultimoJson; $("out").hidden = false;
    $("stats").innerHTML = "";
    [["Texturas (profile)", copia.profile.length], ["Hashes de skin", copia.skin_hash.length],
     ["Usernames", copia.username.length], ["UUID", copia.uuid.length]].forEach(function (p) {
      if (!p[1] && p[0] !== "Texturas (profile)") return;
      var d = document.createElement("div"); d.className = "stat";
      var b = document.createElement("b"); b.textContent = p[1];
      d.appendChild(b); d.appendChild(document.createTextNode(p[0]));
      $("stats").appendChild(d);
    });
    var total = copia.profile.length + copia.skin_hash.length + copia.username.length + copia.uuid.length;
    $("btnDl").disabled = total === 0; $("btnCopy").disabled = total === 0;
    if (!total) {
      $("msgOut").className = "msg warn";
      $("msgOut").textContent = "No se encontró ninguna cabeza. Revisa que los archivos tengan texturas.";
    } else {
      $("msgOut").className = invalidas ? "msg warn" : "msg ok";
      $("msgOut").textContent = invalidas
        ? "Listo, pero " + invalidas + " línea(s) manual(es) no se reconocieron y se ignoraron: " + sinProcesar.join(" | ")
        : "Listo. " + total + " cabeza(s) en total.";
    }
  }

  function descargar() {
    var blob = new Blob([ultimoJson], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "custom_skulls.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  function copiar() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(ultimoJson).then(function () {
        $("msgOut").className = "msg ok"; $("msgOut").textContent = "Copiado al portapapeles.";
      });
    }
  }

  function dropZone(id, handler) {
    var z = $(id);
    ["dragenter", "dragover"].forEach(function (ev) {
      z.addEventListener(ev, function (e) { e.preventDefault(); z.classList.add("over"); });
    });
    ["dragleave", "drop"].forEach(function (ev) {
      z.addEventListener(ev, function (e) { e.preventDefault(); z.classList.remove("over"); });
    });
    z.addEventListener("drop", function (e) { handler(e.dataTransfer.files); });
  }

  reiniciar();
  $("fileJson").addEventListener("change", function (e) { if (e.target.files[0]) cargarJsonArchivo(e.target.files[0]); });
  $("fileYml").addEventListener("change", function (e) { cargarYmls(e.target.files); });
  $("fileFolder").addEventListener("change", function (e) { cargarYmls(e.target.files); });
  $("btnFolder").addEventListener("click", function () { $("fileFolder").click(); });
  dropZone("dropJson", function (f) { if (f[0]) cargarJsonArchivo(f[0]); });
  dropZone("dropYml", cargarYmls);
  $("btnGen").addEventListener("click", generar);
  $("btnDl").addEventListener("click", descargar);
  $("btnCopy").addEventListener("click", copiar);
  $("btnReset").addEventListener("click", reiniciar);
})();
