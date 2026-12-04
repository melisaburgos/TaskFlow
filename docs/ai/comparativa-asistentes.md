# Comparativa de asistentes de inteligencia artificial

## Objetivo

Comparar ChatGPT y Claude como asistentes de programación
aplicados al desarrollo de TaskFlow.

## Herramientas utilizadas

- ChatGPT.
- Claude.

## Explicación de conceptos técnicos

**Fecha:** 04/12/2026

**Prompt utilizado en ambos asistentes:**

> Estoy desarrollando una aplicación web de gestión de tareas
> llamada TaskFlow utilizando HTML, CSS y JavaScript.
> Explícame qué es LocalStorage, cómo funciona, cuáles son
> sus ventajas y limitaciones, y cómo permite conservar las
> tareas después de recargar la página.
> Incluye un ejemplo sencillo de código JavaScript y explica
> cada una de sus instrucciones.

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

### Comparación

Ambos asistentes explican correctamente el funcionamiento
de LocalStorage y su aplicación en TaskFlow.

ChatGPT proporciona una explicación más extensa que,
desde mi punto de vista, facilita la comprensión
de los conceptos técnicos.

Claude presenta una explicación más concisa e incluye
recomendaciones técnicas sobre seguridad y gestión
de errores.

### Observación técnica

El ejemplo de Claude añade una tarea automáticamente
cada vez que se ejecuta el script. Esta instrucción
debería adaptarse antes de integrar el código en TaskFlow.

### Conclusión del experimento

Ambos asistentes son útiles como herramientas de apoyo
al desarrollo.

Personalmente, considero que ChatGPT facilita la
comprensión de los conceptos, mientras que Claude
aporta recomendaciones técnicas interesantes.

Es necesario revisar y validar el código generado
por cualquier asistente antes de incorporarlo
a una aplicación.

## Detección de errores de código

### Experimento 2: Detección y corrección de errores

**Fecha:** 04/12/2026

**Objetivo:**

Comparar la capacidad de ChatGPT y Claude para detectar,
explicar y corregir errores de JavaScript relacionados
con LocalStorage.

### Código proporcionado a ambos asistentes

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

### Comparación de resultados

| Criterio | ChatGPT | Claude |
|---|---|---|
| Detección de errores | Correcta | Correcta |
| Claridad | Didáctica | Técnica |
| Validaciones | Fundamentales | Más avanzadas |
| Gestión de errores | Correcta | Más preventiva |
| Seguridad | Consideraciones generales | Más detallada |
| Facilidad de comprensión | Alta | Requiere más conocimientos |

### Valoración personal

Tras comparar las respuestas, considero que ChatGPT
proporciona explicaciones más didácticas y facilita
la comprensión de los conceptos de programación.

Claude presenta un enfoque más técnico y profundiza
en la mejora del código, las validaciones, la seguridad
y la prevención de posibles errores.

Sin embargo, algunas de sus propuestas, como limitar
el texto a 200 caracteres, requieren valorar previamente
las necesidades de la aplicación.

### Conclusión

Ambos asistentes han identificado correctamente los
errores principales del código.

Considero que son herramientas complementarias:
ChatGPT como apoyo al aprendizaje y Claude como recurso
adicional para mejorar la calidad y robustez del código.

Las soluciones se han evaluado mediante análisis estático,
sin ejecutarlas ni incorporarlas al código de TaskFlow.

## Generación de funciones

### Experimento 3: Generación de funciones JavaScript

**Fecha:** 04/12/2026

**Objetivo:**

Evaluar la capacidad de ChatGPT y Claude para generar
funciones JavaScript a partir de instrucciones en
lenguaje natural.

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

### Verificación de resultados

Se han ejecutado ambas soluciones mediante Node.js,
utilizando 15 casos de prueba comunes.

Los resultados se han vuelto a verificar mediante
Node.js 24.13.0.

| Asistente | Pruebas superadas |
|---|---|
| ChatGPT | 15 de 15 |
| Claude | 15 de 15 |
| Total | 30 de 30 |

Adicionalmente, Claude ha superado las 18 pruebas
incluidas en su propio archivo de test.

### Observaciones técnicas

ChatGPT destaca por la claridad de sus explicaciones
y por facilitar la comprensión de la implementación.

Claude proporciona una estructura más modular,
separando el código de las pruebas automatizadas.

Ante una tarea con datos incorrectos en las propiedades
que valida, ChatGPT genera una excepción, mientras
que Claude omite dicha tarea.

Ambas soluciones devuelven un nuevo array, aunque
mantienen las referencias a los objetos originales.

También sería necesario valorar el tratamiento de la
letra ñ y ampliar las validaciones de id y fecha.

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
diferencias en los enfoques de ambos asistentes.

| Aspecto | ChatGPT | Claude |
|---|---|---|
| Explicación de conceptos | Didáctica | Técnica |
| Detección de errores | Correcta | Correcta |
| Generación de funciones | Correcta | Correcta |
| Validaciones | Adecuadas | Más avanzadas en las pruebas realizadas |
| Seguridad | Adecuada | Más detallada |
| Modularidad | Buena | Mayor en los ejemplos analizados |
| Documentación | Completa | Más especializada |
| Pruebas automatizadas | Básicas | Más estructuradas |
| Pruebas comunes | 15/15 | 15/15 |
| Facilidad de aprendizaje | Alta | Más orientada al desarrollo técnico |

Los resultados muestran que ambas herramientas pueden
complementarse durante las diferentes fases de un
proyecto de desarrollo de software.

## Conclusiones

Tras realizar los tres experimentos comparativos,
considero que ChatGPT y Claude son herramientas útiles
como apoyo al desarrollo de aplicaciones.

Desde mi experiencia, ChatGPT proporciona explicaciones
más detalladas y didácticas, facilitando la comprensión
de los conceptos y el aprendizaje de la programación.

Por otro lado, Claude presenta un enfoque más técnico,
profundizando en la mejora del código, la modularidad,
las validaciones, la seguridad y las pruebas automatizadas.

Considero que utilizar ambas herramientas de forma
complementaria puede mejorar la productividad y la
calidad del software desarrollado.

Sin embargo, es fundamental revisar, comprender y
validar las soluciones generadas antes de incorporarlas
a una aplicación.

La inteligencia artificial debe utilizarse como una
herramienta de apoyo al programador, sin sustituir
su capacidad de razonamiento, aprendizaje y toma
de decisiones.

Estas conclusiones se basan en los tres experimentos
realizados y no constituyen una valoración general
de todas las capacidades de ambos asistentes.