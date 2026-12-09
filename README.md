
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
| Vercel | Despliegue integrado del frontend y backend |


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

## Estructura del proyecto

```text
TaskFlow/
├── public/
│   ├── index.html
│   ├── app.js
│   ├── style.css
│   ├── tailwind.css
│   └── src/
│       └── api/
│           └── client.js
├── server/
│   ├── .env.example
│   └── src/
│       ├── config/
│       │   └── env.js
│       ├── controllers/
│       │   └── task.controller.js
│       ├── routes/
│       │   └── task.routes.js
│       └── services/
│           └── task.service.js
├── docs/
│   ├── ai/
│   ├── design/
│   ├── backend-api.md
│   ├── pruebas-api.md
│   └── thunder-collection-taskflow.json
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
├── tailwind-input.css
├── vercel.json
└── README.md
```

- `public/`: archivos del frontend.
- `server/`: arquitectura y lógica del backend.
- `docs/`: documentación técnica, diseño y pruebas.
- `index.js`: punto de entrada de Express.
- `vercel.json`: configuración del despliegue integrado.
- `package.json`: gestión centralizada de dependencias.

El frontend y el backend se despliegan dentro de un único proyecto de Vercel, manteniendo la separación de responsabilidades.

El archivo `server/.env` y la carpeta `node_modules` se excluyen del repositorio mediante `.gitignore`.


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
- Visual Studio Code (recomendado).

### 1. Clonar el repositorio

```bash
git clone https://github.com/melisaburgos/TaskFlow.git
cd TaskFlow
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Configurar las variables de entorno

```bash
cp server/.env.example server/.env
```

El puerto predeterminado es 3000.
El archivo `.env` está excluido de GitHub.

### 4. Iniciar la aplicación

```bash
npm start
```

Para trabajar en modo desarrollo:

```bash
npm run dev
```

### 5. Acceder a TaskFlow

- Aplicación: http://localhost:3000
- API REST: http://localhost:3000/api/v1/tasks

Express sirve el frontend y el backend desde el mismo servidor. No es necesario utilizar Live Server.

### Compilar Tailwind CSS (opcional)

Si se modifican los estilos:

```bash
npx @tailwindcss/cli -i ./tailwind-input.css -o ./public/tailwind.css
```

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

La comunicación con el servidor se centraliza en `public/src/api/client.js` mediante Fetch API.

Las funciones asíncronas utilizan `async` y `await` para gestionar las peticiones y sus respuestas.

La interfaz contempla tres estados:

- Loading: petición en curso.
- Success: operación realizada correctamente.
- Error: fallo HTTP o problema de conexión.

Durante las peticiones se bloquean los controles de envío para evitar operaciones simultáneas.

Si la creación de una tarea falla, el formulario conserva los datos introducidos.

## Almacenamiento de datos

En la Fase 3 se ha sustituido LocalStorage por una API REST desarrollada con Node.js y Express.

Las tareas se almacenan temporalmente en un array en memoria gestionado por la capa de servicios, siguiendo los requisitos de persistencia simulada de la actividad.

En el entorno local, los datos se conservan mientras el servidor permanece activo.

En Vercel, el backend se ejecuta mediante funciones serverless. Las instancias pueden reiniciarse o cambiar entre peticiones, por lo que las tareas pueden perderse incluso al recargar la página.

Actualmente no se utiliza una base de datos real. La arquitectura por capas permite incorporar un sistema de almacenamiento persistente en futuras fases sin rehacer la aplicación.

Esta limitación es propia del almacenamiento temporal en memoria y no impide que el frontend y el backend funcionen desde Vercel sin necesidad de ejecutar un servidor local.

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
| Conservación de datos tras recarga en local | Correcto |
| Eliminación de tareas | Correcto |
| Desconexión del servidor | Correcto |
| Recuperación de la conexión | Correcto |
| Gestión visual de HTTP 400 | Correcto |
| Gestión visual de HTTP 500 | Correcto |

Los errores HTTP 400 y 500 del frontend se han comprobado mediante simulaciones controladas. El código temporal utilizado para estas pruebas se retira de la versión definitiva.


### Pruebas finales de integración y despliegue

Pruebas realizadas el 9 de diciembre de 2026 tras integrar el frontend y el backend en un único proyecto de Vercel.

| Prueba | Resultado |
|--------|-----------|
| Ejecución mediante npm start | Correcto |
| Creación de tareas tras la reorganización | Correcto |
| Título vacío | HTTP 400 - Correcto |
| Descripción no válida | HTTP 400 - Correcto |
| Prioridad no válida | HTTP 400 - Correcto |
| Despliegue Preview en Vercel | Correcto |
| Funcionamiento sin servidor local | Correcto |
| Comunicación entre frontend y API | Correcto |
| Persistencia entre instancias de Vercel | No garantizada |

Las validaciones del backend se han comprobado mediante curl.

El almacenamiento en memoria cumple el objetivo de persistencia simulada de esta fase, pero no garantiza la conservación definitiva de los datos.


## Despliegue y acceso a la aplicación

TaskFlow utiliza un único proyecto de Vercel para alojar el frontend y el backend desarrollado con Node.js y Express.

| Recurso | Dirección |
|---------|-----------|
| Aplicación | [TaskFlow](https://taskflow-sigma-liard.vercel.app) |
| API REST | [Consultar tareas](https://taskflow-sigma-liard.vercel.app/api/v1/tasks) |
| Repositorio | [GitHub](https://github.com/melisaburgos/TaskFlow) |
| Desarrollo local | http://localhost:3000 |
| API local | http://localhost:3000/api/v1/tasks |

La comunicación con la API se realiza mediante una ruta relativa (`/api/v1/tasks`), lo que permite utilizar el mismo código tanto en local como en Vercel.

El despliegue integrado elimina la necesidad de mantener un servidor local activo para utilizar la aplicación desde Internet.

La configuración del despliegue se gestiona mediante el archivo `vercel.json`.

En esta fase, el almacenamiento de tareas es temporal en memoria y no se garantiza su conservación entre instancias del servidor.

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
