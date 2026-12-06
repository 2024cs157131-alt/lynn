# How Lynn updates the website (no coding)

Every change below goes live on its own about a minute after you save.

## Change produce or availability
1. Open this repo on github.com and click `produce.json`.
2. Click the pencil icon (Edit).
3. Change the words between quotes. `status` must be `limited`, `growing` or `waitlist`.
4. Click **Commit changes**.

## Post a farm update
Same steps with `updates.json`. Copy one `{ ... }` block, paste it at the TOP of the list, edit it, and keep a comma between blocks.

## Save waitlist entries automatically (optional)
Create a free form at formspree.io, copy its URL, and paste it into `KANYA_FORM_ENDPOINT` near the bottom of `index.html`. Entries then arrive by email as well as WhatsApp.

Tip: if the site looks broken after an edit, a comma or quote is usually missing. Click **History** on the file and revert.
