# Tareas verificables: Sitio Público de TrackFlow

Las tareas se ejecutarán después de aprobar el preflight. Una tarea se marca completa solo cuando se cumple y puede verificarse su criterio de aceptación.

## 1. Preflight

- [x] Registrar la salida de `git status` y confirmar si hay cambios locales que deban preservarse.
  - **Verificación:** lista de rama y archivos modificados revisada antes de editar.
- [x] Confirmar rama actual, remotos y base de la rama del hito.
  - **Verificación:** rama `feature/trackflow-public-website` o decisión confirmada sobre la rama correcta; no crear una rama duplicada.
- [x] Confirmar el estado de integración del PR #1 hacia `main`.
  - **Verificación:** estado consultado en GitHub o evidencia de Git; detenerse y pedir confirmación si no está integrado.
- [x] Leer `uis/README.md` y las instrucciones aplicables a `uis/website`.
  - **Verificación:** ubicación y responsabilidades respetadas; no se crea una estructura de aplicación paralela.
- [x] Comprobar las referencias `@components/button.html`, `card.html`, `input-field.html` y `typography.html`, y buscar recursos de imagen locales.
  - **Verificación:** no se encontraron los archivos de componentes ni imágenes locales; registrarlos como dependencias pendientes, sin asumir que existen.

## 2. Organización de archivos

- [x] Crear `uis/website/` si no existe.
  - **Verificación:** la carpeta está en la ubicación de UI pública establecida por el monorepo.
- [x] Crear `uis/website/index.html`, trasladando el scaffold mínimo y la referencia a Tailwind CDN del `index.html` raíz.
  - **Verificación:** la nueva página carga Tailwind; el scaffold útil se conserva; no quedan dos copias de la aplicación.
- [x] Crear `uis/website/application.html` y `uis/website/validation.js`.
  - **Verificación:** ambos archivos están en `uis/website` y son referenciados correctamente.
- [x] Retirar `index.html`, `application.html` y `validation.js` de la raíz, después de verificar la transferencia.
  - **Verificación:** las versiones nuevas funcionan y no quedan archivos duplicados en la raíz; `BRIEFING.md`, Memory Bank y archivos de instrucciones siguen intactos.

## 3. Landing page

- [x] Añadir idioma español, título, descripción SEO y metadatos de viewport.
  - **Verificación:** cada metadato requerido está presente y el HTML declara `lang="es"`.
- [x] Implementar header y navegación a Inicio, Servicios, Cobertura y Contacto.
  - **Verificación:** cada enlace llega a su sección; se puede usar con teclado.
- [x] Incluir el titular, subtítulo y CTA exactos del briefing.
  - **Verificación:** texto comparado con `BRIEFING.md`; CTA abre el formulario.
- [x] Incluir las tres secciones de servicios con sus detalles requeridos.
  - **Verificación:** Gestión de Almacenes, Entregas de Última Milla y Logística Inversa presentan los puntos del briefing.
- [x] Incluir cobertura de Estados Unidos y España según el briefing.
  - **Verificación:** Los Ángeles/Zaragoza, alcance y carriers coinciden con la fuente.
- [x] Incluir los cuatro beneficios y los datos de contacto indicados.
  - **Verificación:** contenido comprobado contra `BRIEFING.md`, sin nuevas afirmaciones.
- [x] Implementar footer con `© 2025 TrackFlow`, derechos reservados y enlace de LinkedIn.
  - **Verificación:** texto y URL coinciden con el briefing.
- [x] Añadir el JSON-LD `Organization` proporcionado.
  - **Verificación:** JSON válido y valores coincidentes con `BRIEFING.md`.
- [x] Integrar fotografía ilustrativa de un banco gratuito mediante URL, sin guardar una copia local.
  - **Verificación:** la página usa URL de imagen con parámetros CDN de tamaño/calidad, tiene `alt` descriptivo y aclara que no representa instalaciones de TrackFlow.
- [ ] Confirmar los términos vigentes de uso y atribución de la imagen antes de publicar.
  - **Verificación:** guardar referencia y licencia del recurso; el endpoint de licencia de Unsplash respondió `401` durante esta sesión, por lo que la revisión queda pendiente.
- [x] Aplicar estructura responsive con Tailwind y estados de foco visibles en el código.
  - **Verificación:** breakpoints mobile-first, navegación y clases de foco están implementados; queda pendiente la inspección visual en navegador.
- [x] Implementar la composición visual por sección descrita en `spec.md` y conservar el orden del briefing.
  - **Verificación:** header, hero, servicios, cobertura, beneficios, contacto y footer tienen la distribución y jerarquía tipográfica documentadas; no hay secciones añadidas.
- [x] Aplicar tokens de color y semántica visual del Design System.
  - **Verificación:** CTA primary `#9F3C00` con texto blanco; acciones secundarias/éxito teal; superficies claras alternas; textos, bordes y errores usan tokens de `spec.md`; advertencia tiene etiqueta/icono además del acento de color.
- [x] Aplicar la escala tipográfica, layout y espaciado descritos en `spec.md`.
  - **Verificación:** fuentes/escala y pesos corresponden a Afacad Flux e Instrument Sans; Spline Sans Mono solo se usa si hay cifras operativas pertinentes; contenedor de 1200 px y 12 columnas desde 1024 px, tablet 768–1023 px y móvil <768 px; márgenes, gutters y bandas respetan los valores acordados; `letter-spacing` queda en 0.
