# GITYUS13 SECRET

Static page for https://gityus13.site/secret. It displays an OpenSSL/CryptoJS ciphertext, three progressive password clues, and decryption instructions linking to https://encode-decode.com/openssl-cryptojs-decrypt/.

Vanilla HTML, CSS, and JavaScript. No backend, build step, or dependencies. The password is not stored in this project.

## Files

- `index.html` - page and ciphertext
- `style.css` - responsive page styles
- `secretscript.js` - copy button and progressive clue reveal

## Test locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. Check the copy button, clue reveal, decryption link, and mobile layout.

## GitHub Pages

Configure Pages in the repository settings: **Settings > Pages > Build and deployment > Deploy from a branch**, then select `main` and `/ (root)`. The page will be served at https://gityus13.site/secret/, and its script at https://gityus13.site/secret/secretscript.js.

Do not add a `CNAME` file to this project; `gityus13.site` is configured on the user-site repository.

## Updating

Commit and push changes to `main`; GitHub Pages publishes them automatically.
