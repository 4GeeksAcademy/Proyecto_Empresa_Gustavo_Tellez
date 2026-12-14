# Especificación del sitio web público de TrackFlow

## Estado y jerarquía de fuentes

Este documento especifica el hito del sitio web público; no constituye una implementación. `BRIEFING.md` es la fuente de verdad para datos empresariales, contenidos, campos, opciones, validaciones y mensajes. `design_system_2.md` es la fuente visual para identidad, paleta, tipografía, espaciado, formas, elevación y movimiento. Las convenciones del monorepo y decisiones técnicas documentadas se toman de `AGENTS.md`, `memory-bank/` y los README aplicables. Los ejemplos promocionales del Design System no sustituyen contenido empresarial del briefing. Si hay contradicciones entre fuentes, se documentan sin alterar la arquitectura ni inventar requisitos.

## 3.1. Descripción del proyecto

TrackFlow es una empresa de gestión de almacenes y entregas de última milla fundada en 2009 en Los Ángeles, Estados Unidos. Opera en Estados Unidos, con almacén en Los Ángeles, y España, con almacén en Zaragoza. Cuenta con aproximadamente 130 empleados y alrededor de 9 millones de euros de facturación anual.

Sus servicios son:

- Gestión de almacenes para marcas de comercio electrónico, incluyendo almacenamiento, picking y packing.
- Entregas de última milla, el tramo desde el almacén hasta el cliente final.
- Logística inversa, con gestión de devoluciones y reacondicionamiento.

El público objetivo son marcas medianas de e-commerce de moda, electrónica y cosmética que venden en línea y buscan externalizar su operación logística. El formulario es para empresas interesadas, no para consumidores que quieran rastrear paquetes o gestionar una devolución individual.

**Objetivo principal:** presentar TrackFlow y permitir a empresas potenciales solicitar información comercial mediante un formulario estructurado.

**Objetivos secundarios:** mostrar sus tres servicios, explicar su operación en Estados Unidos y España y recopilar datos que ayuden al equipo comercial a cualificar las consultas.

## 3.2. Alcance del proyecto

### Incluido

- Landing pública de TrackFlow.
- Página de solicitud de información comercial.
- Validación del formulario con JavaScript.
- Envío simulado y mensaje de confirmación, sin transmisión real.
- Diseño responsive, accesibilidad básica y navegación por teclado.
- SEO on-page básico y datos estructurados Schema.org de tipo `Organization`.
- Ejecución mediante un servidor local compatible con Codespaces.

### Fuera de alcance

- Backend, API o envío real del formulario.
- Base de datos o persistencia de solicitudes.
- Autenticación y panel administrativo.
- Funciones de rastreo de paquetes o gestión de devoluciones para consumidores.
- Segundo idioma en esta versión base; el briefing lo considera opcional.
- Frameworks, dependencias o infraestructura no requeridos por el hito.

## 3.3. Estructura y navegación del sitio

### Página principal

1. **Header:** nombre o logo textual TrackFlow y navegación a Inicio, Servicios, Cobertura y Contacto.
2. **Hero:** titular y subtítulo del briefing y CTA «Solicitar información».
3. **Servicios:** Gestión de Almacenes, Entregas de Última Milla y Logística Inversa.
4. **Cobertura geográfica:** Estados Unidos y España, con las ubicaciones, cobertura y carriers indicados.
5. **Por qué TrackFlow:** cuatro beneficios del briefing.
6. **Contacto:** correo comercial y teléfonos de Los Ángeles y Zaragoza.
7. **Footer:** texto de derechos y enlace de LinkedIn del briefing.

### Página de solicitud

- Introducción breve que identifique el formulario como solicitud de información comercial B2B. El briefing no define un texto introductorio literal.
- Los campos y mensajes de validación descritos en la sección 3.5.
- Advertencia para el volumen de 0-100 envíos mensuales.
- Confirmación de envío simulado con el mensaje literal del briefing.

### Rutas previstas

Se recomienda que el directorio de publicación sea `uis/website/`, con `index.html` para la página principal y `application.html` para la solicitud. Desde la landing, el CTA enlazará a `application.html`; la navegación de la landing usará anclas a sus secciones. Las rutas son relativas para facilitar ejecución local y despliegues bajo un subpath. No se especifica un dominio de publicación definitivo en este documento.

## 3.4. Diseño y experiencia de usuario

### Principios

