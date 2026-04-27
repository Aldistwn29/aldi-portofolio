# GitHub Copilot Instructions - Aldi Setiawan Portfolio

## Project Overview

This is a personal portfolio website for **Aldi Setiawan**, a Software Engineer specializing in full-stack development. The portfolio showcases skills, projects, and contact information with a modern, animated design.

## Tech Stack

| Technology    | Version  | Purpose                 |
| ------------- | -------- | ----------------------- |
| React         | ^19      | UI Library              |
| Vite          | ^8.0.10  | Build Tool & Dev Server |
| TypeScript    | 5.7.3    | Type Safety             |
| Tailwind CSS  | ^3.4.19  | Utility-first CSS       |
| Framer Motion | ^12.38.0 | Animations              |
| Lucide React  | ^0.564.0 | Icon Library            |

## Project Structure

```
src/
├── components/          # React components
│   ├── Navbar.tsx      # Navigation with dark mode toggle
│   ├── Hero.tsx        # Landing section with intro
│   ├── About.tsx       # About me & tech stack
│   ├── Projects.tsx    # Portfolio projects grid
│   ├── Contact.tsx     # Contact form & social links
│   └── Footer.tsx      # Footer with credits
├── App.tsx             # Main app with dark mode state
├── main.tsx            # React entry point
└── index.css           # Global styles + Tailwind
```

## Design System - Purple Stream

### Color Palette

```typescript
// Primary Colors
primary: "#9146FF"; // Main brand purple
primaryHover: "#A970FF"; // Hover state

// Accent Colors
accent: "#FF7A00"; // Orange accent
accentHover: "#FF9933"; // Hover state

// Dark Mode
background: "#0E0E10"; // Main background
surface: "#18181B"; // Card backgrounds
surfaceHover: "#1F1F23"; // Elevated surfaces
textPrimary: "#EFEFF1"; // Main text
textSecondary: "#ADADB8"; // Muted text
border: "#2F2F35"; // Borders

// Light Mode
lightBackground: "#FFFFFF";
lightSurface: "#F4F4F5";
lightSurfaceHover: "#E4E4E7";
lightTextPrimary: "#18181B";
lightTextSecondary: "#71717A";
lightBorder: "#E4E4E7";

// Semantic
success: "#00C853";
warning: "#FFCA28";
error: "#EB0400";
```

### Typography

- **Font Family**: Inter (sans-serif), JetBrains Mono (monospace)
- **Headings**: font-bold, text-4xl to text-6xl
- **Body**: font-normal, text-base to text-lg
- **Code/Tech**: font-mono

### Spacing

- Section padding: `py-28 px-6`
- Container max-width: `max-w-6xl mx-auto`
- Card padding: `p-6` or `p-8`
- Gap between items: `gap-4`, `gap-6`, `gap-8`

### Border Radius

- Buttons: `rounded-xl` (12px)
- Cards: `rounded-2xl` (16px)
- Inputs: `rounded-xl` (12px)
- Small elements: `rounded-lg` (8px)

## Component Patterns

### Props Interface

All components receive `darkMode` prop for theme switching:

```typescript
interface ComponentProps {
  darkMode: boolean;
}

export default function Component({ darkMode }: ComponentProps) {
  // Component logic
}
```

### Conditional Styling Pattern

```typescript
className={`base-classes ${
  darkMode
    ? 'dark-mode-classes'
    : 'light-mode-classes'
}`}
```

### Framer Motion Patterns

#### Fade In on Scroll

```typescript
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
>
```

#### Staggered Children

```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

<motion.div variants={containerVariants} initial="hidden" whileInView="visible">
  {items.map(item => (
    <motion.div key={item.id} variants={itemVariants} />
  ))}
</motion.div>
```

#### Hover Effects

```typescript
<motion.button
  whileHover={{ scale: 1.05, y: -2 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
>
```

## Coding Conventions

### File Naming

- Components: PascalCase (`Hero.tsx`, `Navbar.tsx`)
- Utilities: camelCase (`utils.ts`)
- Styles: kebab-case (`index.css`)

### Import Order

1. React imports
2. Third-party libraries (framer-motion, lucide-react)
3. Local components
4. Types/interfaces
5. Styles

### TypeScript

- Always define interfaces for props
- Use explicit return types for functions
- Prefer `const` over `let`

### Tailwind CSS

- Use design tokens from `tailwind.config.js`
- Avoid arbitrary values `[]` when possible
- Use responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`
- Dark mode classes use conditional rendering, not `dark:` prefix

## Data Structures

### Project Item

```typescript
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}
```

### Tech Stack Item

```typescript
interface TechItem {
  name: string;
  icon: LucideIcon;
  color: string;
}
```

### Social Link

```typescript
interface SocialLink {
  name: string;
  icon: LucideIcon;
  href: string;
  color: string;
}
```

## Animation Guidelines

### Duration

- Fast interactions: 0.2s
- Normal transitions: 0.3s - 0.5s
- Slow/dramatic: 0.6s - 0.8s

### Easing

- Default: `ease-out`
- Bouncy: `type: 'spring', stiffness: 400, damping: 17`
- Smooth: `type: 'tween', ease: 'easeInOut'`

### Stagger Delays

- Fast list: 0.05s
- Normal list: 0.1s
- Slow/dramatic: 0.15s - 0.2s

## Common Tasks

### Adding a New Section

1. Create `src/components/SectionName.tsx`
2. Import and add to `App.tsx`
3. Add navigation link in `Navbar.tsx`
4. Use consistent section structure:

```typescript
<section id="section-name" className="py-28 px-6">
  <div className="max-w-6xl mx-auto">
    {/* Section header */}
    <motion.div className="text-center mb-16">
      <h2>Section Title</h2>
      <p>Section description</p>
    </motion.div>
    {/* Section content */}
  </div>
</section>
```

### Adding a New Project

Add to the `projects` array in `Projects.tsx`:

```typescript
{
  id: 4,
  title: "Project Name",
  description: "Project description...",c
  image: "https://images.unsplash.com/...",
  tags: ["React", "TypeScript", "Tailwind"],
  github: "https://github.com/...",
  demo: "https://...",
  featured: false
}
```

### Adding a New Tech Stack Item

Add to the `techStack` array in `About.tsx`:

```typescript
{
  name: "Technology Name",
  icon: IconName,
  color: "#HEX_COLOR"
}
```

## Performance Tips

- Use `viewport={{ once: true }}` on scroll animations
- Lazy load images with `loading="lazy"`
- Keep bundle size small - only import needed icons
- Use CSS transitions for simple hover effects, Framer Motion for complex ones

## Accessibility

- All interactive elements must be keyboard accessible
- Use semantic HTML (`<main>`, `<section>`, `<nav>`, `<footer>`)
- Provide `aria-label` for icon-only buttons
- Ensure color contrast meets WCAG 2.1 AA
- Add `sr-only` text for screen readers when needed

## Owner Information

- **Name**: Aldi Setiawan
- **Role**: Software Engineer
- **Location**: Indonesia
- **Tech Focus**: Full-stack development with PHP, JavaScript, Python, Laravel, React, Inertia.js
- **Contact**: WhatsApp integration for direct messaging
