# Technical Context — TrackFlow

## Propósito

Este documento registra exclusivamente decisiones técnicas respaldadas por el repositorio actual y separa claramente hechos confirmados de decisiones pendientes.

## Hechos confirmados

### Lenguaje base del prototipo HTML

- [index.html](../index.html) es un documento HTML válido con idioma español.
- Incluye Tailwind CSS mediante el navegador usando `@tailwindcss/browser@4` desde el CDN.
- [application.html](../application.html) existe pero está vacío.
- [validation.js](../validation.js) existe pero está vacío.

### Organización del monorepo

- `uis/` contiene todas las interfaces de usuario previstas.
- `uis/website` es la ubicación futura del sitio público.
- `uis/backoffice` es la ubicación futura del panel interno.
- `services/` contendrá las APIs y servicios FastAPI de la empresa.
- `agents/` contendrá agentes de IA con configuración, herramientas y pruebas.
- `skills/` contendrá capacidades reutilizables orientadas a trabajo y asistencia.
- `mcps/` contendrá servidores MCP específicos.
- `workflows/` contendrá automatizaciones y orquestaciones.
- `data/` contendrá datos crudos, pipelines, datos procesados y evaluaciones.
- `packages/` contendrá bibliotecas compartidas.
- `shared/` contendrá recursos compartidos menores.
- `docs/` contendrá documentación transversal.
- `scripts/` contendrá utilidades pequeñas y repetibles.
- `internal/` contendrá herramientas internas estructuradas.
- `infra/` contendrá infraestructura y despliegue.

### Paquetes compartidos

Existe el paquete privado `@repo/shared-types`, identificado en [packages/shared/package.json](../packages/shared/package.json).

- Nombre: `@repo/shared-types`.
- Versión: `0.0.1`.
- Punto de entrada y tipos: `index.ts`.
- Actualmente no tiene scripts definidos.
- No hay metadata que confirme un runner global de workspaces.

### Documentación de arquitectura

La estructura debe seguir las convenciones descritas en:

- [README.md](../README.md).
- [uis/README.md](../uis/README.md).
- [services/README.md](../services/README.md).
- [agents/README.md](../agents/README.md).
- [skills/README.md](../skills/README.md).
- [packages/README.md](../packages/README.md).
- [docs/README.md](../docs/README.md).
- [scripts/README.md](../scripts/README.md).
- [internal/README.md](../internal/README.md).
- [mcps/README.md](../mcps/README.md).
- [workflows/README.md](../workflows/README.md).

## Restricciones confirmadas

- Este hito no implementa aplicaciones, APIs, backoffice ni infraestructura de despliegue.
- No debe añadirse `docker-compose.yml` por esta tarea.
- No debe instalarse dependencias para completar la infraestructura de contexto y agentes.
- Las rutas `uis/website`, `uis/backoffice` y `services/` deben reservarse para futuras implementaciones.
- La carpeta `skills/` es documentación y capacidades de producto existentes; no sustituye ni debe mezclarse con `.agents/skills/`.

## Decisiones pendientes

Las siguientes decisiones no están respaldadas por archivos del repositorio:

- Framework final para el sitio público.
- Framework final para el backoffice.
- Estructura y estrategia concreta de una API FastAPI centralizada.
- Base de datos principal y proveedor cloud.
- Estrategia de autenticación y autorización.
- Formato final de despliegue y CI/CD.
- Convención de internacionalización para español e inglés.
- Sistema final de telemetría y logging.
- Configuración de un runner de monorepo.
- Versionado y consumo real del paquete `@repo/shared-types`.

No se deben presentar estas cuestiones como decisiones tomadas.

## Estructura futura documentada

El repositorio prevé que:

- Todo componente con interfaz visual viva bajo `uis/`.
- Los backends y workers vivan bajo `services/`.
- Los datos y pipelines vivan bajo `data/`.
- Los agentes vivan bajo `agents/`.
- Las capacidades reutilizables de agentes vivan bajo `skills/` o `.agents/skills/` según su alcance: producto frente a configuración del agente.
- Los servidores MCP vivan bajo `mcps/`.
- Las automatizaciones vivan bajo `workflows/`.
- Las decisiones arquitectónicas globales vivan bajo `docs/`.

## Fuente técnica

Este documento se construyó a partir del estado real observado en el repositorio y sus README. No presupone tecnologías futuras ni contradice `BRIEFING.md`.
