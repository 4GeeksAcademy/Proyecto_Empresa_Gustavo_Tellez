# Plan de desarrollo: Sitio Público de TrackFlow

## Objetivo

Construir el sitio público de TrackFlow con landing y formulario de solicitud de información, respetando `BRIEFING.md` y la estructura del monorepo. La aplicación vivirá en `uis/website`; no se implementarán backend, API ni persistencia.

## Etapas

1. **Preflight y alcance**
   - Comprobar `git status`, rama, remotos e historial antes de editar.
   - Confirmar si el PR #1 del hito anterior está integrado en `main`.
   - Preservar cambios existentes. Si la rama no corresponde a la base esperada o el PR no está integrado, detenerse y solicitar confirmación.
   - La sesión anterior observó la rama `feature/trackflow-public-website`; verificarla y no recrearla a ciegas.

2. **Ubicación y archivos existentes**
   - Leer `uis/README.md` y las instrucciones aplicables a `uis/website`.
   - Crear `uis/website/` si aún no existe.
   - Trasladar el scaffold mínimo y la carga Tailwind CDN de `index.html` raíz a `uis/website/index.html`; retirar el archivo raíz solo tras verificar que se preservó el contenido útil.
   - Crear `uis/website/application.html` y `uis/website/validation.js`; retirar sus homónimos raíz, que están vacíos, después de crear las nuevas versiones.
   - Evitar mantener copias duplicadas de la aplicación.

3. **Landing page**
   - Implementar HTML semántico, jerarquía de encabezados y navegación Inicio, Servicios, Cobertura y Contacto.
   - Incluir literalmente el titular, subtítulo y CTA del briefing, además de servicios, cobertura, beneficios, contactos y footer indicados.
   - Usar Tailwind Browser CDN ya presente, diseño responsive, metadatos SEO y el marcado JSON-LD `Organization` proporcionado.
   - Usar fotografías pertinentes de bancos de imágenes gratuitos; verificar los términos vigentes de uso y atribución de cada recurso, optimizarlo y añadir `alt`. No representar imágenes genéricas como instalaciones reales de TrackFlow.
   - Aplicar la identidad Corporate / Modern de `design_system_2.md`: CTA primary accesible, teal para acciones secundarias, superficies claras alternas y tipografías/espaciado definidos en `spec.md`.
   - Componer header, hero, servicios, cobertura, beneficios, contacto y footer según `spec.md`; seleccionar fotografía temática de bancos gratuitos para hero/servicios solo si aporta valor. En cobertura, no sugerir que imágenes genéricas son sedes reales. Sin claims, testimonios, FAQ, mapas ni cotización automática.
   - Aplicar grid de 12 columnas y contenedor máximo de 1200 px desde 1024 px; layout fluido entre 768–1023 px y una columna bajo 768 px.
   - Usar scrim sólido sobre el hero (sin gradientes), radios de 6–8 px, elevación suave en elementos repetidos y movimiento que respete `prefers-reduced-motion`.

4. **Formulario y validación**
   - Implementar en `application.html` los 12 campos con tipos, opciones, obligatoriedad y límites definidos por el briefing.
   - Asociar labels y mensajes con sus controles; incluir agrupaciones accesibles, contador de 500 caracteres, estados de foco/error/éxito, botón de envío y restablecimiento.
   - En `validation.js`, validar al escribir o perder foco y al enviar; mostrar los mensajes exactos del briefing, impedir envíos inválidos y anunciar errores de forma accesible.
   - Simular el envío válido y mostrar el mensaje de éxito, sin API ni persistencia.
   - Para la opción `0-100`, mostrar el texto exacto de advertencia del briefing de forma no bloqueante. No inventar reglas adicionales para "tipo de producto relevante".
   - Aplicar los estados visuales definidos en `spec.md`: normal, foco, válido opcional, error, advertencia y éxito; incluir estados de checkbox/radio y botones. Los mensajes se distinguen con texto/icono además del color.

