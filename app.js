const menu = document.getElementById("startMenu");
const win = document.getElementById("appWindow");
const title = document.getElementById("windowTitle");
const content = document.getElementById("windowContent");

function toggleMenu(force) {
  menu.classList.toggle("hidden", force === undefined ? !menu.classList.contains("hidden") : !force);
}
function openApp(name) {
  toggleMenu(false);
  win.classList.remove("hidden");
  const apps = {
    files: ["Explorador de archivos", `<h2>Este dispositivo</h2><p>El explorador de CloudDesk estará conectado al almacenamiento de tu sesión cuando configuremos el servidor remoto.</p><ul><li>Documentos</li><li>Descargas</li><li>Imágenes</li></ul><p><strong>Estado:</strong> interfaz de demostración.</p>`],
    notes: ["Bloc de notas", `<h2>Bloc de notas</h2><textarea placeholder="Escribe aquí tus notas..."></textarea><p>En esta primera versión, las notas no se guardan en la nube.</p>`],
    terminal: ["Terminal", `<h2>Terminal remota</h2><p>La terminal real se conectará a un servidor Linux privado en una fase posterior.</p><div class="terminal-box">CloudDesk TV — terminal de demostración<br>Conexión remota: todavía no configurada<br>$ _</div>`],
    connect: ["Conectar Cloud PC", `<h2>Ordenador en la nube</h2><p>Este módulo permitirá abrir una sesión de escritorio remoto.</p><p><strong>Importante:</strong> todavía no hay un servidor Windows/Linux conectado. Render aloja la web, pero no sustituye al ordenador remoto.</p><p>Próximo paso: desplegar un servidor compatible con escritorio remoto y protegerlo con autenticación.</p>`],
    about: ["Acerca de CloudDesk TV", `<h2>CloudDesk TV</h2><p>Un escritorio web adaptable a Smart TV, ordenador, tablet y móvil.</p><p>Versión 0.1 — shell visual.</p><p>No es Windows ni arranca archivos .exe. La conexión a un sistema operativo remoto se añadirá por separado.</p>`]
  };
  const app = apps[name] || apps.about;
  title.textContent = app[0];
  content.innerHTML = app[1];
}
document.getElementById("startButton").addEventListener("click", () => toggleMenu());
document.getElementById("openStart").addEventListener("click", () => toggleMenu(true));
document.getElementById("closeWindow").addEventListener("click", () => win.classList.add("hidden"));
document.querySelectorAll("[data-app]").forEach(el => el.addEventListener("click", () => openApp(el.dataset.app)));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { toggleMenu(false); win.classList.add("hidden"); }
});
function updateClock() {
  document.getElementById("clock").textContent = new Intl.DateTimeFormat("es-ES", {hour:"2-digit", minute:"2-digit"}).format(new Date());
}
updateClock(); setInterval(updateClock, 15000);