- [x] Aplicar formas, elevación y movimiento del Design System con las excepciones documentadas.
  - **Verificación:** radios 6–8 px; superficies alternas; sombras suaves solo en elementos repetidos; no hay tarjetas anidadas, gradiente en hero ni animación que ignore `prefers-reduced-motion`.

## 4. Formulario

- [x] Añadir los 12 campos con tipos, nombres, opciones y requisitos del briefing: empresa, contacto, email, teléfono, web opcional, país, producto, volumen, servicios, proveedor 3PL, comentarios y privacidad.
  - **Verificación:** lista de campos y opciones comparada con la tabla de `BRIEFING.md`; no hay campos inventados.
- [x] Asociar cada `label` a su control; agrupar servicios y opciones 3PL con `fieldset`/`legend` cuando corresponda.
  - **Verificación:** todos los controles tienen nombre accesible y asociación correcta.
- [x] Marcar obligatoriedad y límites en los controles apropiados.
  - **Verificación:** campos requeridos, URL opcional y máximo de 500 caracteres concuerdan con la fuente.
- [x] Añadir contador visible para comentarios y estados de foco, error y éxito.
  - **Verificación:** contador se actualiza al escribir y el foco es perceptible con teclado.
- [x] Añadir botones para enviar y restablecer.
  - **Verificación:** ambos se pueden activar con teclado; restablecer limpia el formulario y sus estados.
- [x] Estilizar estados normal, foco, válido opcional, error, advertencia y éxito, además de checkbox, radio y botones.
  - **Verificación:** colores/estados coinciden con `spec.md`, foco visible, error/advertencia/éxito comunicados con texto/icono y los mensajes siguen literales del briefing.
- [x] Componer el formulario con agrupaciones y distribución responsive.
  - **Verificación:** grupos de servicios y 3PL con `fieldset`/`legend`; campos cortos pueden distribuirse en dos columnas en escritorio; una columna en móvil; comentarios, grupos y privacidad conservan ancho legible; sin tarjetas anidadas.

## 5. Validación y envío simulado

- [x] Validar empresa (mínimo 2 caracteres) y contacto (mínimo 2 palabras).
  - **Verificación:** casos válidos e inválidos muestran el mensaje exacto correspondiente.
- [x] Validar email, teléfono internacional y URL opcional.
  - **Verificación:** email con formato válido; teléfono comienza con `+`; URL proporcionada comienza con `http://` o `https://`; mensajes coinciden con el briefing.
- [x] Validar país, producto, volumen, selección de al menos un servicio, opción 3PL y privacidad.
  - **Verificación:** cada selección faltante impide enviar y muestra su mensaje exacto.
- [x] Limitar comentarios a 500 caracteres y asociar el mensaje de error especificado.
  - **Verificación:** límite y contador funcionan; texto de error incluye el número restante según corresponda.
- [x] Validar durante escritura o pérdida de foco y volver a validar al enviar.
  - **Verificación:** errores se actualizan en los eventos previstos y no se envía el formulario inválido.
- [x] Asociar errores a sus campos y anunciarlos a tecnologías de asistencia.
  - **Verificación:** asociación accesible y anuncios comprobados con las herramientas disponibles.
- [x] Verificar contraste de todos los pares de color usados, incluidos foco y estados del formulario.
  - **Verificación:** los pares realmente implementados cumplen WCAG AA aplicable; no se toma la declaración general del Design System como sustituto de medirlos.
- [x] Mostrar el aviso literal de bajo volumen al elegir `0-100`.
  - **Verificación:** texto igual al briefing; aparece para esa opción y no bloquea el envío válido.
- [x] Simular el envío válido y mostrar el mensaje de éxito exacto.
  - **Verificación:** no se realiza petición de red ni persistencia; aparece el mensaje del briefing.
- [x] Restablecer valores, errores, aviso, contador y éxito.
  - **Verificación:** tras restablecer, el formulario vuelve al estado inicial.

## 6. Ejecución, calidad y entrega

- [x] Revisar el comando y la configuración antes de iniciar el servidor.
  - **Verificación:** comando `npx` funciona desde la raíz sin añadir dependencias al proyecto; se documenta qué directorio expone.
- [x] Revisar que el servidor no exponga archivos ajenos al sitio antes de hacer público el port forwarding.
  - **Verificación:** el alcance servido se limita a la vista pública o se aprobó explícitamente la exposición necesaria.
- [ ] Probar landing y formulario en móvil, tablet y escritorio; revisar navegación por teclado, contraste, consola, enlaces e imágenes.
  - **Verificación:** sin errores de consola, enlaces rotos, controles inaccesibles ni desbordamientos visibles.
- [x] Revisar la implementación visual frente a `design_system_2.md` y las excepciones documentadas en `spec.md`.
  - **Verificación:** no aparecen textos promocionales de ejemplo, mayúsculas que alteren copy, componentes no disponibles, gradientes en hero ni funcionalidades fuera de alcance.
- [ ] Ejecutar PageSpeed Insights o Lighthouse y guardar captura.
  - **Verificación:** puntuación de rendimiento de al menos 80 y captura disponible para el PR.
- [ ] Revisar diff y estado de Git antes de commit.
  - **Verificación:** solo cambios del sitio y traslado/limpieza autorizados; `BRIEFING.md`, Memory Bank, `AGENTS.md` y archivos ajenos sin cambios.
- [ ] Abrir PR a `main` con descripción, URL pública y captura de rendimiento, si está autorizado.
  - **Verificación:** PR dirigido a `main` y limitado al hito del sitio web.
- [ ] Entregar la URL pública solicitada por la plataforma académica.
  - **Verificación:** URL accesible y corresponde al sitio de TrackFlow.
