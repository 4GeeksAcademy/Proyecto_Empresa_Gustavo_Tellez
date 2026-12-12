# Progress — TrackFlow

## Estado actual

Fecha de registro: 12 de diciembre de 2026.

El repositorio se encuentra en la rama `feature/agent-memory-bank` y contiene una plantilla de monorepo para proyectos transversales de ingeniería de IA.

Este hito está preparando memoria persistente e instrucciones para agentes. No implementa aplicaciones ni servicios.

## Trabajo completado

- Se confirmó que `BRIEFING.md` es la fuente oficial del contexto empresarial.
- Se identificaron los servicios, mercados, clientes y necesidad comercial de TrackFlow.
- Se confirmó que `CONTEXT.md` es un placeholder y no sustituye al briefing.
- Se auditaron los README principales y las responsabilidades de las carpetas.
- Se confirmó que no existen previamente `AGENTS.md`, `memory-bank/`, `.agents/rules/` ni `.agents/skills/` en el repositorio.
- Se creó `memory-bank/projectbrief.md` exclusivamente desde `BRIEFING.md`.
- Se creó `memory-bank/techContext.md` separando hechos confirmados y decisiones pendientes.
- Se creó `AGENTS.md` con lectura inicial, flujo previo a commits y archivos protegidos.
- Se creó `.agents/rules/trackflow-context.instructions.md` con alcance por patrón de archivos.
- Se creó `.agents/skills/trackflow-context-validation/SKILL.md` con objetivo único, inputs y criterios verificables.

## Estado de archivos principales

### Documentación empresarial

- `BRIEFING.md`: disponible y completo; fuente oficial.
- `CONTEXT.md`: placeholder; fuera del alcance de este hito.
- `CONTEXT.es.md`: briefing interno ampliado; no reemplaza a `BRIEFING.md`.
- `company-choice.md`: registra la elección de TrackFlow y una posible idea de IA futura.

### Aplicaciones

- `index.html`: demo HTML básico con Tailwind cargado desde CDN.
- `application.html`: vacío.
- `validation.js`: vacío.
- `uis/website`: todavía no existe.
- `uis/backoffice`: todavía no existe.
- `services/`: existe como carpeta documental, pero no contiene una API implementada.

### Configuración de agentes

- `AGENTS.md`: creado.
- `memory-bank/`: contiene el brief, el contexto técnico y el progreso actual.
- `.agents/rules/`: contiene una regla TrackFlow con alcance por patrón de archivos.
- `.agents/skills/`: contiene la skill `trackflow-context-validation`.

## Tareas pendientes de este hito

1. Realizar la revisión final del diff completo, si el usuario solicita un commit posterior.
2. Mantener `CONTEXT.md` y las aplicaciones futuras fuera del alcance de este hito.
3. Obtener aprobación antes de commits o Pull Requests.

## Próximos pasos fuera de este hito

- Implementar el sitio público dentro de `uis/website` siguiendo el diseño y validaciones de `BRIEFING.md`.
- Implementar el backoffice dentro de `uis/backoffice` cuando exista una planificación aprobada.
- Implementar las APIs dentro de `services/` sin crear una estructura paralela.
- Conectar datos, agentes y workflows solo después de definir las decisiones técnicas pendientes.

## Limitaciones conocidas

- No existe un runner global de monorepo configurado.
- No existe `docker-compose.yml`.
- No se confirmó un framework final para frontend o backend.
- No se confirmó una base de datos, proveedor cloud ni estrategia de despliegue.
- No se implementó la infraestructura de aplicaciones solicitada fuera de esta configuración de contexto.

## Criterios de avance

Este hito se considera entregable cuando:

- Los tres archivos del memory bank están presentes y son coherentes.
- `AGENTS.md` define lectura inicial, flujo previo a commits y protecciones.
- Existe al menos una regla específica de TrackFlow con alcance declarado.
- Existe al menos una skill con objetivo único, inputs y criterios verificables.
- Los cambios no modifican `CONTEXT.md`, aplicaciones futuras ni infraestructura no exigida.
