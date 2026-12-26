// © 2026 AmilcarGit. Todos los derechos reservados. Ver LICENSE.
// Puntos medios de rangos publicados por guías (no son valores oficiales de Garena)
const BASE = {
  "General":       { baja: 192, media: 182, alta: 172 },
  "Punto rojo":    { baja: 187, media: 177, alta: 166 },
  "Mira 2x":       { baja: 180, media: 165, alta: 155 },
  "Mira 4x":       { baja: 165, media: 150, alta: 135 },
  "Francotirador": { baja: 95,  media: 92,  alta: 85 },
  "Mirada libre":  { baja: 157, media: 132, alta: 110 }
};
const ESTILO = { rusher: 8, equilibrado: 0, sniper: -12 };

const crypto = require("crypto");

// Protección contra bots: reto firmado (vence en 5 min) + prueba de trabajo
function retoValido(reto, n) {
  const secret = process.env.RETO_SECRET;
  if (!secret || typeof reto !== "string" || !/^\d{1,9}$/.test(n)) return false;
  const [ts, sal, firma = ""] = reto.split(".");
  const buena = crypto.createHmac("sha256", secret).update(ts + "." + sal).digest("hex");
  if (firma.length !== buena.length || !crypto.timingSafeEqual(Buffer.from(firma), Buffer.from(buena))) return false;
  if (!(Date.now() - Number(ts) < 300000)) return false;
  return crypto.createHash("sha256").update(reto + n).digest("hex").startsWith("000");
}

module.exports = (req, res) => {
  const { gama, estilo, objetivo = "normal" } = req.query;
  if (!["baja", "media", "alta"].includes(gama) || !Object.hasOwn(ESTILO, estilo) || !["mira", "normal"].includes(objetivo)) {
    return res.status(400).json({ error: "Parámetros no válidos" });
  }
  if (!retoValido(req.headers["x-reto"], req.headers["x-n"])) {
    return res.status(403).json({ error: "Verificación fallida" });
  }
  const datos = {};
  for (const [nombre, valores] of Object.entries(BASE)) {
    const extra = objetivo === "mira" && (nombre === "General" || nombre === "Punto rojo") ? 5 : 0;
    datos[nombre] = Math.min(200, valores[gama] + ESTILO[estilo] + extra);
  }
  if (objetivo === "mira") datos["Botón de disparo (%)"] = 50;
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(datos);
};
