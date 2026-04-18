# Project CHRYSALIS - Development Guidelines

## Overview

Project CHRYSALIS is an interactive, open-source web archive dedicated to indie/dark-pop artist Ella Boh. This is a Next.js 16 application with App Router, TypeScript, and Tailwind CSS.

## Project Structure

```
chrysalis/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Landing page (The Blur)
│   │   ├── discography/        # Milk & Honey Vault
│   │   ├── production/        # The Ari Archives
│   │   ├── community/          # The Butterfly Cult
│   │   └── gallery/            # The Vision Vault
│   ├── components/             # React components
│   │   ├── Hero.tsx            # Landing hero section
│   │   ├── Navigation.tsx      # Site navigation
│   │   ├── WhisperScroll.tsx   # Lyrics scroll animation
│   │   ├── CursorButterfly.tsx # Custom cursor
│   │   ├── CultTerminal.tsx    # Terminal UI
│   │   └── FilmGrain.tsx       # Film grain overlay
│   ├── hooks/                  # React hooks
│   │   ├── useInsomniacMode.tsx # Time-based UI changes (2-5 AM)
│   │   └── useTerminal.tsx     # Terminal command system
│   └── app/
│       └── globals.css         # Global styles & CSS variables
└── public/                     # Static assets
```

## Core Features

### 1. Insomniac Mode Hook (`useInsomniacMode`)
- Activates between 2:00 AM - 5:00 AM local time
- Shifts color palette, unlocks hidden lore, increases animation speed
- CSS class `insomniac-mode` applied to body when active

### 2. Cult Terminal
- Press `~` key to open/close
- Commands: `help`, `status`, `query [artist]`, `execute [cmd]`, `clear`, `exit`

### 3. WhisperScroll Engine
- Scroll-linked animation for lyrics
- Text blurs/unblurs based on viewport position
- Parallax effect for whisper vs main vocals

### 4. Cursor Butterfly
- Follows user cursor with spring physics
- Animated SVG butterfly wings

## Design System

### Colors (CSS Variables)
- `--void-black`: #050505
- `--deep-grey`: #0A0A0A
- `--blood-red`: #8A0303
- `--stark-white`: #FAF9F6
- `--muted-zinc`: #71717A
- `--crimson`: #DC2626
- `--insomniac-red`: #FF1F1F

### Typography
- Headers: Syne (brutalist sans-serif)
- Body/Lore: JetBrains Mono (monospace)

### Aesthetic Effects
- Film grain overlay (SVG noise)
- Glitch text animation
- Glassmorphism cards
- Brutalist card hover states

## Available Commands

```bash
# Development
npm run dev      # Start dev server
npm run build    # Production build
npm run lint     # Run ESLint

# Type checking
npm run typecheck
```

## Console Easter Eggs

Contributors are encouraged to add hidden console messages. Examples:
```javascript
console.log("%c STOP LOOKING.", "color: #8A0303; font-size: 20px;");
console.log("%c You've found the secret. The butterflies know.", "color: #71717A;");
```

## Commit Conventions

Use thematic commit messages following the lore:
- `feat: added the bleeding effect to the nav bar`
- `fix: terminal command not responding`
- `chore: added new pinterest pins to the vault`
- `style: increased film grain opacity`

## Variable Naming Conventions

Use lore-specific naming:
```typescript
const isInsomniac = true;
const butterflyCount = 0;
function triggerViolence() {}
const cultData = {};
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **3D/Effects**: Three.js (optional)
- **Icons**: Lucide React
- **Fonts**: Syne, JetBrains Mono (Google Fonts)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Follow commit conventions
4. Test locally with `npm run dev`
5. Submit a pull request

## License

MIT License - Open Source