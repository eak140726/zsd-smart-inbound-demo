# ZSD SMART WAREHOUSE 360 — DEMO
Mobile-first concept E. All content is fictional; no real Sheets or WMS data. This application stores DEMO records and drafts on the current browser only.

## Demonstration
14 menu entries, stock-count batches snapshot current stock, record count separately from inbound, search by SKU/barcode/shelf/brand/model, bulk soft deletion and restore, three themes, browser print 100×150, typed/Bluetooth barcode input and camera scanning on browsers with BarcodeDetector and camera permission. Native camera support varies. Hold a barcode steady for one count; remove it from view before re-scanning.

## Production work remaining
- Connect a private copy of original Google Sheets, WMS_RAW and STOCK_RAW. Preserve both legacy apps and data.
- Separate inbound receipts, stock-count batches/lines, barcode mapping, print history, audit, trash. Use unique batch+SKU+shelf identity and fixed baseline per batch. Import snapshots and validate counts before applying.
- Use Google account authentication and server-side allowlisted roles, scoped API, idempotency and revision checks; never expose private sheet data or credentials in public GitHub or an unauthenticated endpoint.
- Configure HTTPS API and production origin, integrate private photos and existing 100×150 PDF generator. Test multiple authorized accounts and devices, offline recovery, camera across Android/iOS, complete report layouts, and all mutation controls before connecting production.
- Demo is NOT production; there is no multi-device sync or Google login yet. Browser print is not the original server PDF.
- Test logic: node test-demo.cjs (mock DOM, not a real device).
