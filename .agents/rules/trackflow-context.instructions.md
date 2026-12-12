---
description: "Use when working on TrackFlow business context, memory-bank documentation, or future website, backoffice, service, and data changes."
applyTo:
  - "BRIEFING.md"
  - "memory-bank/**"
  - "CONTEXT.md"
  - "CONTEXT.es.md"
  - "company-choice.md"
  - "uis/**"
  - "services/**"
  - "data/**"
---

# TrackFlow context rule

## Alcance

El alcance de esta regla se declara mediante los patrones `applyTo` del frontmatter anterior. Debe aplicarse al trabajar con contexto empresarial, memoria persistente o áreas futuras de producto TrackFlow. Este repositorio no contiene una comprobación que permita afirmar que el entorno carga este archivo automáticamente.

## Fuentes de verdad

- Usa `BRIEFING.md` como fuente oficial de datos empresariales.
- Usa `memory-bank/projectbrief.md`, `memory-bank/techContext.md` y `memory-bank/progress.md` para contexto persistente del repositorio.
- No inventes datos que no estén confirmados en `BRIEFING.md` o en el repositorio real.
- Trata `CONTEXT.es.md` y `company-choice.md` como documentación complementaria, no como sustitutos del briefing oficial.

## Hechos TrackFlow que deben respetarse

- TrackFlow gestiona almacenes y entregas de última milla desde 2009.
- Opera en Estados Unidos, con almacén en Los Ángeles, y España, con almacén en Zaragoza.
- Ofrece gestión de almacenes, entregas de última milla y logística inversa.
- Sus clientes son marcas medianas de moda, electrónica y cosmética en e-commerce.
- El stakeholder del sitio comercial es Miguel Torres, Director Comercial.
- El responsable tecnológico es Andrés Kim, CTO.
- El primer hito es preparar la infraestructura de contexto y agentes, no construir la aplicación pública ni las APIs.

## Restricciones por área

- Cualquier cambio en `uis/` debe respetar `uis/README.md` y esperar una tarea explícita de implementación.
- Cualquier cambio en `services/` debe respetar `services/README.md` y no crear microservicios paralelos.
- Cualquier cambio en `data/` debe respetar la separación entre datos crudos, pipelines, datos procesados y evaluación.
- No modifiques `CONTEXT.md` dentro de esta tarea.
- No implementes `uis/website`, `uis/backoffice` o servicios FastAPI sin autorización posterior.

## Validación

Antes de finalizar un cambio cubierto por esta regla:

1. Contrasta todos los nombres, mercados, servicios y ubicaciones con `BRIEFING.md`.
2. Distingue claramente hechos confirmados de decisiones pendientes.
3. Comprueba que no se creó documentación duplicada ni una estructura paralela.
4. Confirma que el diff respeta el alcance del hito actual.
