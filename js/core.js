/* ---- Lógica (sin DOM, probada con Node) ---- */
var B64_RE = /[A-Za-z0-9+\/]{80,}={0,2}/g;
var HASH_URL_RE = /textures\.minecraft\.net\/texture\/([0-9a-fA-F]{40,64})/g;
var UUID_RE = /^[0-9a-fA-F]{8}-?[0-9a-fA-F]{4}-?[0-9a-fA-F]{4}-?[0-9a-fA-F]{4}-?[0-9a-fA-F]{12}$/;
var HASH_RE = /^[0-9a-fA-F]{40,64}$/;
var NAME_RE = /^[A-Za-z0-9_.]{3,17}$/;

function esTextura(v) {
  try {
    var pad = v + "=".repeat((4 - (v.length % 4)) % 4);
    var d = atob(pad);
    return d.indexOf("textures") !== -1 && d.indexOf("SKIN") !== -1;
  } catch (e) { return false; }
}

function nuevoConjunto() {
  return { profile: [], skin_hash: [], username: [], uuid: [] };
}

function agregar(set, tipo, valor) {
  if (!valor) return false;
  if (tipo === "skin_hash") valor = valor.toLowerCase();
  if (set[tipo].indexOf(valor) !== -1) return false;
  set[tipo].push(valor);
  return true;
}

/* Saca texturas y hashes de un texto YAML cualquiera. Devuelve cuántas nuevas aportó. */
function extraerDeTexto(texto, set) {
  var nuevas = 0, m;
  var b = texto.match(B64_RE) || [];
  b.forEach(function (v) { if (esTextura(v) && agregar(set, "profile", v)) nuevas++; });
  HASH_URL_RE.lastIndex = 0;
  while ((m = HASH_URL_RE.exec(texto)) !== null) {
    if (agregar(set, "skin_hash", m[1])) nuevas++;
  }
  return nuevas;
}

/* Interpreta una línea escrita a mano. */
function clasificarLinea(linea, set) {
  linea = linea.trim();
  if (!linea || linea.charAt(0) === "#") return null;
  var m;
  HASH_URL_RE.lastIndex = 0;
  if ((m = HASH_URL_RE.exec(linea)) !== null) return agregar(set, "skin_hash", m[1]) ? "skin_hash" : "dup";
  if (linea.length >= 80 && esTextura(linea)) return agregar(set, "profile", linea) ? "profile" : "dup";
  if (UUID_RE.test(linea)) return agregar(set, "uuid", linea) ? "uuid" : "dup";
  if (HASH_RE.test(linea)) return agregar(set, "skin_hash", linea) ? "skin_hash" : "dup";
  if (NAME_RE.test(linea)) return agregar(set, "username", linea) ? "username" : "dup";
  return "invalida";
}

/* Carga un custom_skulls.json existente dentro del conjunto. Devuelve el objeto original. */
function cargarJson(texto, set) {
  var obj = JSON.parse(texto);
  var sk = (obj && obj.skulls) || {};
  ["profile", "skin_hash", "username", "uuid"].forEach(function (k) {
    (sk[k] || []).forEach(function (v) { agregar(set, k, String(v)); });
  });
  return obj;
}

function construirJson(set, base) {
  var out = {};
  if (base && typeof base === "object") {
    Object.keys(base).forEach(function (k) { if (k !== "skulls") out[k] = base[k]; });
  }
  if (out.format_version === undefined) out.format_version = 1;
  var otros = {};
  if (base && base.skulls) {
    Object.keys(base.skulls).forEach(function (k) {
      if (["profile", "skin_hash", "username", "uuid"].indexOf(k) === -1) otros[k] = base.skulls[k];
    });
  }
  var skulls = {};
  ["profile", "skin_hash", "username", "uuid"].forEach(function (k) {
    if (set[k].length) skulls[k] = set[k].slice();
  });
  Object.keys(otros).forEach(function (k) { skulls[k] = otros[k]; });
  out.skulls = skulls;
  return JSON.stringify(out, null, 2);
}