- Aplicar el estilo **Corporate / Modern** de `design_system_2.md`: limpio, profesional y orientado a solicitudes B2B, con bandas de contenido ordenadas y fotografía operativa de bancos de imágenes gratuitos.
- Diseñar mobile-first y conservar la secuencia de secciones del briefing. La jerarquía debe priorizar navegación, titular/CTA, servicios, cobertura, beneficios y contacto.
- Usar superficies y espaciado para separar el contenido; no añadir reseñas, FAQ, mapa interactivo, rastreo, cotizador ni métricas promocionales.
- La identidad visual no autoriza a cambiar los textos del briefing: mantener su redacción y capitalización literal; no transformar el titular a mayúsculas.

### Colores y estados

La tabla define una aplicación propuesta de los tokens existentes. El Design System no incluye tokens semánticos específicos de advertencia ni éxito; se asignan colores existentes y se requieren señales textuales/iconográficas además del color.

| Uso                  | Token/color                                                                                | Aplicación                                                                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CTA principal        | `primary` `#9F3C00` con `on-primary` `#FFFFFF`                                             | Botón «Solicitar información» y envío del formulario. El naranja brillante `brand-orange` `#EA641B` queda para acentos decorativos, no como fondo de texto blanco. |
| Acción secundaria    | `secondary` `#076969` con `on-secondary` `#FFFFFF`                                         | Restablecer, enlaces de acción secundaria y foco, manteniendo su etiqueta explícita.                                                                               |
| Fondo principal      | `background` `#FFFFFF`                                                                     | Fondo base de las páginas.                                                                                                                                         |
| Bandas alternas      | `surface-container-low` `#EDF5F9`                                                          | Separación entre secciones sin divisores pesados.                                                                                                                  |
| Tarjetas/superficies | `surface-container-lowest` `#FFFFFF`                                                       | Elementos repetidos y, en la página de solicitud, una única superficie que enmarque el formulario si se necesita.                                                  |
| Texto principal      | `on-background` / `on-surface` `#151D20`                                                   | Titulares, texto de cuerpo y contenido de controles.                                                                                                               |
| Texto secundario     | `on-surface-variant` `#594238`                                                             | Etiquetas o texto auxiliar cuando el contraste sea suficiente.                                                                                                     |
| Bordes               | `outline-variant` `#E0C0B3`                                                                | Bordes de controles y separadores discretos.                                                                                                                       |
| Foco                 | `secondary` `#076969`                                                                      | Anillo visible alrededor del control; no depender solo de un cambio de color de fondo. Verificar contraste sobre la superficie correspondiente.                    |
| Error                | `error` `#BA1A1A`, `error-container` `#FFDAD6`, `on-error-container` `#93000A`             | Borde/indicador y mensaje de error con icono o texto; conservar el mensaje literal del briefing.                                                                   |
| Advertencia          | `primary` `#9F3C00` sobre `surface-container-low` `#EDF5F9`                                | Mostrar etiqueta «Advertencia» y texto/icono junto al color. El naranja no será el único indicador ni se bloqueará el envío válido.                                |
| Éxito                | `secondary` `#076969`, `secondary-container` `#9FEDEC`, `on-secondary-container` `#116E6E` | Mensaje de éxito con encabezado textual, sin depender solo del color.                                                                                              |

El Design System declara que los pares interactivos alcanzan WCAG AA 4.5:1. Verificar en implementación los pares realmente usados, incluidos foco y estados; no asumir que la declaración sustituye la comprobación. La paleta oscura está documentada, pero no se requiere modo oscuro en este hito.

### Tipografía

Usar Afacad Flux para titulares, Instrument Sans para cuerpo, navegación, etiquetas y controles, y Spline Sans Mono solo si se presenta un dato operativo/tabular que se beneficie de cifras monoespaciadas. No se usará monoespaciada para inventar códigos de tracking, ausentes del alcance.

