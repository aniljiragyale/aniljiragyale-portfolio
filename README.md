# Anil Jiragyale – Portfolio Website

A beautiful, modern React portfolio website for Anil Jiragyale — AI Engineer & Full Stack Developer.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This creates a `build/` folder ready to deploy.

## 🌐 Deploy Free (Netlify)

1. Run `npm run build`
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag & drop the `build/` folder
4. Get your live URL instantly!

## 📁 Project Structure

```
src/
├── assets/          # Images (anil.jpg, project images)
├── components/
│   ├── Navbar.jsx   # Fixed navigation bar
│   ├── Navbar.css
│   ├── Hero.jsx     # Hero section with circular photo
│   ├── Hero.css
│   ├── Sections.jsx # About, Skills, Experience, Projects, Education, Contact, Footer
│   └── Sections.css
├── data/
│   └── data.js      # All content — easy to update!
├── styles/
│   └── global.css   # Global styles & variables
├── App.jsx          # Root component
└── index.js         # Entry point
```

## ✏️ How to Update Content

All content is in `src/data/data.js`. Just edit:
- `HERO` — name, role, stats
- `ABOUT` — bio paragraphs
- `SKILLS` — skill categories
- `EXPERIENCE` — work history
- `PROJECTS` — project cards
- `EDUCATION` — education & training
- `CONTACT` — email, phone, social links

## 📧 Contact Form

The form uses **EmailJS** (already configured with your credentials from the original portfolio).
- Service ID: `service_t7zf2hg`
- Template ID: `template_5xqoia9`

Messages will be sent to **aniljiragyale07@gmail.com**.

## 🎨 Design

- **Color Scheme**: Warm cream background with orange accent
- **Fonts**: Playfair Display (headings) + DM Sans (body)
- **Features**: Scroll animations, spinning photo rings, floating chips, marquee tech strip
