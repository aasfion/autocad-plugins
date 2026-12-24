# aasfion AutoCAD Plugins Website

Redesigned static storefront ready for **GitHub Pages** (`https://aasfion.github.io/autocad-plugins/`).

## Files to Upload to Your GitHub Pages Repo
- `index.html`
- `styles.css`
- `app.js`
- `plugins-config.js`
- `assets/images/` (all 6 clean web-safe preview images)

*(You do not need to upload the original `preview - *.png` files with spaces in their names or `website.txt`.)*

## Apps Included
1. **Multi Page Print** (`v1.4`)
2. **Rail Post** (`v1.0` — 2-image gallery)
3. **Trim Line Inside Box** (`v1.0`)
4. **Update Title Block Multiple File** (`v1.0`)
5. **Wall and Footing** (`v1.0`)

## How to Add Prices, Payment Links & YouTube Demos
Open **`plugins-config.js`** and edit only the values you need:
- `visibility` — `"show"` (default if omitted) to display and sell, `"coming-soon"` to display with a **Coming Soon** badge and no buy buttons, or `"hide"` to hide the plugin completely.
- `priceUSD` / `priceINR` — replace placeholder prices with your real prices.
- `globalCheckoutUrl` — paste your **Dodo Payments** (or **Gumroad**) checkout URL (USD, handles tax + secure file download).
- `indiaCheckoutUrl` — paste your **Dodo Payments** checkout URL (INR / UPI / NetBanking with automatic file delivery).
- `youtubeUrl` — paste the YouTube video link; the **"Watch Demo"** button automatically activates.

> **Important:** Do NOT upload paid `.zip`, `.lsp`, or `.bundle` files into this public GitHub repository. Deliver paid files securely through Dodo Payments (Global & India) or Gumroad.

## How to Publish to GitHub Pages (No Password Sharing Needed)
1. Open your repository `https://github.com/aasfion/autocad-plugins` in your browser (logged in yourself), **or** use GitHub Desktop / `git push` from your terminal.
2. Upload/commit `index.html`, `styles.css`, `app.js`, `plugins-config.js`, and the `assets` folder.
3. GitHub Pages will automatically rebuild the site within ~1 minute.

## Note on Screenshots
The screenshot `assets/images/update-title-block-multiple-file.png` shows a sample folder path (`D:\test\Update Title Block`) and project text (`ORICA CANADA INC.`). Consider blurring or replacing that screenshot if you do not want those details displayed publicly.
