<div align="center">

# Andre Saputra Ginting | Portfolio

**Data Analyst · Data Scientist · AI/ML Engineer**

A responsive, dark-themed personal portfolio built with pure HTML, CSS and JavaScript. No frameworks, no build step.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[Live Demo](https://YOUR-USERNAME.github.io/YOUR-REPO/) · [LinkedIn](https://www.linkedin.com/in/andre-saputra-ginting) · [GitHub](https://github.com/andresaputra26)

</div>

---

## Preview

<!-- Put a screenshot at images/preview.png, then it will show up here -->
![Portfolio preview](images/preview.png)

## About

This is the source code of my personal portfolio. It showcases my background as an Informatics (Data Science) graduate, my technical skills, selected data analysis and machine learning projects, work experience, education and certificates.

## Features

- **Modern dark UI** with a cyan accent, sticky floating navbar and a sticky profile sidebar
- **Fully responsive** layout for desktop, tablet and mobile, with a hamburger menu on small screens
- **Project showcase** with category filter (All / Data Analyst / Data Science) and alternating image layout
- **Experience slider** with horizontally scrollable cards, active-card highlight and prev/next buttons
- **Animated stat counters** and scroll-reveal animations
- **Scroll progress bar** and active section highlight in the navigation
- **Skill cards** with line icons and technology logos
- **Education and certificates** gallery
- **Contact form** that opens the visitor's mail app with the message prefilled
- **Accessibility-minded**: semantic HTML, `aria-label`s, focus styles and `prefers-reduced-motion` support
- **Data-driven content**: skills, projects, experience and certificates are rendered from simple arrays in `script.js`

## Tech Stack

| Layer | Tools |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 (Grid, Flexbox, custom properties, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Font | [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) via Google Fonts |
| Logos | [Devicon](https://devicon.dev) and [Simple Icons](https://simpleicons.org) via CDN |

## Project Structure

```
.
├── index.html        # Page structure and static sections
├── style.css         # All styling, responsive rules and animations
├── script.js         # Data (skills, projects, experience, certs) and interactions
├── README.md
└── images/
    ├── Image.png             # Profile photo
    ├── universitas.png       # University logo
    ├── portofolio*.png       # Project thumbnails
    └── certificate*.jpg      # Certificate images
```

## Getting Started

No installation is required.

**Option 1: open directly**

Open `index.html` in your browser.

**Option 2: run a local server** (recommended)

```bash
# Python
python -m http.server 5500

# or Node.js
npx serve .
```

Then visit `http://localhost:5500`.

> An internet connection is needed to load Google Fonts and the technology logos from their CDNs.

## Customization

Most content lives in `script.js`, so you rarely need to touch the HTML.

**Add a project**

```js
{ cat: 'analyst',            // 'analyst' or 'science'
  t: 'Project Title',
  img: 'portofolio 10.png',  // file inside /images
  d: 'Short description of the project.',
  l: [['GitHub', 'https://github.com/...'], ['Demo', 'https://...']] }
```

**Add experience**

```js
['Jan 2027 - Present', 'Company Name', 'Role Title', 'Short description.']
```

**Add a certificate**

```js
['certificate 5.jpg', 'Certificate Title', 'Issuer']
```

**Change the theme colors** in the `:root` block of `style.css`:

```css
:root{
  --bg:#050a1a;
  --card:#0b1226;
  --accent:#5ee7f2;
  /* ... */
}
```

## Deployment

The site is fully static, so it can be hosted for free.

**GitHub Pages**

1. Push this project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site will be available at `https://<username>.github.io/<repository>/`.

Netlify, Vercel and Cloudflare Pages also work by connecting the repository, with no build command and the root folder as the publish directory.

## Contact

- Email: [andresaputraginting26@gmail.com](mailto:andresaputraginting26@gmail.com)
- LinkedIn: [andre-saputra-ginting](https://www.linkedin.com/in/andre-saputra-ginting)
- GitHub: [andresaputra26](https://github.com/andresaputra26)
- Instagram: [@andresptra26](https://www.instagram.com/andresptra26)

## License

© 2026 Andre Saputra Ginting. All rights reserved.

The code structure is free to use as inspiration. Please do not reuse my personal content (photos, text, projects, certificates) without permission.
