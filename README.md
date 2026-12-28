# Jamia Hashmia, Bidar

Website of Jamia Hashmia, a residential madarsa near Dulhan Darwaza, Bidar.

Plain HTML, CSS and JavaScript. There is no build step: open `index.html`, or serve the folder.

    npx serve .

## Editing

- **Text:** English is written in `index.html`. The Urdu for the same line is in its `data-ur` attribute. Change both together.
- **Photos and videos:** `images/` and `video/`. Keep each video under 25 MB so it can be hosted on Cloudflare.
- **Donation details:** in the `#support` section. The QR is `images/upi-qr.svg`; if the UPI ID ever changes, replace the QR too.
- **Colours:** the variables at the top of `css/style.css`.
