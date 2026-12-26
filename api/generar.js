// © 2026 AmilcarGit. Todos los derechos reservados. Ver LICENSE.
const BASE = { "General": 165, "Punto rojo": 155, "Mira 2x": 145, "Mira 4x": 135, "Francotirador": 90, "Mirada libre": 130 };
const GAMA = { baja: 12, media: 0, alta: -12 };
const ESTILO = { rusher: 15, equilibrado: 0, sniper: -20 };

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
  if (!Object.hasOwn(GAMA, gama) || !Object.hasOwn(ESTILO, estilo) || !["mira", "normal"].includes(objetivo)) {
    return res.status(400).json({ error: "Parámetros no válidos" });
  }
  if (!retoValido(req.headers["x-reto"], req.headers["x-n"])) {
    return res.status(403).json({ error: "Verificación fallida" });
  }
  const datos = {};
  for (const [nombre, valor] of Object.entries(BASE)) {
    const azar = Math.floor(Math.random() * 11) - 5;
    const extra = objetivo === "mira" && (nombre === "General" || nombre === "Punto rojo") ? 15 : 0;
    datos[nombre] = Math.max(0, Math.min(200, valor + GAMA[gama] + ESTILO[estilo] + extra + azar));
  }
  if (objetivo === "mira") datos["Botón de disparo (%)"] = 45 + Math.floor(Math.random() * 11);
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(datos);
};
