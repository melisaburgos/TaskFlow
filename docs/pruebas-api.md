# Pruebas de integración — TaskFlow API REST

**Fecha:** 07/12/2026  
**Herramienta:** Thunder Client  
**Fase:** 3C — Robustez, manejo de excepciones y pruebas de red.

## Resultados

| Método | Caso de prueba | HTTP esperado | HTTP obtenido | Resultado |
|---|---|---|---|---|
| GET | Consultar tareas | 200 | 200 | Correcto |
| POST | Crear tarea válida | 201 | 201 | Correcto |
| POST | Crear tarea sin título | 400 | 400 | Correcto |
| DELETE | Eliminar tarea existente | 204 | 204 | Correcto |
| DELETE | Eliminar tarea inexistente | 404 | 404 | Correcto |
| POST | Petición sin cuerpo | 400 | 400 | Correcto |

## Incidencia detectada y corregida

Durante las pruebas se detectó un error HTTP 500 al recibir una petición sin cuerpo. Se corrigió el controlador para gestionar los casos en los que `req.body` es undefined.

Tras la corrección, el servidor devuelve correctamente HTTP 400 Bad Request.

## Colección de pruebas

Las peticiones se encuentran en el archivo `thunder-collection-taskflow.json`, que permite importar la colección en Thunder Client.

Para repetir la prueba DELETE de una tarea existente, debe utilizarse el identificador generado al crear una nueva tarea, ya que el almacenamiento es temporal.

## Conclusión

Las seis comprobaciones realizadas han obtenido los resultados esperados. Se ha verificado el funcionamiento de la API REST y la gestión de errores en los casos probados.