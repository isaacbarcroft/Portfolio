# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Running the Application
```bash
npm start
```
Starts the dev server at http://localhost:3000 with hot reload.

### Building for Production
```bash
npm run build
```
Creates optimized production build in the `build/` directory.

### Testing
```bash
npm test
```
Launches Jest test runner in interactive watch mode.

```bash
npm test -- --coverage
```
Run tests with coverage report.

```bash
npm test -- ComponentName
```
Run tests for a specific component.

## Architecture Overview

### Tech Stack
- **Framework**: React 18.2 with TypeScript 4.9
- **Routing**: React Router 6.20 (client-side routing, SPA)
- **Styling**: styled-components + CSS (with custom fonts)
- **Animations**: Framer Motion
- **Build Tool**: Create React App (react-scripts)
- **Deployment**: Netlify (configured with `_redirects` for SPA routing)

### Routing Structure
This is a single-page portfolio with client-side routing. All routes are handled in `App.tsx` based on `location.pathname`:
- `/` - Home/Greeting page
- `/mywell` - My Well Ministry experience
- `/uled` - Universal Ledger experience
- `/agriculture` - Agricultural Sales App (Nicer component)
- `/teaching` - Teaching/Instructor experience
- `/resume` - PDF resume viewer

The routing pattern uses conditional rendering based on pathname checks rather than nested Route components.

### Component Architecture
- **Component Structure**: Each feature component lives in its own directory under `src/components/`
- **Styling Pattern**: Components use either:
  - Standalone `styles.ts` files with styled-components (e.g., `Header/`, `Greeting/`)
  - Shared styles from other components (e.g., `MyWell` imports from `Greeting/styles`)
  - Global CSS in `App.css` for animations and base styles
- **Icon Components**: SVG icons in `src/images/` are exported as React components (github.tsx, linkedIn.tsx, email.tsx, resume.tsx)

### Key Architectural Patterns
1. **Shared Styled Components**: Multiple components reuse styled exports from `Greeting/styles.ts` (`Container`, `Title`, `Text`, `GradientText`)
2. **Consistent Animations**: Framer Motion used consistently across content components with offscreen/onscreen variants
3. **Loader Experience**: 3-second animated 80s-style loader on initial load (except for `/resume` route)
4. **Layout**: Fixed layout with Header → Content → Footer structure

### Custom Assets
- **Fonts**: Custom BroadwayD font in `src/fonts/` (referenced via `@font-face` in CSS)
- **Images**: Hardcoded absolute path to headshot in `Header` component needs to be relative
- **Resume**: PDF imported from `src/assets/files/resume.pdf`

### TypeScript Configuration
- Strict mode enabled
- Custom type roots: `./src/types`
- Module declarations in `global.d.ts` (currently only PDF imports)

### Known Issues to Address
- `Header/index.tsx` line 25: Uses absolute path for headshot image that won't work across environments
- No explicit linting script in package.json (only via react-scripts)
- Package-lock.json is gitignored, which can lead to version inconsistencies

### Deployment
Netlify handles deployment with SPA redirect rule in `public/_redirects` to route all paths to index.html.
