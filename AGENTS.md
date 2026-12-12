# Instrucciones para agentes — TrackFlow

## Fuente de verdad

Antes de comenzar una tarea, lee estos archivos en este orden:

1. `memory-bank/projectbrief.md`: contexto empresarial y alcance funcional aprobado.
2. `memory-bank/techContext.md`: hechos técnicos confirmados y decisiones pendientes.
3. `memory-bank/progress.md`: estado real y trabajo pendiente.
4. `BRIEFING.md`: fuente empresarial oficial y resolución final ante conflictos de contexto.

También lee el README de la carpeta donde trabajes antes de modificarla. No uses `CONTEXT.es.md` ni `company-choice.md` para inventar datos empresariales que no estén confirmados en `BRIEFING.md`.

## Reglas operativas

- Mantén la documentación específica para TrackFlow.
- No inventes datos de negocio, tecnología, arquitectura, proveedores, endpoints ni decisiones pendientes.
- Diferencia hechos confirmados, decisiones tomadas y cuestiones pendientes.
- Respeta la estructura del monorepo y no crees árboles paralelos.
- No confundas `.agents/skills/` con la carpeta de producto `skills/`.
- No implementes aplicaciones futuras dentro de esta tarea de preparación del repositorio.
- Si aparece una contradicción o falta información suficiente, detente y solicita confirmación antes de editar.

## Flujo obligatorio antes de cada commit

Antes de crear un commit, el agente debe completar los siguientes pasos:

1. **Verificar contexto**
   - Leer el Memory Bank y `BRIEFING.md`.
   - Confirmar que la tarea no cambia hechos empresariales ni introduce información no respaldada.

2. **Inspeccionar alcance**
   - Revisar `git status` y la lista exacta de archivos modificados.
   - Confirmar que cada cambio pertenece al hito solicitado.

3. **Validar estructura y documentación**
   - Leer los README relevantes de las carpetas afectadas.
   - Comprobar enlaces locales, nombres de archivos, sintaxis Markdown y compatibilidad con la organización del monorepo.

4. **Comprobar restricciones**
   - Verificar que no se modificaron archivos protegidos ni rutas futuras sin aprobación.
   - Confirmar que no se instaló dependencias ni se añadieron infraestructura no exigida.

5. **Revisar y resumir el diff**
   - Revisar el diff completo y explicar los cambios antes del commit.
   - Confirmar que no existen cambios accidentales, duplicados o documentación contradictoria.

## Archivos y carpetas protegidos

No modificar ni eliminar sin confirmación explícita:

- `CONTEXT.md`.
- `CONTEXT.es.md`.
- `BRIEFING.md`.
- `company-choice.md`.
- `index.html`.
- `application.html`.
- `validation.js`.
- `uis/website/` si se crea en el futuro.
- `uis/backoffice/` si se crea en el futuro.
- `services/` para implementación de aplicaciones o APIs.
- `data/` para infraestructura de datos ajena a este hito.
- `infra/` y archivos de despliegue.
- `docker-compose.yml`, si existe o se solicita añadirlo en una tarea posterior.

Solo se permiten modificaciones en estas rutas cuando la tarea explícita autorice la implementación correspondiente.

## Validaciones antes de entregar cambios

El agente debe ejecutar o comprobar, según disponibilidad:

- Lectura completa de los archivos modificados.
- Consistencia con `BRIEFING.md`.
- Coincidencia de los datos empresariales entre el memory bank y la documentación oficial.
- Separación entre hechos confirmados y decisiones pendientes.
- Sintaxis válida de Markdown y YAML donde corresponda.
- Ausencia de enlaces rotos locales evidentes.
- Respeto de las responsabilidades descritas por los README.
- Ausencia de cambios fuera del alcance solicitado.
- Estado de Git mediante `git status` y revisión del diff.

## Convenciones de estructura

- `uis/`: interfaces de usuario.
- `services/`: APIs y backend.
- `data/`: datos y pipelines.
- `agents/`: agentes de producto.
- `skills/`: skills reutilizables de producto.
- `.agents/skills/`: skills de configuración o workflow para agentes del entorno.
- `mcps/`: servidores MCP.
- `workflows/`: automatizaciones.
- `packages/`: bibliotecas compartidas.
- `docs/`: documentación transversal.
- `scripts/`: scripts auxiliares.
- `internal/`: herramientas internas estructuradas.

## Criterios de entrega

Un cambio está listo para entrega cuando:

- El trabajo solicitado está completo.
- No existen contradicciones con `BRIEFING.md`.
- No hay archivos ajenos modificados.
- Las rutas protegidas permanecen intactas.
- El usuario puede revisar el diff completo antes de aprobar un commit o Pull Request.
