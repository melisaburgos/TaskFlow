# Ingeniería de prompts y experimentos con IA

## Objetivo

Aplicar técnicas de ingeniería de prompts para mejorar
la productividad y la calidad del desarrollo de TaskFlow.

## Asignación de roles

Se asignó a GitHub Copilot el rol de desarrollador frontend
especializado en JavaScript para orientar sus respuestas
al contexto de TaskFlow.

## Técnica few-shot prompting

Se utilizó la técnica few-shot prompting, proporcionando
tres ejemplos de entradas válidas y no válidas para que
la IA aplicara los mismos criterios de validación a
nuevas entradas.

## Prompts utilizados

### Prompt 1: Validación de títulos de tareas

Actúa como un desarrollador frontend especializado en JavaScript.

Tu objetivo es analizar títulos de tareas y determinar
si son válidos.

Ejemplos:

- "Estudiar Java": válido.
- "": no válido, porque está vacío.
- "   ": no válido, porque solo contiene espacios.

Analiza las siguientes entradas y explica cada resultado.
No modifiques ningún archivo del proyecto.

### Resultados obtenidos

| Entrada | Resultado |
| --- | --- |
| "Preparar examen" | Válido |
| "   Comprar alimentos   " | Válido tras eliminar espacios |
| 123 | No válido: es un número |
| null | No válido: no es una cadena de texto |

GitHub Copilot clasificó correctamente las cuatro entradas,
justificó sus respuestas y respetó la instrucción de no
modificar archivos.

## Resolución de problemas con y sin IA

### Problema planteado

Implementar una función que permita editar el título
y la descripción de una tarea existente, conservando
su identificador y estado.

### Resolución manual guiada

Se analizó el código existente de TaskFlow, tomando
como referencia las funciones addTask() y toggleTask().

Mediante un razonamiento guiado se identificaron:

- Localización de tareas mediante find().
- Validación del título y la descripción.
- Modificación de las propiedades text y description.
- Conservación del identificador y estado.
- Persistencia mediante saveTasks().
- Actualización de la interfaz mediante renderTasks().

### Resolución con inteligencia artificial

Se solicitó a GitHub Copilot una solución para el
mismo problema, utilizando el contexto de app.js.

Copilot propuso una función editTask() que incorpora,
además de los requisitos anteriores, la validación
del identificador y la devolución de valores booleanos
para comunicar el resultado de la edición.

### Comparación de resultados

| Criterio | Resolución guiada | GitHub Copilot |
| --- | --- | --- |
| Localización de tareas | Correcta | Correcta |
| Validación de datos | Básica | Ampliada |
| Persistencia | Correcta | Correcta |
| Actualización de interfaz | Correcta | Correcta |
| Validación del identificador | No incluida | Incluida |
| Resultado booleano | No incluido | Incluido |

### Conclusión

El razonamiento manual guiado permitió comprender
la lógica necesaria para resolver el problema.

GitHub Copilot facilitó la elaboración de una solución
más completa, incorporando validaciones adicionales
y valores de retorno.

Se selecciona la propuesta de Copilot como base para
la posterior implementación de la funcionalidad.

La comparación se ha realizado mediante análisis
del código, sin modificar todavía la aplicación.

## Implementación de nuevas funcionalidades

### Buscador de tareas
Se ha implementado un buscador de tareas mediante
GitHub Copilot, aprovechando el experimento realizado
anteriormente con ChatGPT y Claude.

### Funcionalidades incorporadas

- Búsqueda por título y descripción.
- Normalización de mayúsculas, minúsculas y acentos.
- Actualización de resultados en tiempo real.
- Combinación de búsqueda y filtros de estado.
- Mensaje cuando no existen coincidencias.

### Archivos modificados

- index.html: incorporación del campo de búsqueda.
- style.css: adaptación visual del buscador.
- app.js: lógica de búsqueda y filtrado.

### Pruebas realizadas

- Búsqueda por título y descripción.
- Búsqueda sin distinguir mayúsculas ni acentos.
- Combinación de búsqueda y filtros existentes.
- Conservación de las estadísticas y barra de progreso.
- Persistencia de las tareas mediante LocalStorage.

Las pruebas realizadas en el navegador han sido
satisfactorias y se han aceptado los cambios
propuestos por GitHub Copilot.

### Nuevos filtros

Se ha incorporado un sistema de prioridades mediante
GitHub Copilot para mejorar la organización de las tareas.

