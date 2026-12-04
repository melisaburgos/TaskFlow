# Comparativa de asistentes de inteligencia artificial

## Objetivo

Comparar ChatGPT, Claude y Grok Build como asistentes de programación
aplicados al desarrollo de TaskFlow.

Evaluar su capacidad para explicar conceptos técnicos, detectar y corregir errores, generar código JavaScript y proporcionar soluciones que puedan verificarse mediante pruebas automatizadas.

## Herramientas utilizadas

- ChatGPT.
- Claude.
- Grok Build.
- Visual Studio Code.
- Node.js.

## Explicación de conceptos técnicos
**Fecha:** 04/12/2026
**Prompt utilizado en los tres asistentes:**
> Estoy desarrollando una aplicación web de gestión de tareas
> llamada TaskFlow utilizando HTML, CSS Y JavaScript.
> Explícame qué es LocalStorage, cómo funciona, cuáles son sus ventajas y limitaciones, y cómo permite conservar las tareas despúes de recargar la página.
> Incluye un ejemplo sencillo de código JavaScript y explica cada una de sus instrucciones.

### Resultados de ChatGPT

- Explicación extensa y didáctica.
- Descripción del funcionamiento de LocalStorage.
- Explicación de la persistencia de datos.
- Ejemplo de código JavaScript explicado línea por línea.
- Identificación de ventajas y limitaciones.

### Resultados de Claude

- Explicación directa y bien estructurada.
- Ejemplo de código organizado mediante funciones.
- Explicación de JSON.stringify() y JSON.parse().
- Identificación de riesgos de seguridad y rendimiento.
- Recomendaciones para mejorar la gestión de errores.

### Resultados de Grok Build

- Explicación clara, breve y directa.
- Presentación estructurada mediante Markdown.
- Descripción de los principales métodos de LocalStorage.
- Explicación de la serialización y deserialización.
- Identificación de limitaciones de seguridad y rendimiento.
- Identificación de la exceptión QuotaExceededError.
- Ejemplo de código JavaScript explicado linea por linea.
- Mayor tiempo de respuesta observado respecto a ChatGPT, sin realizar mediciones cronometradas.

### Comparación

 Los tres asistentes explican correctamente el funcionamiento de LocalStorage y su aplicación en TaskFlow.

 ChatGPT proporciona una explicación más extensa y dicdáctica que facilita la comprensión de los conceptos técnicos.

 Claude presenta una explicación más concisa e incluye recomendaciones técnicas sobre seguridad y gestión de errores.

 Grok Build destaca por su capacidad de síntesis, utilizando Markdown para presentar explicaciones claras, breves y bien estructuradas.

 ### Observaciones técnicas

 - El ejemplo de Claude añade una tarea automáticamente cada vez que se ejecuta el script.
 - El ejemplo de Grok Build también añade una tarea automáticamente cada vez que se ejecuta.
 - Grok Build presenta Date.now() como un identificador único, aunque existe la posibilidad de generar duplicados.
 - Los ejemplos deben revisarse antes de incorporarlos al código de TaskFlow.

 ### Conclusión del experimento

 Los tres asistentes son útiles como herramientas de apoyo al desarrollo.
 Desde mi punto de vista, ChatGPT facilita la comprensión de los conceptos, Claude aporta recomendaciones técnicas interesantes y Grok Build destaca por ofrecer explicaciones directas y concisas.

 Durante el experimento he observado que Grok Build tarda más en responder que ChatGPT, aunque no se han realizado mediciones exactas del tiempo de respuesta.

 Es necesario revisar, comprender y validar el código generado por cualquier asistente entes de incorporarlo a una aplicación


## Detección de errores de código
### Experimento 2: Detección y corrección de errores

**Fecha:** 04/12/2026

**Objetivo:**

Comparar la capacidad de ChatGPT , Claude y Grok Build para detectar,explicar y corregir errores de JavaScript relacionados con LocalStorage.

### Código proporcionado a los tres asistentes