| Token                | Fuente           | Tamaño | Peso | Interlineado | Letter-spacing aplicado |
| -------------------- | ---------------- | -----: | ---: | -----------: | ----------------------: |
| `display-lg`         | Afacad Flux      |  48 px |  700 |        54 px |                       0 |
| `display-lg-mobile`  | Afacad Flux      |  32 px |  700 |        38 px |                       0 |
| `headline-lg`        | Afacad Flux      |  36 px |  700 |        44 px |                       0 |
| `headline-lg-mobile` | Afacad Flux      |  28 px |  700 |        34 px |                       0 |
| `headline-md`        | Afacad Flux      |  28 px |  600 |        34 px |                       0 |
| `title-lg`           | Afacad Flux      |  22 px |  600 |        28 px |                       0 |
| `title-md`           | Instrument Sans  |  18 px |  600 |        24 px |                       0 |
| `body-lg`            | Instrument Sans  |  16 px |  400 |        24 px |                       0 |
| `body-md`            | Instrument Sans  |  14 px |  400 |        21 px |                       0 |
| `body-sm`            | Instrument Sans  |  12 px |  400 |        18 px |                       0 |
| `label-lg`           | Instrument Sans  |  14 px |  600 |        20 px |                       0 |
| `label-md`           | Instrument Sans  |  12 px |  600 |        16 px |                       0 |
| `label-sm`           | Instrument Sans  |  11 px |  600 |        14 px |                       0 |
| `mono-md`            | Spline Sans Mono |  13 px |  500 |        18 px |                       0 |

Los tamaños/pesos/interlineados siguen los tokens del Design System. Sus valores de letter-spacing (negativos o positivos) contradicen la convención frontend del proyecto, que exige `0`; por ello se aplica `0` a todos los estilos. Los tamaños no se escalarán fluidamente con el viewport: usar los tokens desktop/mobile en el breakpoint establecido. Las fuentes deben tener fallback; su alojamiento/licencia no está especificado y no se añadirá un proveedor externo sin aprobación.

### Layout, breakpoints y espaciado

| Vista      | Ancho         | Grid y márgenes propuestos                                                                                                                                              |
| ---------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Escritorio | `>= 1024 px`  | Grid de 12 columnas, contenedor centrado máximo de `1200 px`, gutters de `24 px` y margen de página de `24 px`.                                                         |
| Tablet     | `768–1023 px` | Grid fluido, margen de página de `16 px`; no se prescribe cantidad fija de columnas en el Design System. Ajustar la composición a una o dos columnas según legibilidad. |
| Móvil      | `< 768 px`    | Flujo de una columna, margen de página de `16 px`; controles y contenido ocupan el ancho disponible.                                                                    |

La unidad base de espacio es `8 px`, con incremento mínimo de `4 px`: gutter tokens `4/8/16/24/32 px`, padding interno de tarjetas/formularios `16–24 px` y bandas de sección `64 px` por defecto. Se puede usar `80 px` en bandas amplias de escritorio. En móvil se propone `48 px` vertical por sección para evitar exceso de scroll; es una adaptación de implementación, no un token expresamente definido.

Hay una diferencia en el Design System: el texto recomienda márgenes laterales de `16 px` en tablet/móvil, mientras que `spacing.page-margin` fija `24 px`. Se adopta `24 px` en escritorio y `16 px` por debajo de `1024 px`, según la descripción responsive. También se aclara la variación de sección `64–80 px` frente al token `section: 64 px`: `64 px` es el valor estándar y `80 px` una opción para bandas amplias de escritorio.

### Formas y elevación

- Usar radios de `6–8 px` en botones, controles y tarjetas; se priorizan `6 px` para superficies compactas y `8 px` cuando una tarjeta repetida lo requiera. El token global `lg: 12 px` no se aplica a estos componentes del sitio.
- Alternar fondo blanco y `surface-container-low` para separar secciones. Las tarjetas repetidas pueden usar sombra ambiental suave (`0 12px 32px rgba(21, 29, 32, 0.08)`) y borde `outline-variant` discreto.
- Evitar tarjetas dentro de tarjetas y no convertir secciones completas en tarjetas flotantes. La superficie del formulario puede enmarcarse como una única herramienta; sus grupos de campos permanecen sin tarjetas internas.
- No se requieren badges tipo píldora ni divisores hero en V; no forman parte del contenido funcional.

### Movimiento

- Transición de estados interactivos: `120 ms`, `ease-out`.
- Entrada de superficies: `240 ms`, `cubic-bezier(0.2, 0, 0, 1)`; salida: `160 ms`, `cubic-bezier(0.3, 0, 1, 1)`.
- Respetar obligatoriamente `prefers-reduced-motion`: reducir o eliminar movimiento no esencial. No usar animación continua ni movimiento puramente decorativo.

### Composición visual prevista

Estas composiciones completan los tokens del Design System sin añadir secciones o claims fuera del briefing.

#### Landing page

