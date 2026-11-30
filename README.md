# Paris Bhangra Academy

A static website for Bhangra and Giddha classes and wedding choreography in Paris and Brantford, Ontario. Visitors can watch selected TikTok clips and open the academy’s profile to message about registration or bookings.

## Preview locally

Open `public/index.html` in a browser. The page uses locally bundled images, Google Fonts, and TikTok’s player. The embedded clips and messaging links require an internet connection.

## Deploy with GitHub and Vercel

1. Create a GitHub repository and upload or push the contents of this folder. Keep `vercel.json` and the `public` folder at the repository root.
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Keep the root directory at the repository root and select the **Other** framework preset if prompted. Choose **Deploy**. The included configuration serves `public` directly.

Vercel can deploy later changes from the connected GitHub repository. No install, build, or environment variables are required.

## Edit the site

- `public/index.html` contains the copy, contact links, featured posts, and TikTok video IDs.
- `public/styles.css` contains the layout and design.
- `public/script.js` opens and closes the on-page TikTok players.
- `public/assets/` contains the academy’s artwork and photos from [its TikTok profile](https://www.tiktok.com/@parisbhangra_).

The site sends visitors to TikTok for registration and bookings. When a class schedule or pricing is confirmed, update the copy in `public/index.html`.
