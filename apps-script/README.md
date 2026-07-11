# Google Sheets RSVP Service

This Apps Script Web App accepts URL-encoded RSVP submissions and exposes approved, consented wishes as JSON.

## Sheet Setup

1. Create a Google Sheet owned by the wedding administrator.
2. Create an Apps Script project and add `Code.gs` plus `appsscript.json`.
3. In **Project Settings > Script Properties**, add `SPREADSHEET_ID` using the ID from the Sheet URL.
4. Run `installTriggers()` once and authorize it. This assigns `approvedAt` when the family changes `moderation` to `approved`.
5. Deploy as a Web App, executing as the deploying user, with access for anyone.
6. Set the resulting `/exec` URL as `NEXT_PUBLIC_RSVP_ENDPOINT` in the web deployment.

The script creates an `RSVP` tab and its headers on first submission. Do not rename the tab or headers.

## Moderation

- Every new wish starts as `pending`.
- Change `moderation` to `approved` to publish a consented wish.
- Use `hidden` to remove a previously published wish.
- Attendance, timestamps, private names for anonymous posts, and token hashes are never returned by `doGet`.

## Manual Smoke Test

```bash
curl -X POST "$NEXT_PUBLIC_RSVP_ENDPOINT" \
  -H 'Content-Type: application/x-www-form-urlencoded;charset=UTF-8' \
  --data-urlencode 'name=Keluarga Test' \
  --data-urlencode 'attendance=hadir' \
  --data-urlencode 'wish=Semoga bahagia' \
  --data-urlencode 'publishConsent=true' \
  --data-urlencode 'anonymous=false' \
  --data-urlencode 'website=' \
  --data-urlencode 'clientToken=manual-test-token'

curl "$NEXT_PUBLIC_RSVP_ENDPOINT?action=wishes"
```

Apps Script Web Apps commonly return application JSON through `ContentService`; the frontend branches on the JSON `ok` and `code` fields rather than relying on custom status codes.