5. **Verificación**
   - Probar entradas inválidas y válidas para todos los campos, campos opcionales vacíos, grupos de opciones, reset, envío exitoso y advertencia de bajo volumen.
   - Revisar vistas móvil, tablet y escritorio; navegación por teclado, labels, contraste, anuncios accesibles, consola, enlaces, imágenes y Schema.org.
   - Verificar que paleta, escalas tipográficas, letter-spacing `0`, grid, breakpoints, radios, elevación y estados visuales coinciden con `spec.md` y sus excepciones al Design System.
   - Verificar pares de contraste realmente utilizados, foco visible, teclado y `prefers-reduced-motion`; no asumir que la declaración WCAG del Design System sustituye las comprobaciones.
   - Ejecutar PageSpeed Insights sobre la URL pública; si no está disponible, usar Lighthouse. Guardar una captura para el PR. Objetivo mínimo: 80 puntos.

6. **Ejecución y entrega**
   - Revisar la configuración y documentación antes de elegir el servidor. No hay un `package.json` raíz ni un comando ya configurado.
   - Ejecutar desde la raíz un comando `npx` adecuado; preferir servir únicamente `uis/website`. Si se sirve la raíz como en el ejemplo académico, comprobar primero qué archivos quedarían expuestos.
   - Configurar el port forwarding de Codespaces como Public solo después de esa revisión.
   - Al finalizar las validaciones, preparar cambios únicamente relacionados con el sitio. Crear commit y abrir PR a `main` conforme a la autorización del usuario; incluir URL pública y captura de PageSpeed/Lighthouse. Entregar la URL solicitada por la plataforma académica.

## Decisiones confirmadas

- Ubicación de la aplicación: `uis/website`.
- `index.html` raíz contiene solo un scaffold mínimo y la carga de Tailwind CDN: trasladar ese contenido útil y retirar el original después de verificar la transferencia.
- `application.html` y `validation.js` raíz están vacíos: retirarlos al crear sus versiones en `uis/website`.
- La advertencia para `0-100` es no bloqueante y debe conservar el texto exacto del briefing.
- Reutilizar Tailwind Browser CDN; no instalar dependencias ni añadir configuración sin necesidad y autorización.
- `design_system_2.md` es la fuente de identidad visual; `spec.md` registra su aplicación a TrackFlow y las excepciones exigidas por las convenciones frontend.
- Aplicar `#9F3C00`/blanco para CTA, teal para acciones secundarias y éxito, superficies claras, tipografías y espaciado conforme a `spec.md`; mantener `letter-spacing: 0` y no usar gradientes en el hero.
- Mantener `© 2025` del briefing.

## Riesgos y pendientes

- PR #1 confirmado como integrado en `main`; la rama del hito estaba en el mismo commit que `main` durante el preflight. Volver a revisar Git antes de editar.
- Las opciones `501-2000` y `2000+` se solapan en 2000; conservarlas literalmente y no inventar un desempate.
- La exposición pública de un servidor desde la raíz puede revelar archivos ajenos al sitio.
- La condición "tipo de producto relevante" para el aviso de bajo volumen no está definida; se aplicará a la opción `0-100`, como advertencia no bloqueante, por decisión acordada.
- No se encontraron los componentes `@components/...` ni imágenes locales; seleccionar imágenes en bancos gratuitos y comprobar los términos/licencia y atribución de cada recurso. Resolver también la disponibilidad/fallback de las fuentes antes de implementarlas.
- El Design System ofrece paleta oscura, pero no se requiere modo oscuro; no ampliar alcance sin aprobación.

## Fuentes

- `BRIEFING.md`: fuente empresarial y funcional oficial.
- `AGENTS.md`: instrucciones y rutas protegidas.
- `memory-bank/projectbrief.md`, `memory-bank/techContext.md` y `memory-bank/progress.md`: contexto del proyecto y decisiones registradas.
- `README.md` y `uis/README.md`: organización del monorepo y ubicación de interfaces.
