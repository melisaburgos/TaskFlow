
# Investigación de herramientas para el desarrollo de API REST

## 1. Axios

Axios es una biblioteca de JavaScript que permite realizar peticiones HTTP asíncronas desde el navegador y Node.js.

### Características

- Comunicación mediante los métodos GET, POST, PATCH y DELETE.
- Conversión automática de respuestas JSON.
- Gestión de errores HTTP.
- Configuración de tiempos de espera.
- Interceptores de peticiones y respuestas.

### Aplicación en TaskFlow

Podría utilizarse para centralizar la comunicación entre el frontend y el backend.

En nuestro proyecto se ha seleccionado Fetch API porque está integrado en el navegador y permite realizar las operaciones necesarias sin instalar dependencias adicionales.

Documentación oficial: https://axios-http.com/docs/intro

## 2. Postman

Postman es una herramienta que permite desarrollar, comprobar y documentar APIs.

### Características

- Envío de peticiones HTTP.
- Comprobación de códigos de estado.
- Organización de peticiones mediante colecciones.
- Configuración de variables de entorno.
- Automatización de pruebas.

### Aplicación en TaskFlow

Permite comprobar el funcionamiento de los endpoints de nuestra API REST sin depender del frontend.

En este proyecto se ha utilizado Thunder Client como alternativa integrada en Visual Studio Code, realizando pruebas de integración y exportando la colección de peticiones.

Documentación oficial: https://learning.postman.com/

## 3. Sentry

Sentry es una plataforma de monitorización que permite detectar errores y analizar el rendimiento de las aplicaciones.

### Características

- Registro de excepciones.
- Identificación del origen de los errores.
- Monitorización del rendimiento.
- Notificaciones de incidencias.
- Integración con Node.js y Express.

### Aplicación en TaskFlow

Podría incorporarse en futuras fases para detectar errores del frontend y del backend en entornos de producción.

Actualmente, TaskFlow utiliza un middleware global para gestionar las excepciones y registrar los errores internos del servidor en la consola.

Documentación oficial: https://docs.sentry.io/

## 4. Swagger

Swagger es un conjunto de herramientas para diseñar, documentar y probar APIs mediante la especificación OpenAPI.

### Características

- Documentación de endpoints.
- Descripción de parámetros y respuestas.
- Definición de estructuras de datos.
- Documentación interactiva mediante Swagger UI.
- Ejecución de peticiones desde la documentación.

### Aplicación en TaskFlow

Podría utilizarse para generar documentación interactiva de los endpoints GET, POST, PATCH y DELETE.

En esta fase, la API REST está documentada en el README y mediante una colección de Thunder Client.

Documentación oficial: https://swagger.io/docs/

## Comparativa

| Herramienta | Finalidad | Aplicación en TaskFlow |
|-------------|-----------|------------------------|
| Axios | Comunicación HTTP | Alternativa a Fetch API |
| Postman | Pruebas de API | Alternativa a Thunder Client |
| Sentry | Monitorización de errores | Posible integración futura |
| Swagger | Documentación de API | Posible integración futura |

## Conclusión

Estas herramientas permiten mejorar la comunicación, las pruebas, la monitorización y la documentación de una API REST.

Para esta fase de TaskFlow se ha optado por Fetch API, Thunder Client, un middleware global de excepciones y documentación mediante Markdown, cumpliendo los objetivos de la actividad sin incorporar dependencias innecesarias.
