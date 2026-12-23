const menu = document.getElementById("startMenu");
const win = document.getElementById("appWindow");
const title = document.getElementById("windowTitle");
const content = document.getElementById("windowContent");

function toggleMenu(force) {
  menu.classList.toggle(
    "hidden",
    force === undefined
      ? !menu.classList.contains("hidden")
      : !force
  );
}

function openApp(name) {
  toggleMenu(false);
  win.classList.remove("hidden");

  // Escritorio Ubuntu
  if (name === "files") {
    title.textContent = "Escritorio Linux";

    content.innerHTML = `
      <div style="padding:25px;text-align:center">
        <h2>Conectar con Ubuntu</h2>
        <p>Enciende tu ordenador remoto.</p>

        <button id="startComputer"
          style="padding:15px 25px;background:#0078d4;color:white;border:0;border-radius:8px;cursor:pointer">
          ENCENDER ORDENADOR
        </button>

        <p id="computerStatus"></p>
      </div>
    `;

    document.getElementById("startComputer").onclick = async () => {
      const status = document.getElementById("computerStatus");

      const usuario = prompt("Usuario:");
      if (usuario === null) return;

      const password = prompt("Contraseña:");
      if (password === null) return;

      const button = document.getElementById("startComputer");
      button.disabled = true;
      status.textContent = "Solicitando encendido...";

      try {
        const credentials = btoa(
          unescape(encodeURIComponent(usuario + ":" + password))
        );

        const response = await fetch("/api/start-computer", {
          method: "POST",
          headers: {
            "Authorization": "Basic " + credentials
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "No se pudo encender");
        }

        status.textContent =
          "Solicitud enviada. Esperando a que Ubuntu arranque...";

        setTimeout(() => {
          status.innerHTML = `
            <p>Prueba a abrir el escritorio:</p>
            <a href="https://sturdy-space-invention-4q979w9j7jjj279g4-8080.app.github.dev/vnc.html"
               target="_blank"
               style="display:inline-block;padding:12px 20px;background:#0078d4;color:white;border-radius:8px;text-decoration:none">
               ABRIR UBUNTU
            </a>
          `;
          button.disabled = false;
        }, 20000);

      } catch (error) {
        status.textContent = "Error: " + error.message;
        button.disabled = false;
      }
    };

    return;
  }

  // Aplicaciones de CloudDesk TV
  const apps = {
    notes: [
      "Bloc de notas",
      "<textarea placeholder='Escribe aquí tus notas...'></textarea>"
    ],
    terminal: [
      "Terminal",
      "<h2>Terminal remota</h2><p>Próximamente.</p>"
    ],
    connect: [
      "Conectar Cloud PC",
      "<h2>Ordenador en la nube</h2><p>Ubuntu está disponible desde el explorador.</p>"
    ],
    about: [
      "Acerca de CloudDesk TV",
      "<h2>CloudDesk TV</h2><p>Escritorio web adaptable.</p>"
    ]
  };

  const app = apps[name] || apps.about;
  title.textContent = app[0];
  content.innerHTML = app[1];
}

// Botones principales
document.getElementById("startButton").addEventListener("click", () => {
  toggleMenu();
});

document.getElementById("openStart").addEventListener("click", () => {
  toggleMenu(true);
});

document.getElementById("closeWindow").addEventListener("click", () => {
  win.classList.add("hidden");
});

document.querySelectorAll("[data-app]").forEach(el => {
  el.addEventListener("click", () => openApp(el.dataset.app));
});

// Tecla Escape
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    toggleMenu(false);
    win.classList.add("hidden");
  }
});

// Reloj
function updateClock() {
  document.getElementById("clock").textContent =
    new Intl.DateTimeFormat("es-ES", {
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date());
}

updateClock();
setInterval(updateClock, 15000);