```javascript
const tareas = [];

function agregarTarea(texto) {
    tareas.push({
        id: Date.now(),
        texto: texto,
        completada: false
    });

    localStorage.setItem("tareas", tareas);
}

function cargarTareas() {
    const datos = localStorage.getItem("tareas");
    return JSON.stringify(datos);
}
```

### Resultados de ChatGPT

- Detección de los errores de serialización y deserialización.
- Corrección de la inicialización del array de tareas.
- Validación de datos mediante typeof y trim().
- Comprobación del formato de los datos recuperados.
- Gestión de excepciones mediante try/catch.
- Recomendación de crypto.randomUUID().
- Explicación detallada y progresiva de las soluciones.

### Resultados de Claude

- Detección de todos los errores principales.
- Validación individual de los objetos almacenados.
- Limitación de la longitud del texto de las tareas.
- Mejora de la generación de identificadores únicos.
- Gestión avanzada de errores de almacenamiento.
- Recomendaciones de seguridad frente a XSS.
- Propuesta de copias de seguridad de datos corruptos.
- Recomendación de versionar la estructura de los datos.

### Resultados de Grok Build

- Detección de los errores principales de serialización y deserialización.
- Identificación del problema de inicialización del array.
- Centralización del almacenamiento mediante una función independiente.
- Validación individual de los objetivos almacenados.
- Validación del texto mediante typeof y trim().
- Gestión de excepciones mediante try/catch.
- Identificación de la excepción QuotaExceededError.
- Recomendación de versionar la estructura de los datos.
- Explicación directa y estructurada mediante Markdown.

### Observaciones técnicas sobre Grok Build

- Afirma incorrectamente que JSON.parse(null) genera una excepción SyntaxError, cuando realmente devuelve null.
- No incluye la llamada inicial a cargarTareas().
- La función agregarTarea() devuelve true incluso cuando guardarTareas() captura un error de almacenamiento.
- Existe riesgo de sobrescribir datos corruptos al realizar una escritura posterior.

### Comparación de resultados

 Criterio | ChatGPT | Claude | Grok Build |
|---|---|---|---|
| Detección de errores | Correcta | Correcta | Correcta, con una imprecisión técnica |
| Claridad | Didáctica | Técnica | Directa y concisa |
| Validaciones | Fundamentales | Más avanzadas | Validación individual |
| Gestión de errores | Correcta | Más preventiva | Mejorable |
| Seguridad | Consideraciones generales | Más detallada | Consideraciones básicas |
| Modularidad | Buena | Avanzada | Buena |
| Facilidad de comprensión | Alta | Requiere más conocimientos | Alta |


### Valoración personal

Tras comparar las respuestas, considero que ChatGPT
proporciona explicaciones más didácticas y facilita
la comprensión de los conceptos de programación.

Claude presenta un enfoque más técnico y profundiza
en la mejora del código, las validaciones, la seguridad y la prevención de posibles errores.

Grok Build ofrece explicaciones directas y un código organizado mediante funciones independientes, aunque se han identificado algunas imprecisiones técnicas.

Algunas propuestas, como limitar el texto de las tareas a 200 caracteres, requieren valor previamente las necesidades de la aplicación.

### Conclusión

Los tres asistentes han identificado correctamente los errores principales del código relacionado con LocalStorage.

Sin embargo, la respuesta de Grok Build demuestra que una explicación clara y un código bien estructurado no garantizan la ausencia de errores técnicos.

Considero que estas herramientas pueden complementarse durante el aprendizaje y el desarrollo de aplicaciones.

Las soluciones de este experimmento se han evaluado mediante análisis estático, sin ejecutarlas ni incorporarlas al código original de TaskFlow.

## Generación de funciones
### Experimento 3: Generación de funciones JavaScript

**Fecha:** 04/12/2026

**Objetivo:**

Evaluar la capacidad de ChatGPT, Claude y Grok Build
para generar funciones JavaScript a partir de
instrucciones en lenguaje natural.

### Requisitos solicitados

- Búsqueda de tareas por contenido de texto.
- Normalización de mayúsculas, minúsculas y acentos.
- Filtrado por estado de las tareas.
- Combinación de búsqueda y filtros.
- Validación de parámetros.
- Conservación del array original.
- Gestión de errores.
- Documentación mediante JSDoc.
- Ejemplos de uso y casos de prueba.

