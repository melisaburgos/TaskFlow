# Refactorización de código y servidores MCP

## Objetivo

Mejorar la calidad, legibilidad y mantenimiento del código
de TaskFlow mediante herramientas de inteligencia artificial
y servidores MCP (Model Context Protocol).

## Análisis del código existente

Se ha analizado el archivo app.js para identificar
funciones que podían optimizarse sin modificar
el funcionamiento de la aplicación.

## Refactorización de funciones

### Función updateStatistics()

Se ha optimizado el cálculo de las estadísticas,
evitando recorrer dos veces el array de tareas.

Ahora las tareas pendientes se calculan restando
las tareas completadas al número total de tareas.

### Función changeFilter()

Se ha creado una función común para gestionar
los filtros de tareas.

De esta manera, se elimina la duplicación de código
en los eventos de los botones Todas, Pendientes
y Completadas.

## Mejora de validaciones y gestión de errores

Se ha mejorado la función addTask() incorporando
las siguientes validaciones:

- Comprobar que el título sea una cadena de texto.
- Evitar la creación de tareas con títulos vacíos.
- Comprobar que la descripción sea una cadena de texto.
- Eliminar espacios innecesarios mediante trim().
- Permitir una descripción vacía como valor predeterminado.

Se mantiene la gestión de errores existente
en las operaciones de LocalStorage.

## Documentación mediante JSDoc

Se ha añadido documentación JSDoc a la función
addTask(), indicando su finalidad y los tipos
de datos de sus parámetros.

Se han documentado los parámetros text y description
mediante la etiqueta @param.

Esto facilita la comprensión y el mantenimiento
del código.

## Configuración del servidor MCP

Se ha configurado el servidor MCP Filesystem
en Visual Studio Code.

### Configuración utilizada

- Servidor: @modelcontextprotocol/server-filesystem.
- Comando de ejecución: npx.
- Tipo de conexión: stdio.
- Modo de solo lectura: --read-only.
- Restricción de directorios: --confine-roots.
- Directorio autorizado: carpeta local de TaskFlow.

### Resultado de la configuración

| Comprobación | Resultado |
|---|---|
| Estado del servidor | Running |
| Herramientas disponibles | 10 |
| Modo de solo lectura | Activado |
| Acceso restringido a TaskFlow | Confirmado |

La configuración permite consultar los archivos
del proyecto sin realizar modificaciones mediante
las herramientas del servidor MCP.

## Consultas contextuales mediante MCP

Se ha utilizado GitHub Copilot para realizar
consultas sobre el proyecto mediante el servidor
MCP Filesystem.

### Consulta realizada

> Utiliza las herramientas del servidor MCP Filesystem
> para consultar los archivos app.js, index.html
> y style.css de TaskFlow.
>
> Analiza cómo se relacionan estos tres archivos
> para gestionar las tareas, actualizar las estadísticas
> y conservar los datos mediante LocalStorage.
>
> Identifica las funciones y los elementos HTML
> implicados. No modifiques ningún archivo.

### Herramientas utilizadas

| Herramienta MCP | Finalidad |
|---|---|
| read_multiple_files | Consultar varios archivos simultáneamente. |
| list_allowed_directories | Comprobar el directorio autorizado. |

### Resultados obtenidos

Copilot ha identificado la relación entre los archivos
HTML, CSS y JavaScript, así como las funciones
responsables de gestionar las tareas, los filtros,
las estadísticas y la persistencia de los datos.

Durante el análisis también ha detectado que faltaba
la llamada a renderTasks() al final de app.js.

Esta instrucción se había omitido durante la
refactorización y se ha restaurado manualmente
para garantizar la inicialización de la aplicación.

## Comparación del código antes y después

| Aspecto | Antes | Después |
|---|---|---|
| Estadísticas | Dos recorridos del array | Un recorrido del array |
| Filtros | Código repetido | Función común changeFilter() |
| Validaciones | Principalmente en el formulario | Validaciones adicionales en addTask() |
| Documentación | Comentarios básicos | Documentación JSDoc |
| Análisis contextual | Consulta manual | Consulta mediante MCP |

## Pruebas realizadas

Se han realizado pruebas de funcionamiento
en el navegador mediante un servidor local.

- Creación de tareas.
- Creación de tareas con descripción.
- Cambio de estado de las tareas.
- Eliminación de tareas.
- Conservación de los datos mediante LocalStorage.
- Actualización de las estadísticas.
- Actualización de la barra de progreso.

También se ha comprobado el funcionamiento
del servidor MCP y la restricción de acceso
a la carpeta del proyecto.

## Conclusiones

Durante esta actividad he aprendido a refactorizar
funciones existentes, mejorar las validaciones
y documentar el código mediante JSDoc.

También he aprendido a configurar un servidor MCP
y utilizar sus herramientas para realizar consultas
contextuales sobre varios archivos del proyecto.

El análisis mediante MCP ha permitido detectar
un error de inicialización y corregirlo.

Estas herramientas facilitan el mantenimiento
del código y la detección de errores, aunque
es fundamental revisar y comprender los cambios
antes de incorporarlos al proyecto.