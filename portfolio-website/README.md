# Buildix Studio

A professional web design studio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Responsive design that works on all device sizes
- Dark/light mode toggle with system preference detection
- Dark mode optimized UI with custom color palette
- Animated transitions using Framer Motion
- Accessible components with proper ARIA attributes
- Sticky header with mobile navigation
- Interactive FAQ accordion
- Portfolio showcase
- Count-up animation for statistics
- Bodoni Moda font for headings

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [React](https://reactjs.org/) - UI library

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
buildix-studio/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Home page
│   ├── components/       # React components
│   │   └── Header.tsx    # Header component
│   └── app/globals.css   # Global CSS styles
├── public/               # Static assets
├── next.config.ts        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Customization

### Colors

The color palette can be customized in `src/app/globals.css`:

- `--background`: Background color
- `--foreground`: Text color
- `--primary`: Primary color
- `--surface`: Surface color for cards
- `--accent`: Accent color
- `--accent-alt`: Alternative accent color
- `--muted`: Muted text color
- `--text-secondary`: Secondary text color

### Typography

Font sizes are defined using `clamp()` for responsive sizing:

- `--font-size-h1`: Heading 1 size
- `--font-size-h2`: Heading 2 size

### Theme (Dark/Light Mode)

The website supports both dark and light modes:

- Users can toggle between themes using the icon button in the header
- The theme preference is saved in localStorage
- The website respects the user's system preference by default

### Fonts

The website uses two font families:

1. **Bodoni Moda** - A elegant serif font used for headings
2. **Inter, Poppins, Manrope** - Sans-serif fonts used for body text

The Bodoni Moda font is loaded from Google Fonts and applied to all headings through the `.bodoni-text` class.

## Learn More

To learn more about the technologies used in this project, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Learn about Tailwind CSS utilities
- [Framer Motion Documentation](https://www.framer.com/docs/) - Learn about Framer Motion animations
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - Learn about TypeScript

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.