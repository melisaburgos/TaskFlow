![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/css-%23663399?style=for-the-badge&logo=CSS&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2306B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GitHub](https://img.shields.io/badge/github-%23181717?style=for-the-badge&logo=github&logoColor=white)
![Git](https://img.shields.io/badge/git-%23F03C2E?style=for-the-badge&logo=git&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000?style=for-the-badge&logo=vercel&logoColor=white)

# 📝 TaskFlow

> Organiza y gestiona tus tareas diarias de forma sencilla.

TaskFlow es una aplicación web de gestión de tareas desarrollada durante la primera práctica del Bootcamp de Corner Estudios.

Permite organizar tareas diarias, gestionar su estado y conservar los datos mediante el almacenamiento local del navegador.

| Despliegue | URL |
|------------|-----|
| Frontend |  [TaskFlow](https://taskflow-sigma-liard.vercel.app) |

## Características

- Creación de tareas.
- Marcado de tareas como completadas o pendientes.
- Eliminación de tareas.
- Filtrado de tareas por estado.
- Estadísticas en tiempo real.
- Persistencia de datos mediante LocalStorage.
- Diseño responsive para móviles, tablets y ordenadores.
- Accesibilidad mediante teclado y atributos ARIA.
- Animaciones y transiciones suaves.
- Adaptación a las preferencias de movimiento reducido.

## Tecnologías

| Frontend | Uso |
|----------|-----|
| HTML5 | Estructura semántica |
| CSS | Estilos y diseño responsive |
| JavaScript | Lógica y funcionalidad |
| Tailwind CSS | Diseño mediante clases de utilidad |
| LocalStorage | Almacenamiento local de datos |

| Backend | Uso |
|---------|-----|
| No aplica | Persistencia local mediante LocalStorage |

| Auxiliares | Uso |
|------------|-----|
| Visual Studio Code | Edición y desarrollo del código |
| Git | Control de versiones |
| GitHub | Alojamiento y gestión del repositorio |
| GitHub Projects | Planificación y seguimiento de tareas |
| Figma | Diseño del wireframe |
| Node.js y npm | Gestión de dependencias |
| Chrome DevTools | Pruebas y depuración |
| Vercel | Plataforma de despliegue |

---

## Estructura del proyecto

```text
TaskFlow/
├── index.html           # Estructura HTML semántica
├── style.css            # Estilos personalizados
├── app.js               # Lógica del frontend
├── tailwind-input.css   # Entrada de Tailwind CSS
├── tailwind.css         # CSS generado automáticamente
├── package.json         # Dependencias del proyecto
├── package-lock.json    # Versiones de las dependencias
├── .gitignore           # Archivos excluidos de Git
├── docs/
│   └── design/          # Wireframe y diseño
└── README.md            # Documentación del proyecto
```

## Diseño de la interfaz

El diseño inicial se ha elaborado mediante Figma.

![Wireframe de TaskFlow](docs/design/wireframe-taskflow.png)

La interfaz combina CSS personalizado y clases de utilidad de Tailwind CSS.

## Descargar y ejecutar

Clonar el repositorio:

```bash
git clone https://github.com/melisaburgos/TaskFlow.git
cd TaskFlow
```

Instalar las dependencias:

```bash
npm install
```

Compilar Tailwind CSS:

```bash
npx @tailwindcss/cli -i ./tailwind-input.css -o ./tailwind.css
```

Abrir el archivo index.html mediante la extensión Live Server de Visual Studio Code.

## Persistencia de datos

Las tareas se almacenan mediante LocalStorage, permitiendo conservar la información después de recargar la página o cerrar el navegador.

Los datos se guardan localmente y no requieren una base de datos ni un servidor backend.

## Accesibilidad

- Navegación mediante teclado.
- Indicadores visuales de foco.
- Etiquetas y atributos ARIA.
- Controles HTML semánticos.
- Compatibilidad con preferencias de movimiento reducido.

## Pruebas realizadas

- Creación y eliminación de tareas.
- Cambio de estado de las tareas.
- Funcionamiento de los filtros.
- Actualización de estadísticas.
- Persistencia de datos tras recargar la página.
- Navegación mediante teclado.
- Diseño responsive mediante Chrome DevTools.

## Despliegue en Vercel

Aplicación desplegada correctamente en producción mediante
la integración de GitHub con Vercel.

URL: https://taskflow-sigma-liard.vercel.app

Se han realizado pruebas funcionales, de accesibilidad,
diseño responsive y persistencia de datos en producción,
obteniendo resultados satisfactorios.

## Documentación de referencia

- [MDN Web Docs](https://developer.mozilla.org/)
- [W3Schools](https://www.w3schools.com/)
- [Tailwind CSS](https://tailwindcss.com/docs/)
- [GitHub Docs](https://docs.github.com/)
- [Vercel Docs](https://vercel.com/docs)

---

*Desarrollado durante las prácticas en Corner Estudios - Melisa Estefania Burgos López - 2026.*