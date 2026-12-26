// © 2026 AmilcarGit. Todos los derechos reservados. Ver LICENSE.
const BASE = { "General": 165, "Punto rojo": 155, "Mira 2x": 145, "Mira 4x": 135, "Francotirador": 90, "Mirada libre": 130 };
const GAMA = { baja: 12, media: 0, alta: -12 };
const ESTILO = { rusher: 15, equilibrado: 0, sniper: -20 };

module.exports = (req, res) => {
  const { gama, estilo } = req.query;
  if (!Object.hasOwn(GAMA, gama) || !Object.hasOwn(ESTILO, estilo)) {
    return res.status(400).json({ error: "Parámetros no válidos" });
  }
  const datos = {};
  for (const [nombre, valor] of Object.entries(BASE)) {
    const azar = Math.floor(Math.random() * 11) - 5;
    datos[nombre] = Math.max(0, Math.min(200, valor + GAMA[gama] + ESTILO[estilo] + azar));
  }
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(datos);
};