| Sección    | Estructura, jerarquía y color                                                                                                                                                                                                                                        | Imagen                                                                                                                                                                                                                   | Comportamiento responsive                                                                                                        |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Header     | Banda blanca; TrackFlow a la izquierda y navegación Inicio/Servicios/Cobertura/Contacto alineada en el mismo contenedor. Instrument Sans para navegación. Enlaces teal con foco visible.                                                                             | No necesaria.                                                                                                                                                                                                            | Navegación horizontal en escritorio; en móvil, navegación visible y utilizable por teclado, sin añadir destinos nuevos.          |
| Hero       | Banda de apertura con H1 `display-lg`, subtítulo `body-lg` y CTA «Solicitar información» en `primary`/`on-primary`. Mantener el copy exacto y su capitalización. Texto sobre fotografía con scrim sólido suficientemente oscuro; no encerrar el hero en una tarjeta. | Fotografía temática de logística/almacén obtenida de un banco gratuito. No presentarla como una instalación real de TrackFlow. Selección pendiente.                                                                      | Texto e imagen apilados o enmarcados como una composición única en móvil; escritorio puede usar imagen amplia con texto legible. |
| Servicios  | Banda `surface-container-low`; heading `headline-lg`; tres elementos repetidos de igual jerarquía en escritorio, cada uno con `title-lg`, descripción y puntos del briefing. Fondo de tarjetas blanco, radius 6–8 px y sombra suave opcional.                        | Si ayudan a entender el servicio, fotografías temáticas de almacenaje/picking, entrega de última milla y revisión/reacondicionamiento de devoluciones, desde bancos gratuitos. No deben sugerir capacidades adicionales. | Tres columnas en escritorio, distribución fluida en tablet y una columna en móvil.                                               |
| Cobertura  | Banda blanca; heading de sección y dos bloques equivalentes para Estados Unidos y España. Titulares `title-lg`, ubicación/alcance/carriers en `body-md`. No añadir mapas interactivos.                                                                               | No usar fotografías genéricas como si mostraran los almacenes reales de Los Ángeles o Zaragoza. Preferir los bloques de texto del briefing; cualquier imagen debe ser ilustrativa y no implicar una sede concreta.       | Dos columnas en escritorio/tablet si el contenido cabe; bloques apilados en móvil.                                               |
| Beneficios | Banda `surface-container-low`; cuatro elementos repetidos, títulos `title-md` y explicación breve. Mantener el texto exacto del briefing; no añadir números o certificaciones.                                                                                       | No se requiere fotografía para esta sección; no usar testimonios.                                                                                                                                                        | Cuatro columnas en escritorio si son legibles; grid fluido en tablet y una columna o dos en móvil según ancho.                   |
| Contacto   | Banda blanca o `surface-container-low`; encabezado `headline-md`; correo y dos teléfonos en bloques de texto claros, con `body-lg`/`body-md`.                                                                                                                        | No necesaria.                                                                                                                                                                                                            | Bloques en dos o tres columnas en escritorio y apilados en móvil.                                                                |
| Footer     | Banda `on-surface` oscura con texto claro, derechos y enlace LinkedIn del briefing.                                                                                                                                                                                  | No necesaria.                                                                                                                                                                                                            | Contenido apilado en móvil; mantener enlaces y contraste accesibles.                                                             |

Para el hero, el Design System recomienda gradiente inferior sobre fotografía; la guía frontend del proyecto prohíbe gradientes en hero. Se propone un scrim sólido con contraste verificado. Seleccionar fotografías de bancos de imágenes gratuitos; antes de incorporarlas, comprobar los términos vigentes de uso, atribución y redistribución del recurso concreto. Optimizar cada imagen y escribir un `alt` apropiado. Los recursos son ilustrativos y no deben hacerse pasar por fotografías de TrackFlow o de sus sedes.

#### Página de solicitud

- Mantener el mismo header, contenedor y tipografía que la landing. Encabezado `headline-lg` e introducción breve `body-lg`; no añadir claims ni una sección comercial nueva.
- Presentar el formulario como una única superficie blanca, centrada y de ancho legible, sobre fondo claro. En escritorio, usar dos columnas para campos cortos cuando la lectura lo permita; comentarios, grupos de servicios, proveedor 3PL y privacidad ocupan el ancho necesario. En móvil, una columna.
- Agrupar servicios y opciones 3PL con `fieldset`/`legend`. Etiquetas en Instrument Sans `label-lg`; controles con texto `body-md`, radio/bordes de 6–8 px y spacing de 16–24 px.
- CTA de envío en `primary`/`on-primary`; limpiar/restablecer como acción secundaria teal, con texto visible y sin competir con el CTA.
- Errores junto al campo y asociados semánticamente; aviso de 0-100 en bloque inline con etiqueta/icono además de color; confirmación de éxito en bloque teal. No usar fotografía en el formulario si distrae de la tarea.

