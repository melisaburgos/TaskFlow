# Flujo de trabajo con Cursor IDE

## Objetivo

Integrar Cursor como entorno de desarrollo asistido
por inteligencia artificial en el proyecto TaskFlow.

## Instalación y configuración

Se ha descargado e instalado Cursor desde su página
oficial en macOS.

Actualmente, Cursor se presenta con el nombre Grok Build,
tal como se indica en su página oficial.

Se ha iniciado sesión con una cuenta gratuita y se ha
abierto el proyecto TaskFlow desde su carpeta local.

## Exploración de la interfaz

Se han identificado los principales elementos:

- Explorador de archivos.
- Editor de código.
- Chat integrado con inteligencia artificial.
- Terminal integrada.
- Control de versiones mediante Git.
- Navegador integrado.
- Panel de revisión de cambios.

## Chat contextual

Se ha utilizado el chat contextual para trabajar
directamente con fragmentos del archivo app.js.

Esta funcionalidad permite proporcionar a la inteligencia
artificial el contexto del código seleccionado sin
necesidad de copiarlo manualmente.

## Edición inline de código

Se ha seleccionado la función loadTasks() del archivo
app.js y se ha utilizado el atajo Cmd + K.

### Prompt utilizado

> Añade comentarios breves en español dentro de la
> función loadTasks() para explicar la recuperación
> de datos de LocalStorage y la gestión de errores.
> No modifiques la lógica de la función ni otros archivos.

### Resultado

El asistente ha añadido cuatro comentarios explicativos
sin modificar la lógica de la función.

Los cambios se han revisado y aceptado mediante
las opciones Review y Keep All.

## Composer y edición de múltiples archivos

Se ha utilizado el agente integrado de Grok Build
para realizar modificaciones coordinadas en varios
archivos del proyecto.

### Mejoras solicitadas

- Incorporar una descripción opcional a las tareas.
- Guardar las descripciones mediante LocalStorage.
- Mantener la compatibilidad con las tareas existentes.
- Incorporar una barra de progreso animada.
- Conservar el diseño y las funcionalidades actuales.

### Archivos modificados

| Archivo | Modificación |
|---|---|
| index.html | Campo de descripción y barra de progreso. |
| style.css | Estilos y transición de los nuevos elementos. |
| app.js | Gestión de descripciones y cálculo del progreso. |

### Verificación de resultados

Se han realizado comprobaciones en el navegador local.

- Creación de tareas con descripción.
- Conservación de las descripciones al recargar.
- Compatibilidad con tareas sin descripción.
- Actualización del porcentaje de progreso.
- Conservación del estado de las tareas.
- Mantenimiento del diseño original.

Durante las pruebas se ha comprobado que, con cuatro
tareas y dos completadas, la barra muestra un 50 %
de progreso.

Los cambios se han aceptado después de comprobar
su funcionamiento.

## Atajos de teclado

| Atajo en macOS | Función |
|---|---|
| Cmd + K | Enviar el código seleccionado al asistente. |
| Cmd + J | Abrir la terminal integrada. |
| Cmd + P | Buscar archivos del proyecto. |
| Cmd + Shift + L | Iniciar un nuevo agente. |
| Cmd + S | Guardar archivos. |
| Cmd + Y | Aceptar un cambio propuesto en la revisión. |

## Ejemplos de mejora de productividad

- Incorporación de comentarios directamente en el código.
- Modificación coordinada de tres archivos mediante
  una única instrucción.
- Visualización de los cambios en el navegador integrado.
- Revisión de las modificaciones antes de aceptarlas.
- Reducción del trabajo manual al incorporar nuevas
  funcionalidades.

## Conclusiones

El uso de Cursor, actualmente Grok Build, permite
trabajar con inteligencia artificial directamente
desde el entorno de desarrollo.

Durante esta actividad he aprendido a utilizar el chat
contextual, la edición de código y la modificación
simultánea de varios archivos.

También he comprobado que esta herramienta facilita
la incorporación de mejoras y permite ahorrar tiempo.

Sin embargo, es fundamental comprender, revisar y
comprobar el código generado antes de aceptarlo.