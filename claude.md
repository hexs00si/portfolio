# Portfolio Website Development Guide

## Project Overview
Modern developer portfolio with 3D interactive avatar, clean design, and smooth animations.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: JavaScript (not TypeScript)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion + GSAP
- **3D**: Three.js with React Three Fiber
- **Icons**: Lucide React

## Design System

### Color Palette
```css
/* Primary Colors */
--primary: #0066FF /* Electric Blue - CTAs, links, accents */
--primary-dark: #0052CC /* Deep Blue - hover states */
--primary-light: #E6F2FF /* Ice Blue - backgrounds */

/* Base Colors - Light Mode */
--background: #FFFFFF /* Pure White */
--surface: #FAFBFC /* Off White - cards */
--text-primary: #1A1A1A /* Rich Black */
--text-secondary: #4A5568 /* Gray 600 */
--border: #E5E7EB /* Gray 200 */

/* Dark Mode */
--background-dark: #0A0F1C
--surface-dark: #141B2D
--text-dark: #FFFFFF
--text-secondary-dark: #94A3B8
```

### Typography
```css
/* Font Families */
--font-heading: -apple-system, 'SF Pro Display', sans-serif;
--font-body: 'Inter', -apple-system, sans-serif;

/* Type Scale */
Hero: 96px desktop / 56px mobile (weight: 700)
H1: 56px desktop / 40px mobile (weight: 600)
H2: 40px desktop / 32px mobile (weight: 600)
H3: 28px desktop / 24px mobile (weight: 600)
Body: 18px (weight: 400, line-height: 1.7)
Button: 16px (weight: 600)
Caption: 14px (weight: 500)
```

### Key Design Principles
- **Border Radius**: 12px default, 20px for large cards
- **Shadows**: `0 4px 20px rgba(0, 0, 0, 0.08)` for cards
- **Spacing**: 40px-80px section padding
- **Transitions**: 300ms ease for all interactions
- **Max Width**: 1280px for content container

## Project Structure

```
src/
├── app/
│   ├── page.js (Home)
│   ├── about/page.js
│   ├── contact/page.js
│   ├── layout.js
│   └── globals.css
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── Stats.jsx
│   ├── three/
│   │   └── Avatar.jsx
│   └── ui/
│       ├── Button.jsx
│       └── Card.jsx
├── data/
│   ├── projects.js
│   ├── skills.js
│   ├── personal.js
│   └── social.js
└── lib/
    └── utils.js
```

## Page Structure

### Home Page (`/`)
1. **Hero Section**: Bold headline + 3D avatar with cursor tracking
2. **Stats Section**: GitHub repos, experience years, projects count
3. **Projects Grid**: Featured work with tech stack badges
4. **Skills Section**: Categorized skill display

### About Page (`/about`)
1. **Introduction**: Personal story with professional photo
2. **Journey Timeline**: Career progression
3. **Values & Interests**: What drives you

### Contact Page (`/contact`)
1. **Contact Form**: Name, email, message fields
2. **Social Links**: GitHub, LinkedIn, etc.
3. **Availability Status**: Open for opportunities

## Data Structure

### data/projects.js
```javascript
export const projects = [
  {
    id: '1',
    title: 'Project Name',
    description: 'Brief description',
    tech: ['React', 'Node.js'],
    github: 'url',
    live: 'url',
    featured: true
  }
]
```

### data/personal.js
```javascript
export const personal = {
  name: 'Your Name',
  title: 'Full-Stack Developer',
  bio: 'Brief bio',
  location: 'City, Country',
  email: 'email@example.com'
}
```

### data/skills.js
```javascript
export const skills = {
  frontend: ['React', 'Next.js', 'Three.js'],
  backend: ['Node.js', 'Python', 'SQL'],
  mobile: ['Swift', 'SwiftUI'],
  tools: ['Git', 'Docker', 'AWS']
}
```

## Animation Strategy
- **Framer Motion**: Page transitions, component entry animations, hover effects
- **GSAP**: Scroll-triggered animations, complex timelines, 3D camera movements
- **Performance**: Respect `prefers-reduced-motion`, limit concurrent animations

## 3D Avatar Implementation
- Use Ready Player Me for avatar generation
- React Three Fiber for rendering
- Implement cursor tracking with max 50° rotation
- Target 60fps desktop, 30fps mobile
- File format: .glb for optimal size

## Performance Targets
- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Bundle size: < 200KB initial JS

## Development Commands
```bash
npm run dev        # Start development
npm run build      # Production build
npm run start      # Start production server
```

## Important Notes
- Mobile-first responsive design
- WCAG AA accessibility compliance
- SEO optimized with proper meta tags
- Progressive enhancement approach
- Code splitting for optimal performance