### Estados visuales del formulario y controles

| Estado         | Tratamiento previsto                                                                                                                                                                                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Normal         | Fondo `surface-container-lowest`, texto `on-surface`, borde `outline-variant`; label siempre visible.                                                                                                                                                                |
| Foco           | Anillo visible de 2 px con `secondary`; mantener contraste y no ocultar el foco por sombras o cambios de fondo.                                                                                                                                                      |
| Válido         | No es obligatorio mostrar un estado válido persistente. Si se muestra, usar texto/indicador accesible y `secondary`, sin sustituir el valor del campo.                                                                                                               |
| Error          | Borde/indicador `error`, superficie `error-container`, texto `on-error-container`, icono o prefijo textual; mensaje exacto del briefing, ligado al control y anunciado.                                                                                              |
| Advertencia    | Superficie `surface-container-low`, borde/acento `primary`, etiqueta «Advertencia» y el texto literal. El color no es el único indicador; nunca bloquear el envío válido.                                                                                            |
| Éxito          | Superficie `secondary-container`, texto `on-secondary-container` y encabezado textual; mostrar el mensaje literal tras envío simulado.                                                                                                                               |
| Checkbox/radio | Usar controles nativos, etiqueta asociada y estado marcado perceptible. Aplicar `primary` al indicador seleccionado; el grupo de radios mantiene selección única. Foco visible y área de activación cómoda.                                                          |
| Botón          | Estados normal, hover y active con los tokens primary/secondary existentes; foco con anillo visible. Hover/active también deben reflejarse mediante respuesta no cromática (p. ej., subrayado, borde o cambio de elevación leve). Respetar `prefers-reduced-motion`. |

Los textos de error, advertencia y éxito son los del briefing, sin reformulación. No se define un token warning dedicado; la combinación propuesta de superficie neutral, acento existente, etiqueta e icono evita introducir un color nuevo y evita depender solo del naranja.

## 3.5. Especificaciones funcionales del formulario

Los campos, valores, obligatoriedad y mensajes siguientes proceden de `BRIEFING.md`. Los textos entre comillas son literales.

| Campo                                 | Tipo HTML        | Requisito y valores                                                            | Regla                                                                                          | Mensaje de error literal                                                                                                 |
| ------------------------------------- | ---------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Nombre de la empresa                  | `text`           | Obligatorio                                                                    | Mínimo 2 caracteres                                                                            | «El nombre de la empresa debe tener al menos 2 caracteres»                                                               |
| Persona de contacto                   | `text`           | Obligatorio                                                                    | Al menos 2 palabras (nombre y apellido)                                                        | «Ingresa nombre y apellido del contacto»                                                                                 |
| Email corporativo                     | `email`          | Obligatorio                                                                    | Formato válido de email, con `@` y dominio. No se especifica una lista de dominios permitidos. | «Ingresa un email corporativo válido (ejemplo: <nombre@empresa.com>)»                                                    |
| Teléfono                              | `tel`            | Obligatorio                                                                    | Formato con `+` seguido del código de país y número                                            | «El teléfono debe incluir código de país (ejemplo: +1 213 555 0147)»                                                     |
| Sitio web de la empresa               | `url`            | Opcional                                                                       | Si se informa, URL válida que comience con `http://` o `https://`                              | «Si incluyes sitio web, debe ser una URL válida»                                                                         |
| País de operación principal           | `select`         | Obligatorio. Estados Unidos / España / Ambos / Otro                            | Debe seleccionarse un valor                                                                    | «Selecciona el país de operación principal»                                                                              |
| Tipo de producto                      | `select`         | Obligatorio. Moda / Electrónica / Cosmética / Alimentación / Otro              | Debe seleccionarse un valor                                                                    | «Selecciona el tipo de producto que manejas»                                                                             |
| Volumen mensual estimado de envíos    | `select`         | Obligatorio. 0-100 / 101-500 / 501-2000 / 2000+ / No estoy seguro              | Debe seleccionarse un valor. Las opciones se conservan literalmente.                           | «Selecciona el volumen mensual estimado»                                                                                 |
| Servicios de interés                  | Grupo `checkbox` | Obligatorio, selección múltiple: Almacenaje / Última milla / Logística inversa | Al menos uno seleccionado                                                                      | «Selecciona al menos un servicio de interés»                                                                             |
| ¿Actualmente trabajas con otro 3PL?   | Grupo `radio`    | Obligatorio. Sí / No / Estoy evaluando opciones                                | Una opción seleccionada                                                                        | «Indica si actualmente trabajas con otro proveedor logístico»                                                            |
| Comentarios o necesidades específicas | `textarea`       | Opcional                                                                       | Máximo 500 caracteres; contador visible                                                        | «Los comentarios no pueden exceder 500 caracteres (quedan X)»; `X` representa el valor dinámico definido en el briefing. |
| Acepto política de privacidad         | `checkbox`       | Obligatorio                                                                    | Debe marcarse para enviar                                                                      | «Debes aceptar la política de privacidad para continuar»                                                                 |

