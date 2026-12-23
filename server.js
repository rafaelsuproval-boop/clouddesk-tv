const express = require("express");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

// Comprobar que CloudDesk TV funciona
app.get("/api/health", (req, res) => {
  res.json({ ok: true, name: "CloudDesk TV" });
});

// Comprobar usuario y contraseña
function comprobarAcceso(req, res, next) {
  const usuarioCorrecto = process.env.CLOUDDESK_USER;
  const passwordCorrecta = process.env.CLOUDDESK_PASSWORD;

  if (!usuarioCorrecto || !passwordCorrecta) {
    return res.status(503).json({
      error: "Falta configurar el acceso privado en Render"
    });
  }

  const cabecera = req.headers.authorization || "";

  if (!cabecera.startsWith("Basic ")) {
    res.set("WWW-Authenticate", 'Basic realm="CloudDesk TV"');
    return res.status(401).json({ error: "Acceso privado requerido" });
  }

  let usuarioRecibido;
  let passwordRecibida;

  try {
    const datos = Buffer.from(cabecera.slice(6), "base64").toString();
    const separador = datos.indexOf(":");

    if (separador === -1) {
      return res.status(401).json({ error: "Acceso no autorizado" });
    }

    usuarioRecibido = datos.slice(0, separador);
    passwordRecibida = datos.slice(separador + 1);
  } catch {
    return res.status(401).json({ error: "Acceso no autorizado" });
  }

  function comparar(a, b) {
    const primero = Buffer.from(a);
    const segundo = Buffer.from(b);

    return primero.length === segundo.length &&
      crypto.timingSafeEqual(primero, segundo);
  }

  if (
    !comparar(usuarioRecibido, usuarioCorrecto) ||
    !comparar(passwordRecibida, passwordCorrecta)
  ) {
    return res.status(401).json({ error: "Acceso no autorizado" });
  }

  next();
}

// Solicitar encendido del ordenador remoto
app.post("/api/start-computer", comprobarAcceso, async (req, res) => {
  try {
    const token = process.env.GITHUB_TOKEN;
    const codespace = process.env.GITHUB_CODESPACE_NAME;

    if (!token || !codespace) {
      return res.status(503).json({
        error: "Falta configurar GitHub en Render"
      });
    }

    const response = await fetch(
      `https://api.github.com/user/codespaces/${encodeURIComponent(codespace)}/start`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28"
        }
      }
    );

    if (!response.ok) {
      console.error("GitHub no pudo iniciar el Codespace. Estado:", response.status);

      return res.status(response.status).json({
        error: "GitHub no pudo iniciar el ordenador",
        status: response.status
      });
    }

    const data = await response.json();

    res.json({
      ok: true,
      message: "Solicitud de encendido enviada",
      codespace: data.name
    });

  } catch (error) {
    console.error("Error al iniciar el ordenador:", error.message);

    res.status(500).json({
      error: "No se pudo contactar con GitHub"
    });
  }
});

// Página principal
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("CloudDesk TV funcionando en " + PORT);
});