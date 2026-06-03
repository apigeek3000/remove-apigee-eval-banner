# remove-apigee-eval-banner

A tiny Chrome extension whose only job is to remove the Apigee **"Your Apigee trial
expires on …"** evaluation banner from the Google Cloud console
(`console.cloud.google.com`).

It hides the banner instantly (no flash) and removes it from the page, including
when the console re-renders it during navigation.

Before:
![Before](./assets/before.png)

After:
![After](./assets/after.png)

## How it works

- `hide-banner.css` hides the banner's root element (`<trial-expiry-banner>`) the
  moment the page starts loading, so it never appears.
- `content.js` removes the element from the DOM and uses a `MutationObserver` to
  remove it again if the single-page app re-inserts it.

The extension only runs on `https://console.cloud.google.com/*` and requests no
permissions.

## Install in Chrome (Load unpacked)

1. Download / clone this repository:
```bash
git clone https://github.com/ravenhedden/remove-apigee-eval-banner.git
cd remove-apigee-eval-banner
```
2. Create your local manifest from the template:
```bash
cp extension/manifest.example.json extension/manifest.json
```
3. Open Chrome and go to `chrome://extensions` (or **⋮ → Extensions → Manage Extensions**).
4. Turn on **Developer mode** (toggle, top-right).
5. Click **Load unpacked**.
6. Select the **`extension/` subfolder** — the folder that directly contains
   `manifest.json` (`remove-apigee-eval-banner/extension`). Selecting the repo root
   will fail, because `manifest.json` lives inside `extension/`.
7. The extension appears as **Remove Apigee Eval Banner**.

Open or refresh `console.cloud.google.com` — the Apigee trial/eval banner is gone.

> **On corp-managed Chrome, you may also need to add a `key`** (next
> section), or the extension will load but be blocked from running on
> `*.google.com` and the banner will stay.

## Corp-managed Chrome: add a `key` to the manifest

Corp-managed Chrome may enforce an enterprise policy (`chrome://policy` →
`ExtensionSettings`) that blocks extensions from running on `*://*.google.com`
**unless the extension's ID is allow-listed**. An unpacked extension normally gets
a random ID that changes, so it can't be allow-listed. Adding a top-level `key` to
the manifest pins the extension to a **stable ID** that your org's policy can allow.

**How to implement it:**

1. Open your local `extension/manifest.json` (the copy you made above — *not*
   `manifest.example.json`).
2. Add a `"key"` field at the top level (a good spot is right after `"name"`). The
   value is the base64 public key whose resulting extension ID is allow-listed for
   you:
```json
{
   "manifest_version": 3,
   "name": "Remove Apigee Eval Banner",
   "key": "<YOUR_EXTENSION_KEY>",
   "version": "1.0.0",
   ...
}
```
3. Save, then go to `chrome://extensions` removing the extension and then re-installing

> **Never commit your key.** `extension/manifest.json` is git-ignored precisely so
> this can't happen — keep your key only in that local file.


## Updating

After pulling new changes, go to `chrome://extensions` and click the **↻ reload**
icon on the extension's card. (Your local `manifest.json` and its `key` are left
untouched by `git pull`, since the file is ignored.)

## Removing

On `chrome://extensions`, click **Remove** on the extension's card.

## Notes

- Loading an unpacked extension keeps it tied to this folder — don't delete the
  folder while you want the extension active.
- If Google changes the banner's markup in the future and it reappears, the
  selector in `content.js` / `hide-banner.css` (`trial-expiry-banner`) may need
  updating.
