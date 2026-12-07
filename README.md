
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/css-%23663399?style=for-the-badge&logo=CSS&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2306B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![GitHub](https://img.shields.io/badge/github-%23181717?style=for-the-badge&logo=github&logoColor=white)
![Git](https://img.shields.io/badge/git-%23F03C2E?style=for-the-badge&logo=git&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000?style=for-the-badge&logo=vercel&logoColor=white)

# 📝 TaskFlow

> Organiza y gestiona tus tareas diarias de forma sencilla.

TaskFlow es una aplicación web de gestión de tareas desarrollada durante las prácticas del Bootcamp de Corner Estudios.

El proyecto ha evolucionado desde una aplicación frontend con almacenamiento local hasta una arquitectura cliente-servidor, incorporando una API REST desarrollada con Node.js y Express.

## Características

- Creación, edición y eliminación de tareas.
- Marcado de tareas como completadas o pendientes.
- Incorporación de descripciones y prioridades.
- Buscador independiente de mayúsculas y acentos.
- Filtrado combinado por estado y prioridad.
- Estadísticas y barra de progreso en tiempo real.
- Comunicación asíncrona con una API REST.
- Gestión visual de estados de carga, éxito y error.
- Manejo centralizado de excepciones.
- Diseño responsive para móviles, tablets y ordenadores.
- Accesibilidad mediante teclado y atributos ARIA.
- Animaciones y adaptación al movimiento reducido.

## Tecnologías

| Frontend | Uso |
|----------|-----|
| HTML5 | Estructura semántica |
| CSS | Estilos y diseño responsive |
| JavaScript | Lógica y funcionalidad |
| Tailwind CSS | Diseño mediante clases de utilidad |
| Fetch API | Comunicación HTTP asíncrona |

| Backend | Uso |
|---------|-----|
| Node.js | Entorno de ejecución |
| Express | Desarrollo de la API REST |
| CORS | Comunicación entre diferentes orígenes |
| dotenv | Gestión de variables de entorno |
| Nodemon | Reinicio automático durante el desarrollo |
| JSON | Intercambio de datos |

| Herramientas auxiliares | Uso |
|------------------------|-----|
| Visual Studio Code | Desarrollo del código |
| Git | Control de versiones |
| GitHub | Gestión del repositorio |
| GitHub Projects | Planificación y seguimiento |
| Figma | Diseño del wireframe |
| npm | Gestión de dependencias |
| Thunder Client | Pruebas de integración de la API |
| Chrome DevTools | Pruebas y depuración |
| Live Server | Ejecución local del frontend |
| Vercel | Despliegue de la versión frontend inicial |

---

## Arquitectura de la aplicación

TaskFlow utiliza una arquitectura cliente-servidor con separación de responsabilidades.

```mermaid
flowchart TD
    A["Frontend: HTML, CSS y JavaScript"]
    B["Capa de red: client.js"]
    C["Express y middleware"]
    D["Routes"]
    E["Controllers"]
    F["Services"]
    G["Almacenamiento en memoria"]

    A <--> B
    B <-->|HTTP / JSON| C
    C <--> D
    D <--> E
    E <--> F
    F <--> G
```

### Responsabilidades de cada capa

| Capa | Responsabilidad |
|------|----------------|
| Frontend | Interfaz, eventos, filtros y estadísticas |
| API Client | Centralización de peticiones HTTP |
| Routes | Definición de endpoints |
| Controllers | Validación de datos y respuestas HTTP |
| Services | Lógica de negocio y gestión de tareas |
| Config | Configuración de variables de entorno |
| Middleware | Procesamiento de peticiones y excepciones |

## Estructura del proyecto

```text
TaskFlow/
├── index.html
├── style.css
├── app.js
├── tailwind-input.css
├── tailwind.css
├── package.json
├── package-lock.json
├── .gitignore
├── src/
│   └── api/
│       └── client.js
├── server/
│   ├── package.json
│   ├── package-lock.json
│   ├── .env
│   └── src/
│       ├── index.js
│       ├── config/
│       │   └── env.js
│       ├── routes/
│       │   └── task.routes.js
│       ├── controllers/
│       │   └── task.controller.js
│       └── services/
│           └── task.service.js
├── docs/
│   ├── ai/
│   ├── design/
│   │   └── wireframe-taskflow.png
│   ├── pruebas-api.md
│   └── thunder-collection-taskflow.json
└── README.md
```

El archivo `.env` se crea localmente y está excluido del repositorio mediante `.gitignore`.

## Diseño de la interfaz

### Diseño inicial

El diseño inicial se ha elaborado mediante Figma.

![Wireframe inicial de TaskFlow](docs/design/wireframe-taskflow.png)

### Diseño actualizado — Fase 3

Representación visual de la interfaz actualizada, incorporando las nuevas funcionalidades del proyecto y los estados de comunicación con la API REST.

![Diseño actualizado de TaskFlow](docs/design/wireframe-taskflow-v2.png)

La interfaz combina CSS personalizado y clases de utilidad de Tailwind CSS.


## Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Git.
- Visual Studio Code.
- Extensión Live Server.

### 1. Clonar el repositorio

```bash
git clone https://github.com/melisaburgos/TaskFlow.git
cd TaskFlow
```

### 2. Instalar las dependencias del frontend

```bash
npm install
```

### 3. Compilar Tailwind CSS

```bash
npx @tailwindcss/cli -i ./tailwind-input.css -o ./tailwind.css
```

### 4. Instalar las dependencias del backend

```bash
cd server
npm install
```

### 5. Configurar las variables de entorno

Crear un archivo `.env` dentro de la carpeta `server` con el siguiente contenido:

```env
PORT=3000
```

La configuración se carga mediante dotenv y se valida antes de iniciar el servidor.

### 6. Iniciar el backend

Desde la carpeta `server`:

```bash
npm run dev
```

El servidor estará disponible en:

http://localhost:3000/api/v1/tasks

### 7. Iniciar el frontend

Abrir `index.html` mediante la extensión Live Server de Visual Studio Code.

Dirección habitual:

http://127.0.0.1:5500/index.html

El frontend y el backend deben permanecer activos simultáneamente.

## API REST

URL base:

```text
http://localhost:3000/api/v1/tasks
```

### Endpoints

| Método | Endpoint | Descripción | Respuesta correcta |
|--------|----------|-------------|--------------------|
| GET | /api/v1/tasks | Consultar tareas | 200 OK |
| POST | /api/v1/tasks | Crear una tarea | 201 Created |
| PATCH | /api/v1/tasks/:id | Actualizar una tarea | 200 OK |
| DELETE | /api/v1/tasks/:id | Eliminar una tarea | 204 No Content |

### Ejemplo de creación de una tarea

Petición POST:

```json
{
    "titulo": "Preparar documentación",
    "descripcion": "Actualizar el README",
    "prioridad": "high"
}
```

Ejemplo de respuesta:

```json
{
    "titulo": "Preparar documentación",
    "descripcion": "Actualizar el README",
    "prioridad": "high",
    "id": 1796668506273,
    "completada": false
}
```

El identificador es generado automáticamente por el servidor.

### Ejemplo de actualización

Petición PATCH a `/api/v1/tasks/:id`:

```json
{
    "prioridad": "low",
    "completada": true
}
```

Debe sustituirse `:id` por el identificador real de una tarea existente.

## Middleware y gestión de errores

El backend incorpora los siguientes middleware:

- `cors()`: permite la comunicación entre el frontend y el backend desde diferentes orígenes durante el desarrollo.
- `express.json()`: procesa los cuerpos de las peticiones en formato JSON.
- Middleware global de errores: centraliza el tratamiento de excepciones y evita exponer detalles internos del servidor.

### Códigos de estado HTTP

| Código | Significado |
|--------|-------------|
| 200 | Petición realizada correctamente |
| 201 | Recurso creado |
| 204 | Operación correcta sin contenido |
| 400 | Petición no válida |
| 404 | Tarea no encontrada |
| 500 | Error interno del servidor |

Ejemplo de respuesta HTTP 400:

```json
{
    "error": "El título es obligatorio"
}
```

Ejemplo de respuesta HTTP 404:

```json
{
    "error": "Tarea no encontrada"
}
```

Ejemplo de respuesta HTTP 500:

```json
{
    "error": "Error interno del servidor"
}
```

## Comunicación asíncrona

La comunicación con el servidor se centraliza en `src/api/client.js` mediante Fetch API.

Las funciones asíncronas utilizan `async` y `await` para gestionar las peticiones y sus respuestas.

La interfaz contempla tres estados:

- Loading: petición en curso.
- Success: operación realizada correctamente.
- Error: fallo HTTP o problema de conexión.

Durante las peticiones se bloquean los controles de envío para evitar operaciones simultáneas.

Si la creación de una tarea falla, el formulario conserva los datos introducidos.

## Almacenamiento de datos

En esta fase se ha eliminado LocalStorage como mecanismo de almacenamiento.

Las tareas se almacenan temporalmente en memoria en el backend.

La información se conserva al recargar la página mientras el servidor permanece activo.

Al reiniciar o detener el servidor, los datos almacenados se pierden.

Actualmente no se utiliza una base de datos persistente.

## Accesibilidad

- Navegación mediante teclado.
- Indicadores visuales de foco.
- Etiquetas y atributos ARIA.
- Controles HTML semánticos.
- Mensajes de estado mediante `aria-live`.
- Compatibilidad con preferencias de movimiento reducido.

## Pruebas realizadas

### Pruebas de integración de la API

Las peticiones se han comprobado mediante Thunder Client.

| Prueba | HTTP obtenido | Resultado |
|--------|--------------|-----------|
| Consultar tareas | 200 | Correcto |
| Crear tarea válida | 201 | Correcto |
| Crear tarea sin título | 400 | Correcto |
| Crear tarea sin cuerpo | 400 | Correcto |
| Actualizar tarea | 200 | Correcto |
| Eliminar tarea existente | 204 | Correcto |
| Eliminar tarea inexistente | 404 | Correcto |

Documentación:

- [Resultados de las pruebas de la Fase C](docs/pruebas-api.md)
- [Colección de Thunder Client](docs/thunder-collection-taskflow.json)

### Pruebas funcionales del frontend

| Comprobación | Resultado |
|--------------|-----------|
| Carga inicial de tareas | Correcto |
| Creación de tareas | Correcto |
| Edición de tareas | Correcto |
| Cambio de estado | Correcto |
| Buscador y filtros | Correcto |
| Estadísticas y progreso | Correcto |
| Conservación de datos tras recarga | Correcto |
| Eliminación de tareas | Correcto |
| Desconexión del servidor | Correcto |
| Recuperación de la conexión | Correcto |
| Gestión visual de HTTP 400 | Correcto |
| Gestión visual de HTTP 500 | Correcto |

Los errores HTTP 400 y 500 del frontend se han comprobado mediante simulaciones controladas. El código temporal utilizado para estas pruebas se retira de la versión definitiva.

## Despliegue

## Despliegue y acceso a la aplicación

| Entorno | Dirección | Descripción |
|---------|-----------|-------------|
| Producción — Vercel | [TaskFlow](https://taskflow-sigma-liard.vercel.app) | Versión pública anterior operativa |
| Frontend local | http://127.0.0.1:5500/index.html | Interfaz actualizada de la Fase 3 |
| Backend local | http://localhost:3000/api/v1/tasks | API REST desarrollada con Node.js y Express |

La versión pública de Vercel permanece operativa mientras se continúa desarrollando la arquitectura cliente-servidor.

La publicación automática en el dominio de producción se ha desactivado para evitar que los cambios en desarrollo afecten a la versión pública.

Para ejecutar la versión de la Fase 3 es necesario iniciar el backend mediante `npm run dev` y el frontend mediante Live Server.

La publicación de la nueva versión completa se realizará cuando el backend esté preparado para su despliegue en Internet.



## Documentación de referencia

- [MDN Web Docs](https://developer.mozilla.org/)
- [W3Schools](https://www.w3schools.com/)
- [Tailwind CSS](https://tailwindcss.com/docs/)
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Thunder Client](https://www.thunderclient.com/)
- [GitHub Docs](https://docs.github.com/)
- [Vercel Docs](https://vercel.com/docs)
- [Investigación de herramientas backend](docs/backend-api.md)

---

*Desarrollado durante las prácticas en Corner Estudios - Melisa Estefania Burgos López - 2026.*