### Resultados de ChatGPT

- Generación de una función de normalización de texto.
- Generación de una función de búsqueda y filtrado.
- Validación de parámetros y estructura de las tareas.
- Documentación mediante JSDoc.
- Explicación detallada del funcionamiento.
- Demostración interactiva de la funcionalidad.
- Ejemplos de pruebas mediante console.assert().
- Recomendaciones para la integración con LocalStorage.

### Resultados de Claude

Claude ha generado dos archivos independientes:

- filtrarTareas.js
- filtrarTareas.test.js

La solución incorpora:

- Funciones auxiliares reutilizables.
- Validación de parámetros y opciones.
- Documentación avanzada mediante JSDoc.
- Normalización del texto y del estado del filtro.
- Función adicional para gestionar excepciones.
- Compatibilidad con el navegador y Node.js.
- Archivo independiente con 18 pruebas automatizadas.

### Resultados de Grok Build

- Generación de funciones auxiliares reutilizables.
- Validación de las propiedades id, texto, completada
  y fecha.
- Validación de los criterios de búsqueda y filtrado.
- Documentación avanzada mediante JSDoc y @typedef.
- Normalización de caracteres mediante Unicode.
- Identificación de la posición de las tareas incorrectas.
- Gestión de errores mediante excepciones TypeError.
- Generación de pruebas automatizadas propias.
- Separación de la lógica de filtrado y LocalStorage.
- Explicación técnica estructurada mediante Markdown.


### Verificación de resultados

Para comprobar el funcionamiento de las tres soluciones,
se ha creado un entorno de pruebas independiente del
repositorio original de TaskFlow.

Los archivos utilizados son:

- filtrarTareas-chatgpt.js
- filtrarTareas.js (Claude)
- filtrarTareas.test.js (Claude)
- filtrarTareas-grok.js
- pruebas-comunes.js

Se ha ejecutado un nuevo conjunto de 15 pruebas comunes
mediante Node.js 24.13.0, utilizando Visual Studio Code
y su terminal integrada.

Se han adaptado las llamadas a las funciones de cada
asistente sin modificar sus algoritmos originales.

| Asistente | Superadas | Fallidas | Éxito |
|---|---:|---:|---:|
| ChatGPT | 15/15 | 0 | 100 % |
| Claude | 15/15 | 0 | 100 % |
| Grok Build | 15/15 | 0 | 100 % |
| Total | 45/45 | 0 | 100 % |

Adicionalmente, Claude ha superado sus 18 pruebas
automatizadas propias y Grok Build todas las pruebas
incluidas en su respuesta.

Los resultados demuestran que las tres soluciones
cumplen los requisitos funcionales evaluados.

Estas pruebas no verifican el funcionamiento completo
de TaskFlow, sino únicamente las funciones generadas
por los asistentes.

### Observaciones técnicas

ChatGPT destaca por la claridad de sus explicaciones
y por facilitar la comprensión de la implementación.

Claude proporciona una estructura más modular,
separando el código de las pruebas automatizadas.

Grok Build destaca por la validación de las cuatro
propiedades de las tareas y por la documentación
mediante JSDoc y @typedef.

Ante una tarea con datos incorrectos, ChatGPT y
Grok Build generan una excepción, mientras que
Claude omite dicha tarea.

Las tres soluciones devuelven un nuevo array,
aunque mantienen las referencias a los objetos
originales.

También se han identificado aspectos mejorables:

- Ampliar las validaciones de id y fecha en ChatGPT.
- Valorar las consecuencias de omitir tareas
  incorrectas en Claude.
- Mejorar la validación de fechas numéricas
  en Grok Build.
- Valorar el tratamiento de la letra ñ en las
  búsquedas de texto.

### Conclusión del experimento

Los tres asistentes han superado las 15 pruebas
comunes, obteniendo un total de 45 pruebas
superadas sin ningún fallo.

