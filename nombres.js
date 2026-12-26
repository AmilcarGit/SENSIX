// © 2026 AmilcarGit. Todos los derechos reservados. Ver LICENSE.
(() => {
  const el = id => document.getElementById(id);
  const MAX = 12;
  const ABC = "abcdefghijklmnopqrstuvwxyz";
  const mapa = letras => { const l = [...letras]; return t => [...t.toLowerCase()].map(c => l[ABC.indexOf(c)] || c).join(""); };
  const mini = mapa("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ");
  const asia = mapa("卂乃匚ᗪ乇千Ꮆ卄丨ﾌҜㄥ爪几ㄖ卩Ɋ尺丂ㄒㄩᐯ山乂ㄚ乙");
  const griego = mapa("αв¢∂єƒgнιנкℓмησρqяѕтυνωxуz");
  const ancho = t => [...t].map(c => /[!-~]/.test(c) ? String.fromCodePoint(c.charCodeAt(0) + 0xFEE0) : c).join("");

  const estilos = [
    t => t, mini, asia, griego, ancho,
    t => "亗" + mini(t) + "亗",
    t => "꧁" + t + "꧂",
    t => "么" + mini(t) + "ツ",
    t => "乂" + t + "乂",
    t => "『" + mini(t) + "』",
    t => "☠" + t + "☠",
    t => mini(t) + "々",
    t => "★彡" + t + "彡★"
  ];
  const simbolos = ["亗", "ツ", "么", "乂", "々", "☠", "★", "✞", "♛", "⚡", "『", "』", "꧁", "꧂", "彡", "ℳ"];
  // Espacio invisible (U+3164): el juego no acepta el espacio normal
  const limpio = t => t.trim().replace(/ /g, "\u3164");
  const largo = t => [...t].length;

  let favoritos = [];
  try { favoritos = JSON.parse(localStorage.getItem("sensix-fav")) || []; } catch {}

  async function copiar(texto, boton) {
    const antes = boton.textContent;
    try { await navigator.clipboard.writeText(texto); boton.textContent = "¡Copiado!"; }
    catch { boton.textContent = "Error"; }
    setTimeout(() => boton.textContent = antes, 1200);
  }

  let elegido = "";
  function previa(nick) {
    elegido = nick;
    el("previa").textContent = nick || "SENSIX";
    el("cuenta").textContent = largo(nick) + "/" + MAX + (largo(nick) > MAX ? " · muy largo" : "");
  }

  function fila(nick) {
    const d = document.createElement("div");
    d.className = "nick";
    const s = document.createElement("span");
    s.textContent = nick;
    s.onclick = () => previa(nick);
    const n = document.createElement("small");
    n.textContent = largo(nick) + "/" + MAX;
    if (largo(nick) > MAX) n.className = "mal";
    const f = document.createElement("button");
    const es = favoritos.includes(nick);
    f.textContent = es ? "★" : "☆";
    f.setAttribute("aria-label", es ? "Quitar de favoritos" : "Guardar en favoritos");
    f.onclick = () => {
      favoritos = es ? favoritos.filter(x => x !== nick) : [...favoritos, nick].slice(-20);
      try { localStorage.setItem("sensix-fav", JSON.stringify(favoritos)); } catch {}
      pintar();
    };
    const c = document.createElement("button");
    c.textContent = "Copiar";
    c.onclick = () => copiar(nick, c);
    d.append(s, n, f, c);
    return d;
  }

  function pintar() {
    const base = limpio(el("nombre").value) || "SENSIX";
    el("estilos").replaceChildren(...estilos.map(e => fila(e(base))));
    el("favoritos").replaceChildren(...favoritos.map(fila));
    el("t-fav").hidden = !favoritos.length;
  }

  el("nombre").oninput = () => { previa(limpio(el("nombre").value)); pintar(); };
  for (const s of simbolos) {
    const b = document.createElement("button");
    b.textContent = s;
    b.onclick = () => previa(elegido + s);
    el("chips").append(b);
  }
  el("copiar-nombre").onclick = e => copiar(elegido || "SENSIX", e.target);
  el("sorpresa").onclick = () => {
    const base = limpio(el("nombre").value) || "SENSIX";
    const azar = a => a[Math.floor(Math.random() * a.length)];
    const s = azar(simbolos.slice(0, 10));
    const opciones = [mini, asia, griego].flatMap(e => [s + e(base) + s, e(base) + s]).filter(n => largo(n) <= MAX);
    previa(opciones.length ? azar(opciones) : [...base].slice(0, MAX).join(""));
  };

  for (const v of ["sensi", "nombres"]) {
    el("tab-" + v).onclick = () => {
      for (const o of ["sensi", "nombres"]) {
        el("v-" + o).hidden = o !== v;
        el("tab-" + o).setAttribute("aria-selected", o === v);
      }
    };
  }
  previa("");
  pintar();
})();