### Comportamiento

- Validar al escribir (`input`) o al perder foco (`blur`) y volver a validar todos los campos antes del envío.
- Si hay errores, impedir la simulación de envío, mostrar el mensaje exacto junto al campo y asociarlo programáticamente con el control.
- Incluir un botón para limpiar/restablecer valores, errores, advertencias, contador y confirmación.
- Cuando los datos sean válidos, no enviar información a un servidor ni guardarla; mostrar el siguiente mensaje:

> ¡Gracias por tu interés en TrackFlow!
>
> Hemos recibido tu solicitud. Nuestro equipo comercial revisará tu información y te contactará en las próximas 24-48 horas para agendar una llamada y conocer tus necesidades logísticas en detalle.
>
> Si tienes alguna consulta urgente, escríbenos directamente a <comercial@trackflow.com>

### Advertencia de volumen bajo

El briefing define la opción `0-100 envíos/mes` y solicita incluir esta advertencia cuando se cumpla su condición:

> Para volúmenes menores a 100 envíos mensuales, nuestros servicios podrían no ser la solución más eficiente. ¿Seguro que quieres continuar?

El briefing no define si la advertencia debe bloquear el envío ni qué significa exactamente que el tipo de producto sea «relevante». Según la decisión acordada para este hito, se mostrará al seleccionar `0-100` y será no bloqueante. No se añadirá otra regla de producto.

## 3.6. Especificaciones técnicas

- HTML5 semántico para estructura y contenido.
- Tailwind CSS cargado mediante CDN, según el enunciado. El prototipo raíz existente carga `@tailwindcss/browser@4`; no hay configuración global de frontend confirmada.
- JavaScript en `validation.js` para validaciones, contador, advertencia, reset y simulación de envío.
- Mantener estructura (`.html`), presentación (clases Tailwind) y comportamiento (`.js`) separados en archivos distintos.
- CSS personalizado solo si Tailwind no permite cubrir un requisito concreto; justificarlo al implementarlo.
- Compatible con navegadores modernos con soporte para HTML5, CSS moderno y JavaScript del navegador. La matriz exacta de navegadores y versiones no está definida.
- Ejecutar desde la raíz con un comando `npx` compatible con Codespaces. El ejercicio ofrece `npx http-server . -p 3000 -a 0.0.0.0`; como la web vive en `uis/website`, se recomienda servir ese directorio directamente si el comando lo permite, para evitar exponer el resto del repositorio. No hay un script o servidor configurado en la raíz.
- No introducir frameworks, librerías ni dependencias adicionales sin una necesidad demostrada y autorización.

## 3.7. Accesibilidad

- Cada control debe tener un `label` asociado mediante `for`/`id`.
- Usar `fieldset` y `legend` para grupos de controles relacionados cuando corresponda.
- Todos los enlaces, botones y campos deben poder utilizarse con teclado; el orden del foco debe seguir el orden del contenido y el foco debe ser visible.
- Mantener contraste suficiente entre texto, fondo y estados de control con la paleta de `design_system_2.md`; verificar los pares usados, incluido el foco.
- Cada imagen debe tener un `alt` descriptivo; usar `alt` vacío solo para imágenes decorativas.
- Añadir ARIA únicamente cuando los elementos HTML nativos no comuniquen adecuadamente la relación o estado.
- Asociar los errores a los controles (por ejemplo, con `aria-describedby`) y anunciar cambios de error y éxito a tecnologías de asistencia mediante una región viva apropiada.
- No usar solo color para comunicar error, advertencia o éxito.

