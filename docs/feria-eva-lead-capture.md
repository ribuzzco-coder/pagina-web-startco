# Feria EVA lead capture

Google Sheet: https://docs.google.com/spreadsheets/d/1WrzrLveCgwxqfe-vB_XZ9y6T9kqBCgbFbdnEMi1QhJs/edit

The `/api/eva-leads` endpoint routes every brand landing under `/eva/*` to one dedicated Apps Script web app, configured through the server-only `FERIA_EVA_SHEETS_WEBHOOK_URL` environment variable. Do not point EVA forms to the general RiBuzz or Bionda & Mora webhook.

## Sheet structure

- `Registros`: one row per submitted lead, with brand, category, preference, proposed sample/prize, consent details, landing path, campaign source, and participation code.
- `Resumen por marca`: grouped counts by brand and category.

Keep the spreadsheet private. The Apps Script web app accepts POST submissions from the site and appends validated fields to `Registros`. When deploying the script, set it to execute as the owner and allow access to anyone with the endpoint URL. Store that URL only as the sensitive Vercel variable `FERIA_EVA_SHEETS_WEBHOOK_URL`.

The landing API includes the brand slug and display name, category, consent timestamp/version, preference, source path, and LaMachaMex sample proposal. Do not submit real personal information as a deployment check.
