// © 2026 AmilcarGit. Todos los derechos reservados. Ver LICENSE.
const crypto = require("crypto");

module.exports = (req, res) => {
  const secret = process.env.RETO_SECRET;
  if (!secret) return res.status(500).json({ error: "Falta configuración" });
  const datos = Date.now() + "." + crypto.randomBytes(8).toString("hex");
  const firma = crypto.createHmac("sha256", secret).update(datos).digest("hex");
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ reto: datos + "." + firma });
};