## 3.8. SEO y datos estructurados

### Metadatos y semántica

- Incluir `title`, `meta name="description"`, codificación de caracteres y `meta name="viewport"`.
- El título y la descripción deben resumir los servicios y la atención a e-commerce sin agregar afirmaciones empresariales nuevas. Las fuentes no definen sus textos exactos.
- Mantener un solo encabezado principal y una jerarquía lógica de headings, además de landmarks HTML semánticos.

### Schema.org

El briefing requiere `Organization` y aporta los siguientes datos. Deben conservarse sin inventar campos empresariales:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "TrackFlow",
  "description": "Gestión de almacenes y entregas de última milla para e-commerce",
  "url": "https://trackflow.com",
  "foundingDate": "2009",
  "address": [
    {
      "@type": "PostalAddress",
      "addressCountry": "US",
      "addressLocality": "Los Ángeles",
      "addressRegion": "California"
    },
    {
      "@type": "PostalAddress",
      "addressCountry": "ES",
      "addressLocality": "Zaragoza",
      "addressRegion": "Aragón"
    }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-213-555-0147",
    "contactType": "sales",
    "availableLanguage": ["Spanish", "English"]
  },
  "sameAs": ["https://linkedin.com/company/trackflow"],
  "areaServed": [
    {
      "@type": "Country",
      "name": "Estados Unidos"
    },
    {
      "@type": "Country",
      "name": "Spain"
    }
  ]
}
```

## 3.9. Rendimiento

- Medir con PageSpeed Insights sobre la URL pública; si no está accesible, usar Lighthouse en la vista previa local.
- Objetivo mínimo: 80 puntos; recomendado: superar 90. No se especifica una categoría individual de Lighthouse como umbral independiente.
- Mantener una implementación ligera: evitar dependencias innecesarias, reducir el peso de imágenes y no cargar recursos que no use la página.
- Guardar una captura del resultado para incluirla en la descripción del PR.

## 3.10. Criterios de aceptación

- [ ] La landing presenta toda la información y las secciones exigidas por el briefing, en el orden establecido.
- [ ] La navegación lleva a las secciones correctas y el CTA abre el formulario.
- [ ] La página funciona en móvil, tablet y escritorio sin desbordamientos ni solapamientos.
- [ ] La composición, paleta y tipografía siguen los tokens visuales de `design_system_2.md`, aplicando las excepciones documentadas en esta especificación.
- [ ] Los textos obligatorios del briefing conservan su redacción y capitalización, aunque el Design System recomiende uppercase o Title Case.
- [ ] Los contenidos empresariales, mercados, cobertura, carriers, teléfonos y enlaces coinciden con la fuente.
- [ ] El footer usa `© 2025 TrackFlow. Todos los derechos reservados.` e incluye LinkedIn.
- [ ] El formulario contiene los 12 campos con tipos, valores, obligatoriedad y límites requeridos.
- [ ] Cada validación individual y cada mensaje de error coincide literalmente con el briefing.
- [ ] Una selección vacía de servicios impide enviar; una o más selecciones permiten continuar.
- [ ] La política de privacidad es obligatoria y su error aparece si no está aceptada.
- [ ] La opción `0-100` muestra el texto exacto de advertencia acordado, sin bloquear el envío válido.
- [ ] El botón de limpiar restablece valores y todos los estados del formulario.
- [ ] El envío válido muestra el mensaje de éxito exacto y no realiza una petición ni persiste información.
- [ ] La navegación por teclado, labels, foco, contraste y anuncios de errores/éxito se han comprobado.
- [ ] Todas las imágenes tienen texto alternativo apropiado.
- [ ] Los metadatos SEO y el JSON-LD `Organization` están presentes y son válidos.
- [ ] La consola del navegador no presenta errores y los enlaces internos y externos previstos funcionan.
- [ ] PageSpeed Insights o Lighthouse alcanza al menos 80 puntos y se conserva una captura.
- [ ] El sitio puede servirse desde Codespaces sin exponer accidentalmente el resto del repositorio.

## 3.11. Estructura prevista de archivos

Estructura recomendada, alineada con `uis/README.md`. Es una propuesta documental; no se crean aquí los archivos de aplicación. El Design System referencia `@components/button.html`, `@components/card.html`, `@components/input-field.html` y `@components/typography.html`, pero esos archivos no existen en el repositorio y no se asumen disponibles. Los elementos visuales necesarios (navegación, botones, elementos de servicio/cobertura/beneficios, campos, grupos checkbox/radio, mensajes de error/aviso/éxito) se implementarán dentro de los tres archivos de la app con HTML semántico y clases Tailwind; no se crearán componentes sticker-sheet en este alcance.

```text
uis/
└── website/
    ├── README.md          # Documentación de la app; recomendada por uis/README.md
    ├── index.html         # Landing pública
    ├── application.html   # Formulario de solicitud
    ├── validation.js      # Validación y envío simulado
    └── assets/            # Solo si se incorporan imágenes locales
