---
name: trackflow-context-validation
description: 'Validate TrackFlow changes against BRIEFING.md and the monorepo structure. Use when reviewing documentation or code changes before delivery.'
argument-hint: 'Provide the files or diff that should be validated.'
user-invocable: true
disable-model-invocation: false
---

# TrackFlow Context Validation

## Objetivo único

Comprobar que un cambio propuesto es coherente con el contexto empresarial de TrackFlow, con `BRIEFING.md` y con las responsabilidades de las carpetas del monorepo.

## Inputs

- Lista de archivos modificados, creados o eliminados.
- Diff o resumen verificable de los cambios.
- Si aplica, README de la carpeta donde se realizará el cambio.
- Referencias a decisiones pendientes o aprobaciones relevantes.

## Procedimiento

1. Leer `memory-bank/projectbrief.md` y `BRIEFING.md`.
2. Leer `memory-bank/techContext.md` y `memory-bank/progress.md`.
3. Comprobar cada dato empresarial modificado contra `BRIEFING.md`:
   - Nombre de la empresa.
   - Fundación y mercados.
   - Servicios.
   - Clientes.
   - Ubicaciones.
   - Stakeholder y CTO.
   - Necesidades funcionales actuales.
4. Revisar el README de cada carpeta afectada.
5. Confirmar que la ubicación del cambio corresponde a su responsabilidad.
6. Revisar `git status` y el diff completo.
7. Comparar el resultado con los criterios de aceptación.

## Criterios de aceptación

- Todo dato empresarial presente en el cambio coincide con `BRIEFING.md`.
- No se inventan tecnologías, proveedores, endpoints, decisiones arquitectónicas o datos personales.
- Las decisiones pendientes están identificadas como pendientes y no como hechos confirmados.
- Los cambios respetan las responsabilidades de `uis/`, `services/`, `data/`, `agents/`, `skills/`, `mcps/`, `workflows/`, `packages/`, `docs/`, `scripts/` e `internal/`.
- No se crea una estructura paralela ni una aplicación duplicada.
- No se modifican `CONTEXT.md`, `CONTEXT.es.md`, `company-choice.md` ni rutas protegidas por `AGENTS.md` sin aprobación explícita.
- No se implementan `uis/website`, `uis/backoffice` ni APIs dentro de una tarea que solo exige la infraestructura de contexto y agentes.
- Los archivos Markdown tienen títulos, estructura y frontmatter válidos.
- El diff contiene únicamente cambios relacionados con la tarea aprobada.

## Resultado esperado

Entregar una lista breve con:

- Archivos validados.
- Cumplimientos confirmados.
- Riesgos o contradicciones encontrados.
- Archivos protegidos afectados, si existen.
- Decisión final: aprobado o bloqueado para confirmar con el usuario.
