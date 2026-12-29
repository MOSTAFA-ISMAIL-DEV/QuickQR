# QuickQR

A privacy-conscious, bilingual (English / Arabic) QR code generator built with vanilla HTML, CSS and JavaScript.

## Features

- Create QR codes for websites, plain text, Wi-Fi networks and email (`mailto:`).
- Validate web URLs and email addresses before generating.
- Customize foreground/background colors and output size.
- Add an optional PNG, JPG or WEBP center logo (up to 2 MB).
- Download the final QR code as a PNG with the logo composited into the image.
- Copy the encoded content.
- Switch between English and Arabic with RTL layout.
- Responsive dark interface with green accents.
- Optional browser history. It is opt-in and Wi-Fi QR content/passwords are never added to history.
- No account, backend, analytics or application server required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser, or use VS Code with the Live Server extension.
3. The QR library and web fonts are loaded from public CDNs, so an internet connection is required.

## Deploy with GitHub Pages

1. Push the project files to the repository's root (or configure the Pages source to the folder containing `index.html`).
2. Open **Settings → Pages** in the repository.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for the Pages deployment workflow to finish. The published URL appears in the Pages settings.

## Project structure

```text
QuickQR/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Privacy

QR generation happens in the browser. When history is enabled, non-Wi-Fi entries are stored in this browser's LocalStorage. Wi-Fi QR content is deliberately excluded because it can contain network credentials. Do not use the history feature on a shared device for content you consider private. Clearing site data removes locally stored history.

## Dependencies

- [QRCode.js](https://github.com/davidshimjs/qrcodejs) — QR generation, loaded from cdnjs with jsDelivr fallback.
- [Google Fonts](https://fonts.google.com/) — DM Sans and Cairo.

## Before publishing

- Replace the GitHub profile link in `index.html` with your real profile or project repository URL.
- Test generated QR codes with multiple phone cameras before printing or distributing them.
- Check the live site on mobile and desktop after deployment.

## License

Choose a license before making the repository public. If you want others to reuse the code, consider adding an MIT `LICENSE` file and updating the copyright/author details.