**Funcionalidades incorporadas:**

- Selector de prioridad alta, media y baja.
- Identificación visual mediante colores.
- Filtros por nivel de prioridad.
- Combinación con los filtros de estado y el buscador.
- Almacenamiento de prioridades mediante LocalStorage.
- Prioridad media predeterminada para las tareas antiguas.

**Archivos modificados:**

- index.html: selector y filtros de prioridad.
- style.css: estilos e indicadores visuales.
- app.js: gestión, filtrado y persistencia de prioridades.

**Pruebas realizadas:**

- Creación de tareas con diferentes prioridades.
- Filtrado por nivel de prioridad.
- Compatibilidad con las tareas existentes.
- Conservación de las estadísticas y barra de progreso.

Los resultados obtenidos han sido satisfactorios
y se han aceptado los cambios de GitHub Copilot.

### Edición de tareas
Se ha implementado la edición de tareas mediante
GitHub Copilot, utilizando como referencia la solución
analizada durante el experimento de resolución de problemas.

**Funcionalidades incorporadas:**

- Botón Editar en cada tarea.
- Formulario de edición integrado en la propia tarjeta.
- Modificación del título, descripción y prioridad.
- Opciones Guardar y Cancelar.
- Validación de los datos introducidos.
- Conservación del identificador y estado de la tarea.
- Persistencia de los cambios mediante LocalStorage.

**Archivos modificados:**

- index.html: elementos del formulario de edición.
- style.css: presentación visual del formulario.
- app.js: lógica de edición, validación y almacenamiento.

**Pruebas realizadas:**

- Modificación de tareas existentes.
- Cancelación de cambios.
- Validación del título obligatorio.
- Conservación de los datos al recargar la página.

Las pruebas realizadas en el navegador han sido
satisfactorias y se han aceptado los cambios
propuestos por GitHub Copilot.

## Comparativa entre Cursor y GitHub Copilot
Ambas herramientas se han utilizado durante el desarrollo
y la mejora de TaskFlow, permitiendo evaluar su utilidad
en situaciones reales de programación.

| Característica | Cursor | GitHub Copilot |
| --- | --- | --- |
| Entorno utilizado | Editor propio | Visual Studio Code |
| Chat contextual | Sí | Sí |
| Edición de código | Sí | Sí |
| Modificación de varios archivos | Sí | Sí |
| Revisión de cambios | Sí | Sí |
| Comprobaciones automáticas | Sí | Sí |
| Limitaciones observadas | Límite de uso gratuito | Confirmación de comandos |

### Experiencia de uso

Cursor permitió incorporar la descripción de las tareas,
la barra de progreso y comentarios explicativos en el código.

GitHub Copilot permitió realizar consultas mediante MCP
e implementar el buscador, los filtros por prioridad
y la edición de tareas.

Ambas herramientas han facilitado el desarrollo.
Sin embargo, GitHub Copilot me ha resultado cómodo
por su integración con Visual Studio Code, que es
el entorno que utilizo habitualmente.

En ambos casos ha sido necesario revisar, comprender
y comprobar los cambios antes de aceptarlos.

## Resultados de los experimentos

| Experimento | Resultado |
| --- | --- |
| Asignación de roles | Respuestas adaptadas al contexto |
| Few-shot prompting | Clasificación correcta de las entradas |
| Resolución manual guiada | Comprensión de la lógica de edición |
| Resolución con Copilot | Validaciones adicionales y valores de retorno |
| Buscador de tareas | Funcionamiento correcto |
| Filtros por prioridad | Funcionamiento correcto |
| Edición de tareas | Funcionamiento correcto |
| Persistencia de datos | Datos conservados al recargar |

Las pruebas realizadas han permitido comprobar
la utilidad de la inteligencia artificial como
herramienta de apoyo al desarrollo de TaskFlow.

Los cambios incorporados se han revisado y probado
en el navegador antes de su aceptación.

## Conclusiones
La ingeniería de prompts permite obtener respuestas
más precisas mediante instrucciones claras, roles,
ejemplos y requisitos específicos.

El uso de inteligencia artificial ha facilitado la
incorporación de nuevas funcionalidades en TaskFlow
y ha contribuido a mejorar mi comprensión del código.

La experiencia demuestra la importancia de revisar,
comprender y validar las soluciones propuestas antes
de incorporarlas a una aplicación.

La inteligencia artificial debe complementar el
razonamiento del desarrollador, no sustituirlo.