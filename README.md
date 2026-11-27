# TrueWebSoftware

A complete multi-page React.js + Tailwind CSS recreation of [truewebsoftware.in](https://www.truewebsoftware.in/).

## Tech Stack

- `tailwind.config.js` – theme colors, animations
- `postcss.config.js` – PostCSS + Tailwind

- React 18
- Vite 6
- Tailwind CSS 4
- React Router DOM 6
- Lucide React (icons)
- JavaScript (no TypeScript)

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Button.jsx
│   └── SectionTitle.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Portfolio.jsx
│   ├── Contact.jsx
│   ├── Career.jsx
│   └── Blog.jsx
├── layouts/
│   └── MainLayout.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Installation & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open http://localhost:5173

## Pages

| Route        | Description                          |
|--------------|--------------------------------------|
| `/`          | Home – Hero, About, Services, Portfolio, Testimonials, Contact |
| `/about`     | About Us + company values            |
| `/services`  | Full services list                   |
| `/portfolio` | Project gallery                      |
| `/contact`   | Contact form + info                  |
| `/career`    | Open positions                       |
| `/blog`      | Blog / insights (placeholder posts)  |

## Notes

- Contact and lead forms work on the frontend only (validation + success state). Backend integration is required for real submissions.
- Images are loaded from Unsplash (publicly accessible).
- Design closely matches the original dark-navy + orange theme, spacing, and section structure of truewebsoftware.in.
- Fully responsive (mobile, tablet, desktop).
- Floating WhatsApp button included.