ChatGPT facilita el aprendizaje y la comprensión
del código.

Claude destaca por la modularidad y la organización
de las pruebas automatizadas.

Grok Build destaca por la validación de datos,
la documentación técnica y la organización de
las funciones auxiliares.

Las pruebas se han realizado mediante Node.js
en un entorno independiente, sin modificar
el código original de TaskFlow.

Los resultados son satisfactorios para los casos
evaluados, aunque no garantizan la ausencia
de errores en otras situaciones.

### Conclusión del experimento

Ambos asistentes han cumplido los requisitos
funcionales evaluados.

Claude destaca por la organización del código,
la modularidad y las pruebas automatizadas, mientras
que ChatGPT facilita el aprendizaje y la comprensión
de la solución.

Las pruebas se han realizado en un entorno independiente,
sin modificar el código original de TaskFlow.

## Comparación de resultados

Tras realizar los tres experimentos, se han identificado
diferencias en los enfoques de los tres asistentes.

| Aspecto | ChatGPT | Claude | Grok Build |
|---|---|---|---|
| Explicación de conceptos | Didáctica y detallada | Técnica | Clara y concisa |
| Detección de errores | Correcta | Correcta | Con imprecisiones técnicas |
| Generación de funciones | Correcta | Correcta | Correcta |
| Validaciones | Adecuadas | Avanzadas | Detalladas |
| Seguridad | Consideraciones generales | Más detallada | Consideraciones básicas |
| Modularidad | Buena | Avanzada | Avanzada |
| Documentación JSDoc | Completa | Especializada | Detallada |
| Pruebas automatizadas | Básicas | Estructuradas | Estructuradas |
| Pruebas comunes | 15/15 | 15/15 | 15/15 |
| Presentación | Didáctica y visual | Técnica y organizada | Markdown y concisión |
| Facilidad de aprendizaje | Alta | Enfoque técnico | Alta |
| Tiempo de respuesta | Menor que Grok Build | No medido | Mayor que ChatGPT |

Los tres asistentes han obtenido el mismo resultado
en las pruebas automatizadas comunes.

Las principales diferencias se encuentran en la
profundidad de las explicaciones, la organización
del código, las validaciones y la gestión de errores.

En cuanto al tiempo de respuesta, la valoración se
basa en la observación durante los experimentos,
sin realizar mediciones cronometradas.

Los resultados muestran que las tres herramientas
pueden complementarse durante las diferentes fases
de un proyecto de desarrollo de software.

## Conclusiones

Tras realizar los tres experimentos comparativos,
considero que ChatGPT, Claude y Grok Build son
herramientas útiles como apoyo al desarrollo
de aplicaciones.

Desde mi experiencia, ChatGPT proporciona explicaciones
más detalladas y didácticas, facilitando la comprensión
de los conceptos y el aprendizaje de la programación.

Claude presenta un enfoque más técnico, profundizando
en la modularidad, las validaciones, la seguridad
y las pruebas automatizadas.

Grok Build destaca por sus explicaciones directas,
la presentación mediante Markdown y la organización
del código. Sin embargo, durante los experimentos
se han identificado algunas imprecisiones técnicas
y un mayor tiempo de respuesta respecto a ChatGPT.

Las tres herramientas han superado las 15 pruebas
automatizadas comunes, obteniendo un total de
45 pruebas superadas sin ningún fallo.

Durante esta actividad he aprendido a comparar
soluciones de programación, identificar errores,
ejecutar pruebas automatizadas mediante Node.js
y valorar diferentes estrategias de implementación.

Considero que utilizar estas herramientas de forma
complementaria puede mejorar la productividad
y la calidad del software desarrollado.

Sin embargo, es fundamental comprender, revisar
y validar el código generado antes de incorporarlo
a una aplicación.

La inteligencia artificial debe utilizarse como
una herramienta de apoyo al programador, sin
sustituir su capacidad de razonamiento, aprendizaje
y toma de decisiones.

Estas conclusiones se basan exclusivamente en los
experimentos realizados y no constituyen una
valoración general de todas las capacidades
de los asistentes evaluados.
