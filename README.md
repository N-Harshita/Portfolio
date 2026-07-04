# N Harshita — Personal Portfolio Website

A premium, modern, and responsive personal portfolio built with HTML, CSS, and JavaScript. Designed for recruiters with a clean glassmorphism aesthetic, smooth animations, and ATS-friendly structure.

---

## Project Overview

This portfolio showcases **N Harshita** — a Computer Science Graduate, Python Developer, Full Stack Developer, and Data Analytics Enthusiast based in Bengaluru, India.

---

## Features

- Modern glassmorphism design with soft gradients
- Dark & light mode toggle with localStorage persistence
- Responsive mobile-first layout (Bootstrap 5)
- AOS scroll animations, typing effect, counter animations
- Particle.js hero background with animated profile image
- Animated skill progress bars on scroll
- Experience & education timelines
- EmailJS contact form (no backend required)
- Sticky navigation with active section highlighting
- Scroll progress bar & back-to-top button
- Loading screen & page transition
- SEO meta tags, Open Graph, Twitter Cards, JSON-LD structured data
- Lazy loading & print-friendly ATS styles

---

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap 5.3 |
| Scripting | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts (Poppins, Inter) |
| Icons | Bootstrap Icons |
| Animations | AOS, particles.js |
| Contact | EmailJS |

---

## Folder Structure

```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── images/
│   │   ├── profile.jpg           # Replace with your photo
│   │   └── profile-placeholder.svg
│   ├── resume/
│   │   └── resume.pdf              # Replace with your resume
│   └── icons/
│       └── favicon.svg
└── README.md
```

---

## Installation

### Prerequisites

- Modern web browser
- [EmailJS](https://www.emailjs.com/) account (free tier) for the contact form

### Local Setup

1. Clone or download the repository:

   ```bash
   git clone https://github.com/N-Harshita/portfolio.git
   cd portfolio
   ```

2. Replace placeholder assets:
   - `assets/images/profile.jpg` — your profile photo
   - `assets/resume/resume.pdf` — your resume PDF

3. Configure EmailJS in `js/script.js`:

   ```javascript
   const EMAILJS_CONFIG = {
     publicKey: 'your_public_key',
     serviceId: 'your_service_id',
     templateId: 'your_template_id'
   };
   ```

   Template fields: `from_name`, `from_email`, `subject`, `message`.

4. Run locally:

   ```bash
   python -m http.server 8000
   ```

   Open `http://localhost:8000`.

---

## Deployment

### GitHub Pages

1. Push to a GitHub repository
2. **Settings → Pages → Source:** `main` branch, `/ (root)`
3. Site live at `https://yourusername.github.io/portfolio/`
4. Update canonical and Open Graph URLs in `index.html`

### Netlify

1. Sign up at [netlify.com](https://www.netlify.com/)
2. **Add new site → Import** your GitHub repo
3. Build command: *(empty)* | Publish directory: `.`
4. Deploy — or drag-and-drop the folder onto the dashboard

### Vercel

1. Sign up at [vercel.com](https://vercel.com/)
2. **Add New → Project** → import repo
3. Framework: **Other** | Root: `.`
4. Deploy

CLI:

```bash
npm i -g vercel
cd portfolio
vercel
```

---

## Customization

| Change | File |
|--------|------|
| Content | `index.html` |
| Colors & styling | `css/style.css` (`:root`) |
| Typing titles | `js/script.js` → `TYPING_TITLES` |
| EmailJS | `js/script.js` → `EMAILJS_CONFIG` |
| Profile photo | `assets/images/profile.jpg` |
| Resume | `assets/resume/resume.pdf` |

---

## Contact

- **Email:** [nharshita0897@gmail.com](mailto:nharshita0897@gmail.com)
- **LinkedIn:** [linkedin.com/in/n-harshita](https://www.linkedin.com/in/n-harshita)
- **GitHub:** [github.com/N-Harshita](https://github.com/N-Harshita)

---

Made with ❤️ using HTML, CSS & JavaScript
