# CloudDesk TV — versión inicial

CloudDesk TV es una interfaz web experimental de escritorio, pensada para abrirse desde navegadores de Smart TV y otros dispositivos.

## Qué incluye esta versión

- Escritorio adaptable a pantallas grandes y pequeñas.
- Barra de tareas y menú Inicio.
- Ventanas de demostración: Archivos, Bloc de notas, Terminal y Cloud PC.
- Backend Node.js/Express con endpoint `/api/health`.
- Preparado para desplegar como servicio web en Render.

## Qué NO incluye todavía

Esta versión **no es Windows**, no ejecuta programas `.exe` y no incluye un ordenador remoto. La interfaz es una primera capa visual. Para tener un sistema operativo real habrá que contratar o configurar una máquina remota (Linux o Windows), añadir autenticación y conectar un protocolo de escritorio remoto seguro.

Render sirve la aplicación web; no debe tratarse como proveedor de una máquina Windows de escritorio. Cloudinary no es necesario para esta primera versión: se puede añadir más adelante si necesitamos alojar imágenes o recursos multimedia.

## Ejecutar en local

Requiere Node.js 18 o posterior.

```bash
npm install
npm start
```

Abre `http://localhost:3000`.

## Publicar en GitHub y Render

1. Crea un repositorio en GitHub y sube todos los archivos de esta carpeta.
2. En Render, crea un **New Web Service** y conecta ese repositorio.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Usa el plan y configuración que prefieras; el servicio necesita permitir tráfico HTTP entrante.
6. Abre la URL HTTPS de Render desde el navegador de tu Smart TV.

## Siguiente fase recomendada

1. Añadir inicio de sesión y sesiones privadas.
2. Crear un servidor remoto separado (primero Linux para validar el escritorio remoto).
3. Integrar Apache Guacamole o una solución RDP/VNC equivalente detrás de HTTPS.
4. Restringir el acceso con autenticación fuerte; nunca exponer RDP/VNC directamente a Internet.
5. Evaluar una máquina Windows licenciada si necesitas ejecutar aplicaciones Windows reales.

## Seguridad

No pongas contraseñas, claves API ni credenciales en el frontend ni en GitHub. Usa variables de entorno y autenticación. No publiques una terminal remota sin protección.
