# Registros de Bionda y Mora

Hoja independiente creada en Google Drive:
https://docs.google.com/spreadsheets/d/1m_qaB5qF6h0iYXBjmFNyJGxGsLeKoRRkeeylEF_Xv7k/edit

Pestaña: `Registros`. La hoja de Nuna no se modifica ni se utiliza como destino de Bionda.

## Activar la conexión

1. Abre Extensiones > Apps Script desde la hoja nueva.
2. Usa el código de `docs/bionda-gift-leads.gs`.
3. Implementa como aplicación web, ejecutar como tu usuario y acceso para cualquier usuario.
4. Configura la URL `/exec` resultante en `BIONDA_SHEETS_WEBHOOK_URL`, tanto en `.env.local` como en Vercel.
5. Reinicia el servidor local y despliega el proyecto para cargar la variable nueva.
6. Envía un registro de prueba y confirma producto, premio y código en la hoja. Repite el mismo correo y verifica que no se duplica.

Sin esta variable, el formulario responde 503 y no permite jugar: nunca envía registros a la hoja de Nuna como alternativa.

La URL está configurada localmente. El 7 de diciembre de 2026 el receptor respondió correctamente a una solicitud inválida sin guardar datos. Aún falta publicar la versión de `docs/bionda-gift-leads.gs` que registra el consentimiento de WhatsApp. La API exige una respuesta JSON `{ ok: true }` y rechaza las páginas de error de Google.


## Raspa y gana de feria (diciembre 2026)

La landing asigna un premio a cada participante: pañoleta de regalo, manilla de regalo o 20% de descuento en la compra. Todos los premios se redimen únicamente con una compra. El 10% se conserva para quienes ya lo tenían asignado. Cada uno tiene una probabilidad de 1/3 y no hay resultados perdedores. La asignación se hace en el servidor de forma estable por celular normalizado (versión 3, consentimiento `feria-bym-2026-12-v3`). Se abre una nueva ronda para que quienes participaron en la versión anterior también puedan participar; los registros anteriores se conservan. Los códigos BYM-... sirven para validación manual por WhatsApp; no son cupones Shopify. Definir mínimo de compra, exclusiones, acumulación y existencias antes de anunciar condiciones adicionales de redención.

La autorización promocional por WhatsApp es opcional, independiente del consentimiento para participar y aparece desmarcada. El receptor de Apps Script debe actualizarse y volver a implementarse para guardar seis columnas nuevas después de `submittedAt`:

| Columna | Dato |
| --- | --- |
| K | Autorización WhatsApp (Sí/No) |
| L | Fecha y hora de autorización WhatsApp |
| M | Versión del texto de consentimiento |
| N | Fecha y hora del consentimiento para participar |
| O | Ruta de origen |
| P | Talla de calzado opcional |

Antes de lanzar la feria, actualiza `docs/bionda-gift-leads.gs` en Apps Script, publica una nueva versión de la aplicación web y verifica un registro con WhatsApp autorizado y otro sin autorización. **No se debe activar una campaña de WhatsApp con la hoja anterior porque allí no queda el permiso.**

Para el flash sale, filtra únicamente `Autorización WhatsApp = Sí`. El correo, el producto de interés y la relación con la marca permiten segmentar. La fecha de nacimiento es opcional para reducir fricción de registro. El script deduplica por celular y versión del consentimiento; celulares distintos pueden generar más de un premio para la misma persona, por lo que el equipo debe verificar el registro al redimir.

El botón de redención abre el WhatsApp de la marca (+57 315 382 7248) con premio, código y fecha límite prellenados. La persona debe enviar el mensaje. La vigencia comunicada es desde la participación hasta el 31 de enero de 2027.

Para distinguir ubicaciones de la feria, usa enlaces como `/biondaymora/regalo?qr=entrada` o `?qr=stand`. Solo se guarda el parámetro `qr` (hasta 50 caracteres alfanuméricos, guiones o guion bajo). La talla de calzado se pide opcionalmente para segmentar la liquidación por disponibilidad.


## Pestaña independiente de LaMachaMex

La experiencia de LaMachaMex usa el mismo archivo de Sheets, pero escribe únicamente en la pestaña `LaMachaMex`, separada de los registros de Bionda y Mora. La pestaña recibe fecha, nombre, correo, celular, sabor de interés, muestra propuesta, consentimiento a RiBuzz, fecha y versión del consentimiento y origen.

El receptor de Apps Script `docs/bionda-gift-leads.gs` acepta la marca `lamachamex` y enruta esos registros a esa pestaña. La muestra se guarda como propuesta y no representa premio confirmado ni redimible. Para que la conexión se active, la nueva versión del Apps Script debe publicarse conservando la URL existente en `BIONDA_SHEETS_WEBHOOK_URL`.


La versión 9 del Apps Script conserva la URL de implementación activa y separa los registros de LaMachaMex en la pestaña `LaMachaMex`. En producción, `BIONDA_SHEETS_WEBHOOK_URL` debe apuntar a esa misma implementación; la variable quedó actualizada en Vercel y el siguiente despliegue debe cargarla.
