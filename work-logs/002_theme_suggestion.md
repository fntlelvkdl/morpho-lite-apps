# Aave-Style Theme Migration Guide\n\n## Current Theme Analysis & Migration Path\n\nThis document provides a
comprehensive guide for migrating the Morpho Lite apps to match the current Aave-style design implementation found in the Lumen Later project.\n\n---\n\n## 1.
🎨 Color System\n\n### Current Aave-Style Palette (Extract from Lumen Later)\n\n```css\n/* Primary Colors - Cyan/Blue Tones */\n--primary: 199 89% 48%;
/* #0ea5e9 - Bright cyan */\n--primary-foreground: 210 40% 98%;   /* White text on primary */\n\n/* Secondary Colors - Purple/Violet Tones
*/\n--secondary: 271 91% 65%;            /* #a855f7 - Vibrant purple */\n--secondary-foreground: 210 40% 98%; /* White text on secondary */\n\n/* Neutral Grays
*/\n--background: 0 0% 100%;             /* White background */\n--foreground: 222.2 84% 4.9%;        /* Dark text */\n--muted: 210 40% 96.1%;              /*
Light gray */\n--muted-foreground: 215.4 16.3% 46.9%; /* Medium gray text */\n\n/* Status Colors */\n--destructive: 0 84.2% 60.2%;        /* Red for errors
*/\n--destructive-foreground: 210 40% 98%;\n\n/* UI Elements */\n--border: 214.3 31.8% 91.4%;         /* Light gray borders */\n--input: 214.3 31.8% 91.4%;
/* Input borders */\n--ring: 199 89% 48%;                 /* Focus ring color */\n```\n\n### Extended Tailwind Color Scales\n\n```javascript\n// Primary
(Cyan to Blue gradient)\nprimary: {\n  50: '#f0f9ff',\n  100: '#e0f2fe',\n  200: '#bae6fd',\n  300: '#7dd3fc',\n  400: '#38bdf8',\n  500: '#0ea5e9',  // Main
brand color\n  600: '#0284c7',\n  700: '#0369a1',\n  800: '#075985',\n  900: '#0c4a6e',\n}\n\n// Secondary (Purple gradient)\nsecondary: {\n  50: '#faf5ff',\n
100: '#f3e8ff',\n  200: '#e9d5ff',\n  300: '#d8b4fe',\n  400: '#c084fc',\n  500: '#a855f7',  // Main secondary color\n  600: '#9333ea',\n  700: '#7e22ce',\n
800: '#6b21a8',\n  900: '#581c87',\n}\n```\n\n### Migration Actions for Morpho\n\n```css\n/* Replace in /apps/lite/src/index.css */\n:root {\n  /* From Morpho
blue to Aave cyan-purple theme */\n  --primary: 199 89% 48%;           /* Was: 219.3 100% 58% */\n  --primary-foreground: 0 0% 100%;\n  \n  --secondary: 271
91% 65%;         /* New purple accent */\n  --secondary-foreground: 0 0% 100%;\n  \n  /* Keep existing structure, update values */\n  --background: 0 0%
100%;\n  --foreground: 222.2 84% 4.9%;\n  \n  /* Update status colors */\n  --success: 142 76% 36%;           /* Green for positive states */\n  --warning: 38
92% 50%;            /* Orange for warnings */\n  --error: 0 84% 60%;               /* Red for errors */\n}\n```\n\n---\n\n## 2. 🔄 Border Radius System\n\n###
Current Aave-Style Border Radius\n\n```css\n--radius: 0.5rem;  /* Base radius = 8px */\n```\n\n### Component-Specific Radius Patterns\n\n```typescript\n//
Buttons\n'rounded-md'     // 6px - Standard buttons\n\n// Cards\n'rounded-lg'     // 8px - Card containers\n\n// Inputs\n'rounded-md'     // 6px - Form
inputs\n\n// Modals/Dialogs\n'rounded-lg'     // 8px - Modal windows\n```\n\n### Migration Actions for Morpho\n\n```css\n/* Update in /apps/lite/src/index.css
*/\n:root {\n  --radius: 0.75rem;  /* Increase from 0.6rem to 0.75rem for rounder feel */\n}\n```\n\n```typescript\n// Update component classes\n//
/packages/uikit/src/components/shadcn/button.tsx\n'rounded-lg'      // Change from rounded-md\n\n//
/packages/uikit/src/components/shadcn/card.tsx\n'rounded-xl'      // Change from rounded-lg\n\n// /packages/uikit/src/components/shadcn/input.tsx\n'rounded-lg'
// Change from rounded-md\n```\n\n---\n\n## 3. 🌟 Component Styling Patterns\n\n### Button Variants\n\n```typescript\n// Current Aave-style
implementation\nconst buttonVariants = cva(\n  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background
transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none
disabled:opacity-50',\n  {\n    variants: {\n      variant: {\n        default: 'bg-primary-600 text-white hover:bg-primary-700',\n        secondary:
'bg-secondary-600 text-white hover:bg-secondary-700',\n        outline: 'border border-gray-300 bg-white hover:bg-gray-50',\n        ghost: 'hover:bg-gray-100
hover:text-gray-900',\n        destructive: 'bg-red-600 text-white hover:bg-red-700',\n      },\n      size: {\n        default: 'h-10 px-4 py-2',\n        sm:
'h-9 rounded-md px-3',\n        lg: 'h-11 rounded-md px-8',\n        icon: 'h-10 w-10',\n      },\n    },\n  }\n);\n```\n\n### Card
Styling\n\n```typescript\n// Clean, minimal card design\nclassName={cn(\n  'rounded-lg border border-gray-200 bg-white text-gray-950 shadow-sm',\n
className\n)}\n```\n\n### Input Fields\n\n```typescript\n// Focus states with primary color ring\nclassName={cn(\n  'flex h-10 w-full rounded-md border
border-gray-300 bg-white px-3 py-2 text-sm',\n  'placeholder:text-gray-400',\n  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500
focus-visible:ring-offset-2',\n  'disabled:cursor-not-allowed disabled:opacity-50',\n  className\n)}\n```\n\n---\n\n## 4. 🎯 Advanced Effects &
Enhancements\n\n### Gradient Effects (To Add)\n\n```css\n/* Add gradient utilities to Tailwind config */\n.gradient-primary {\n  background:
linear-gradient(135deg, #0ea5e9 0%, #a855f7 100%);\n}\n\n.gradient-secondary {\n  background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%);\n}\n\n/*
Gradient text */\n.gradient-text {\n  background: linear-gradient(135deg, #0ea5e9 0%, #a855f7 100%);\n  -webkit-background-clip: text;\n
-webkit-text-fill-color: transparent;\n}\n```\n\n### Glass Morphism (To Add)\n\n```css\n/* Glass effect for cards and modals */\n.glass {\n  background:
rgba(255, 255, 255, 0.8);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255,
0.2);\n}\n\n.glass-dark {\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  border: 1px solid
rgba(255, 255, 255, 0.1);\n}\n```\n\n### Shadow System\n\n```javascript\n// Add to tailwind.config.ts\nshadows: {\n  'soft': '0 2px 8px rgba(0, 0, 0, 0.04)',\n
'medium': '0 4px 16px rgba(0, 0, 0, 0.08)',\n  'large': '0 8px 32px rgba(0, 0, 0, 0.12)',\n  'glow': '0 0 20px rgba(14, 165, 233, 0.3)',  // Primary color
glow\n  'glow-secondary': '0 0 20px rgba(168, 85, 247, 0.3)',  // Secondary glow\n}\n```\n\n---\n\n## 5. 📋 Migration Checklist\n\n### Phase 1: Core Theme
Variables\n- [ ] Update CSS custom properties in `index.css`\n- [ ] Update Tailwind config colors\n- [ ] Update border radius values\n- [ ] Add gradient
utilities\n\n### Phase 2: Component Updates\n- [ ] Update Button component variants\n- [ ] Update Card component styling\n- [ ] Update Input field styling\n- [
] Update Select component styling\n- [ ] Update Table component styling\n- [ ] Update Modal/Dialog styling\n- [ ] Update Sheet component styling\n\n### Phase
3: Layout Components\n- [ ] Update Header component\n- [ ] Update Navigation styling\n- [ ] Update Footer styling\n- [ ] Update Sidebar (if applicable)\n\n###
Phase 4: Feature-Specific Components\n- [ ] Update Earn table styling\n- [ ] Update Borrow table styling\n- [ ] Update CTA cards\n- [ ] Update Welcome modal\n-
[ ] Update metric cards\n\n### Phase 5: Advanced Effects\n- [ ] Implement gradient backgrounds\n- [ ] Add glass morphism effects\n- [ ] Update shadow
system\n- [ ] Add hover animations\n- [ ] Implement loading states\n\n### Phase 6: Dark Mode (Optional)\n- [ ] Define dark mode color scheme\n- [ ] Update
component dark variants\n- [ ] Test contrast ratios\n- [ ] Ensure accessibility compliance\n\n---\n\n## 6. 🚀 Implementation Example\n\n### Before (Morpho
Style)\n```tsx\n// Button with Morpho blue theme\n<button className=\"bg-blue-600 hover:bg-blue-700 rounded-md px-4 py-2\">\n  Click Me\n</button>\n\n// Card
with basic styling\n<div className=\"bg-white rounded-lg shadow-sm border\">\n  Content\n</div>\n```\n\n### After (Aave Style)\n```tsx\n// Button with Aave
cyan-purple theme\n<button className=\"bg-primary-600 hover:bg-primary-700 rounded-lg px-4 py-2 transition-all hover:shadow-glow\">\n  Click
Me\n</button>\n\n// Card with enhanced styling\n<div className=\"bg-white rounded-xl shadow-medium border border-gray-200 hover:shadow-large
transition-shadow\">\n  Content\n</div>\n```\n\n---\n\n## 7. 🎨 Color Usage Guidelines\n\n### Primary Actions\n- **Buttons**: Use `primary-600` for main
CTAs\n- **Links**: Use `primary-500` for text links\n- **Focus states**: Use `primary-500` for focus rings\n\n### Secondary Actions\n- **Alternative buttons**:
Use `secondary-600`\n- **Accent elements**: Use `secondary-500`\n- **Highlights**: Use `secondary-100` backgrounds\n\n### Status Indicators\n- **Success**:
Green shades for positive states\n- **Warning**: Orange/amber for caution\n- **Error**: Red for errors and destructive actions\n- **Info**: Blue/cyan for
informational content\n\n### Neutral Elements\n- **Backgrounds**: Use white and gray-50\n- **Borders**: Use gray-200 to gray-300\n- **Text**: Use gray-900 for
primary, gray-600 for secondary\n- **Disabled**: Use gray-400 with reduced opacity\n\n---\n\n## 8. 📊 Typography System\n\n### Font Hierarchy\n```css\n/*
Headings */\n.text-4xl { font-size: 2.25rem; font-weight: 700; }  /* Page titles */\n.text-2xl { font-size: 1.5rem; font-weight: 600; }   /* Section headers
*/\n.text-xl { font-size: 1.25rem; font-weight: 600; }   /* Card titles */\n.text-lg { font-size: 1.125rem; font-weight: 500; }  /* Subtitles */\n\n/* Body
*/\n.text-base { font-size: 1rem; font-weight: 400; }    /* Default text */\n.text-sm { font-size: 0.875rem; font-weight: 400; }  /* Secondary text
*/\n.text-xs { font-size: 0.75rem; font-weight: 400; }   /* Helper text */\n```\n\n---\n\n## 9. 🔄 Animation & Transitions\n\n### Standard
Transitions\n```css\n/* Quick transitions for hover states */\n.transition-colors { transition: color 150ms ease; }\n.transition-shadow { transition:
box-shadow 200ms ease; }\n.transition-all { transition: all 200ms ease; }\n\n/* Smooth animations for modals/sheets */\n.animate-in { animation: slideIn 300ms
ease-out; }\n.animate-out { animation: slideOut 200ms ease-in; }\n```\n\n---\n\n## 10. ✅ Testing & Validation\n\n### Accessibility Checks\n- [ ] Color
contrast ratios meet WCAG AA standards\n- [ ] Focus states are clearly visible\n- [ ] Interactive elements have adequate touch targets\n- [ ] Text remains
readable at all sizes\n\n### Cross-Browser Testing\n- [ ] Chrome/Edge\n- [ ] Firefox\n- [ ] Safari\n- [ ] Mobile browsers\n\n### Performance\n- [ ] CSS bundle
size optimized\n- [ ] Unused styles removed\n- [ ] Critical CSS inlined\n- [ ] Animations use GPU acceleration\n\n---\n\n## Migration Priority\n\n1. **High
Priority** (Day 1)\n   - Color system migration\n   - Button styling\n   - Typography updates\n\n2. **Medium Priority** (Day 2-3)\n   - Card components\n   -
Form elements\n   - Table styling\n\n3. **Low Priority** (Day 4-5)\n   - Advanced effects\n   - Animations\n   - Dark mode support\n\n---\n\n## Notes\n\n- All
color values use HSL format for consistency with Tailwind\n- Component styles follow utility-first approach with Tailwind classes\n- Custom CSS should be
minimal, preferring Tailwind utilities\n- Maintain existing functionality while updating visual design\n- Test thoroughly in both light and dark modes (if
applicable)