# Sitio público de TrackFlow

Landing corporativa y formulario de solicitud de información comercial.

## Archivos

- `index.html`: landing pública y datos estructurados `Organization`.
- `application.html`: formulario de información B2B.
- `validation.js`: validación en cliente y simulación de envío.
- `assets/`: reservado para recursos locales; las imágenes de esta versión se cargan desde URLs de bancos gratuitos.

## Ejecución local

Desde la raíz del repositorio:

```sh
npx http-server uis/website -p 3000 -a 0.0.0.0
```

En Codespaces, publicar el puerto 3000 solo tras revisar el alcance expuesto. Tailwind CSS y las fuentes tipográficas se cargan desde sus CDN; no hay dependencias instaladas en el proyecto.

## Recursos externos

La fotografía del hero se solicita a Unsplash mediante una URL de imagen con parámetros de tamaño y calidad. Antes de publicar, confirmar los términos vigentes de uso y atribución del recurso.

El formulario no envía datos ni los persiste. El texto y el enlace de la política de privacidad quedan pendientes de aprobación; mientras tanto, la casilla requerida se muestra sin un enlace inventado.