```

El directorio `uis/website/` aún no existe y tampoco existe `uis/website/README.md`. No se encontraron imágenes locales en el repositorio; las fotografías futuras se seleccionarán de bancos gratuitos, con verificación de los términos de uso y atribución aplicables, y se optimizarán antes de incluirlas. No se usarán imágenes genéricas para representar instalaciones reales de TrackFlow. No se especifica una estructura de tests ni hacen falta archivos adicionales para cumplir el alcance documentado.

## 3.12. Decisiones pendientes y riesgos

### Conflicto de ubicación

- La instrucción académica compartida para este hito propone colocar `index.html`, `application.html` y `validation.js` en la raíz.
- `BRIEFING.md` exige esos nombres, pero no fija un directorio.
- `README.md`, `uis/README.md` y `AGENTS.md` establecen que las interfaces van en `uis/` y que el sitio público corresponde a `uis/website`.
- **Recomendación:** usar `uis/website/` para la aplicación y no crear una copia paralela en la raíz. La arquitectura aprobada del monorepo prevalece para la organización; confirmar con la plataforma académica que acepta esa ubicación antes de entregar.

### Información no definida

- `design_system_2.md` define identidad, paleta, tipografía y breakpoints base. Faltan archivos de componentes e imágenes locales; las imágenes futuras deben proceder de bancos gratuitos con términos verificados. La fuente/licencia de las tipografías tampoco está indicada.
- No están definidos textos exactos para `title`, meta description ni la introducción del formulario.
- No se proporciona el texto o URL de la política de privacidad; no inventarlos. Confirmar qué enlace o texto debe acompañar el checkbox.
- No se especifican navegadores/versiones objetivo, ni un servidor local configurado.
- No se proporciona un `uis/website/README.md` ni un `specs/README.md`.

### Ambigüedades y riesgos

- La regla del aviso menciona que el tipo de producto debe ser «relevante», pero no define relevancia. La interpretación acordada es mostrar el aviso para todo formulario con volumen `0-100`, como advertencia no bloqueante.
- Las opciones de volumen `501-2000` y `2000+` comparten el límite 2000; conservarlas literalmente y no inventar una resolución de borde.
- El Design System especifica letter-spacing negativo/positivo, mientras que la convención frontend del proyecto exige `0`; esta especificación aplica `0`. También recomienda un gradiente fotográfico para el hero, que se sustituye por scrim sólido por la restricción frontend contra gradientes en hero.
- Servir el repositorio completo en un puerto público puede exponer archivos ajenos al sitio; preferir servir `uis/website` como raíz del servidor.
- Los bancos gratuitos pueden tener términos de licencia y atribución distintos por recurso; verificar las condiciones vigentes y conservar la referencia requerida para cada imagen. Las fotografías ilustrativas no deben inducir a creer que muestran sedes o personal de TrackFlow.
- La afirmación «el único operador con infraestructura propia» está en el briefing; debe presentarse solo porque la fuente oficial la incluye, no ampliarse.
- El segundo idioma es opcional; el alcance definido aquí es español como idioma base, coherente con el contenido del briefing.

### Decisiones que requieren aprobación antes de implementar

- Confirmar que la plataforma académica acepta la aplicación en `uis/website` pese a que su instrucción de archivos propone la raíz.
- Proporcionar o aprobar el texto y enlace de política de privacidad.
- Confirmar título, meta description e introducción del formulario si se requieren textos definitivos, ya que las fuentes no los fijan.
- Confirmar el comando y el alcance de publicación pública del servidor Codespaces si el servidor desde `uis/website` no satisface la plataforma.
