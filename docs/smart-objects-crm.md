# CRM de RiBuzz Smart Objects

Abre el archivo privado **RiBuzz Smart Objects | CRM comercial** en Google Sheets desde el enlace de entrega. Tiene cuatro pestañas y usa la zona horaria de Bogotá. Puedes hacer una copia si necesitas un ambiente de pruebas.

- **Prospectos.** Registra los resultados de investigación, los canales comerciales, la evidencia y la siguiente acción. Califica los seis criterios entre 0 y 10. El puntaje y la prioridad se calculan automáticamente en las primeras mil filas de datos. Copia las fórmulas de V y W si amplías ese rango.
- **Visitas.** Usa el ID de Prospectos para registrar cada encuentro. Marca si hablaste con el decisor, hiciste una demostración o enviaste la landing.
- **Leads web.** Recibe solicitudes de ambas landings. Los orígenes son `cartagena` y `smart-objects`. El estado inicial es `Nuevo`. Cada fila conserva el ID, el momento del registro en UTC, el consentimiento y el contacto autorizado. Conserva los encabezados y el orden de la primera fila.
- **Dashboard.** Cuenta visitas y demostraciones desde Visitas, propuestas y ventas desde Prospectos e interés web desde Leads web. Para que un lead web aparezca en propuestas y ventas, vincúlalo con un prospecto y actualiza el estado de ese prospecto. Usa fechas de seguimiento válidas en Prospectos y Leads web para contabilizar los vencimientos. Actualiza el estado del prospecto al registrar una visita para reflejar el avance en el embudo.

Para la jornada de Cartagena, filtra **Orden de visita** en Prospectos y sigue los números por sector. Guarda observaciones y próximas acciones en Visitas. Si hablas con un intermediario, basta el canal comercial público o autorizado y puedes registrar que no hay información del decisor. Conserva el acceso al CRM dentro del equipo comercial.

## Activar el guardado automático en Supabase

Aplica la migración `smart_objects_leads` al proyecto que usa RiBuzz en producción. La aplicación reutiliza `NEXT_PUBLIC_SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` desde el servidor. No hace falta una variable adicional. La tabla acepta inserciones desde la API de servidor, bloquea el acceso directo de visitantes y usa el ID del lead para evitar duplicados al reintentar.

Tras aplicar la migración y desplegar, verifica un envío desde cada landing en la tabla `public.smart_objects_leads`. Supabase es el destino principal cuando la tabla está activa. El CRM de Google Sheets sigue disponible para registrar visitas manualmente. Los nuevos leads guardados en Supabase no se copian automáticamente a la hoja.

## Conexión alternativa directa a Google Sheets

1. En Google Cloud, habilita **Google Sheets API** y usa una cuenta de servicio que pueda acceder al CRM. Comparte únicamente el archivo del CRM con el correo de la cuenta de servicio como **Editor**.
2. Configura estas variables privadas en el servidor de Next.js. En local puedes usar `.env.local` y reiniciar la aplicación.
   - `SMART_OBJECTS_SHEET_ID` con el valor entre `/d/` y `/edit` en el enlace del CRM.
   - `SMART_OBJECTS_GOOGLE_CLIENT_EMAIL` con el correo de la cuenta de servicio.
   - `SMART_OBJECTS_GOOGLE_PRIVATE_KEY` con la clave privada PEM de la cuenta de servicio. El servidor admite saltos de línea reales o escapados como `\n`.
3. Despliega y envía un registro de prueba desde cada landing. Confirma que ambos aparezcan en **Leads web** con el origen correcto.

Esta conexión escribe directamente en la pestaña **Leads web** del CRM. Conserva el orden de los encabezados. Los campos del formulario se guardan como texto literal. La API de Sheets guarda la fila y su identificador de reintento en una sola operación. Las credenciales se configuran en el gestor de secretos del despliegue.

## Conexión alternativa mediante Apps Script

1. Desde el CRM abre **Extensiones → Apps Script**. Si trabajas con una copia del CRM, abre el proyecto desde esa copia.
2. Reemplaza el contenido de `Código.gs` por el archivo [smart-objects-leads.gs](./smart-objects-leads.gs) y guarda.
3. Genera un secreto aleatorio, por ejemplo mediante `openssl rand -hex 32`, y consérvalo en el gestor de secretos del equipo.
4. En **Configuración del proyecto → Propiedades de la secuencia de comandos**, añade `SMART_OBJECTS_SHEET_ID` con el ID de la hoja destino, que aparece entre `/d/` y `/edit` en la URL del CRM. Añade `SMART_OBJECTS_SCRIPT_SECRET` con el secreto generado.
5. Ve a **Implementar → Nueva implementación → Aplicación web**. Selecciona **Ejecutar como Yo** y permite el acceso a **Cualquier usuario**. Autoriza el acceso a la hoja con la cuenta que administra el CRM. El endpoint valida el secreto para cada solicitud y el archivo de Sheets mantiene sus permisos privados.
6. Copia la URL de la aplicación web que termina en `/exec`. En el entorno del servidor de Next.js, define `SMART_OBJECTS_SCRIPT_URL` con esa URL y `SMART_OBJECTS_SCRIPT_SECRET` con el mismo secreto de Apps Script. Para una prueba local, usa `.env.local` y reinicia Next.js. Para producción, configura las dos variables en el servicio de despliegue y vuelve a desplegar. Con el archivo Compose del repositorio, configura las variables en el `.env` que carga el servicio `web` y recrea el contenedor con `docker compose up -d --force-recreate web`.
7. Envía un registro claramente marcado como prueba desde cada landing. Revisa que ambas filas aparezcan en **Leads web**, verifica el origen de cada una y prueba los flujos de decisor e intermediario. Elimina solo las filas de prueba después de comprobarlas.

Cuando se configura la conexión alternativa, la ruta `POST /api/smart-objects/leads` recibe la solicitud del navegador y envía `{ secret, lead }` al endpoint. Apps Script valida el secreto y registra la fila bajo un bloqueo. El mismo ID permite reintentar sin duplicar la fila. La confirmación `{ ok: true, id }` se devuelve después de guardar o de confirmar una fila existente con ese ID. Apps Script protege los textos recibidos de fórmulas ejecutables.

Si el entorno carece de configuración, la landing conserva el formulario y ofrece contacto por WhatsApp. Un error de almacenamiento también deja los datos disponibles para reintentar desde la landing. Si necesitas actualizar el script publicado, edita la implementación existente y crea una nueva versión para conservar su URL.

## Estado de entrega

El CRM nativo está creado con encabezados, validación, las fórmulas de calificación y el dashboard. Para la conexión directa falta configurar las credenciales de la cuenta de servicio y confirmar dos escrituras de prueba. La conexión alternativa mediante Apps Script queda disponible para instalaciones que ya la tengan configurada.
