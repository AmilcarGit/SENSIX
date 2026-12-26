// © 2026 AmilcarGit. Todos los derechos reservados. Ver LICENSE.
const BASE = { "General": 165, "Punto rojo": 155, "Mira 2x": 145, "Mira 4x": 135, "Francotirador": 90, "Mirada libre": 130 };
const GAMA = { baja: 12, media: 0, alta: -12 };
const ESTILO = { rusher: 15, equilibrado: 0, sniper: -20 };

module.exports = (req, res) => {
  const { gama, estilo, objetivo = "normal" } = req.query;
  if (!Object.hasOwn(GAMA, gama) || !Object.hasOwn(ESTILO, estilo) || !["mira", "normal"].includes(objetivo)) {
    return res.status(400).json({ error: "Parámetros no válidos" });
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
