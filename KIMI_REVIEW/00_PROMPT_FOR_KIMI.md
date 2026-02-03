# **PROJECT CONTEXT: SPROUTLY - Python Learning Platform**

You are reviewing a Next.js 16.1.1 learning platform with a **hardcore terminal/cyberpunk aesthetic**. The design system uses:

## **DESIGN SYSTEM:**
- **Background:** `slate-950` (#020617) 
- **Text:** `slate-200` (#e2e8f0)
- **Primary Accent:** `cyan-400` (#22d3ee) - with glow effects
- **Success:** `emerald-400` (#34d399)
- **Font:** JetBrains Mono (monospace, terminal-style)
- **UI Style:** Minimalist, dark terminal, no emojis, uppercase tracking

## **CURRENT TECH STACK:**
```json
{
  "next": "^16.1.1",
  "react": "19.2.1",
  "framer-motion": "^12.26.1",
  "tailwindcss": "^4",
  "daisyui": "^5.5.14",
  "lucide-react": "^0.561.0",
  "@clerk/nextjs": "^6.36.2",
  "three": "^0.170.0",
  "@react-three/fiber": "^9.5.0",
  "@react-three/drei": "^9.122.0",
  "lottie-react": "^2.4.1",
  "canvas-confetti": "^1.9.4"
}
```

---

## **TASK: Improve 3 Key UI Pages**

### **1. SETTINGS PAGE** *(see: 01_settings_page_CURRENT.tsx)*
**Problem:** Currently uses **purple** accents - needs to be updated to **cyan-400** to match new design system.

**What to fix:**
- Change all purple colors (#a855f7, purple-400, purple-500, purple-600) to cyan-400 (#22d3ee)
- Add terminal glow effects (.glow-cyan class available in globals.css)
- Make it feel more like a "terminal command center"
- Consider adding subtle scan-line effects
- Update toggle switches from purple to cyan
- Update progress bars from purple to cyan

---

### **2. SIGN-IN / SIGN-UP PAGES** *(see: 02_sign-in_page_CURRENT.tsx and 03_sign-up_page_CURRENT.tsx)*
**Problem:** Uses purple theme throughout, doesn't match hardcore terminal aesthetic.

**What to fix:**
- Update all purple colors to cyan-400 (#22d3ee)
- Change Clerk appearance variables `colorPrimary` from `#a855f7` to `#22d3ee`
- Update background blur effects from purple to cyan
- Add terminal grid background pattern
- Consider matrix-style rain effect or scan-line animation
- Make it feel like "AGENT LOGIN TERMINAL"
- FeaturePill components should have cyan glow effects
- Update all button shadows from purple to cyan

---

### **3. MARKETING/LANDING PAGE** *(see: 04_landing_page_CURRENT.tsx)*
**Status:** Already updated with cyan/emerald scheme, but can be enhanced further.

**Enhancement suggestions:**
- Add more dramatic entrance animations with framer-motion
- Consider three.js particle effects for hero background (you can use @react-three/fiber)
- Add "typing" text effect for headlines
- Improve stat counters with animated number increments
- Make bento boxes more interactive with 3D tilt or depth effects
- Add subtle matrix-style background effects
- Consider adding canvas confetti on CTA button hover

---

## **CSS GLOW CLASSES AVAILABLE:**
*(See: 05_globals_REFERENCE.css for full context)*

```css
.glow-cyan {
  box-shadow: 0 0 10px rgba(34, 211, 238, 0.3), 0 0 20px rgba(34, 211, 238, 0.1);
}

.glow-emerald {
  box-shadow: 0 0 10px rgba(52, 211, 153, 0.3), 0 0 20px rgba(52, 211, 153, 0.1);
}

/* Terminal scanline effect */
.scanlines::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent,
    transparent 2px,
    rgba(34, 211, 238, 0.02) 2px,
    rgba(34, 211, 238, 0.02) 4px
  );
  pointer-events: none;
}
```

---

## **DESIGN REFERENCE - CommandCenter Component**
*(See: 06_CommandCenter_REFERENCE.tsx for full context)*

The CommandCenter component is our best example of the terminal aesthetic. Note:
- Cyan-400 accents with glowing effects
- Terminal-style status indicators
- "SECTOR ALPHA" labeling (not "Level 1")
- Monospace font throughout
- Uppercase labels with letter-spacing
- Grid-based layouts
- Hazard warnings in red-500
- Success states in emerald-400

---

## **WHAT I NEED FROM YOU:**

Please provide **complete, production-ready code** for:

1. **✅ Updated Settings Page** - Full component with cyan color scheme
2. **✅ Updated Sign-In Page** - Full component with terminal theme
3. **✅ Updated Sign-Up Page** - Full component matching sign-in
4. **✅ Enhanced Landing Page** - With new modern effects/animations

**Modern libraries available to use:**
- `@react-three/fiber` + `@react-three/drei` for 3D effects
- `framer-motion` for complex animations (already installed)
- `lottie-react` for micro-animations (already installed)
- `canvas-confetti` for celebrations (already installed)
- `react-parallax-tilt` for tilt effects (already installed)

---

## **CRITICAL DESIGN RULES:**

✅ **DO:**
- Use cyan-400 (#22d3ee) as primary accent
- Use emerald-400 (#34d399) for success states
- Use JetBrains Mono font
- Uppercase text with letter-spacing (tracking-widest, tracking-[0.4em])
- Terminal/cyberpunk aesthetic
- Subtle, smooth animations
- Labels like "SECTOR ALPHA", "SECTOR BETA", "SECTOR GAMMA"
- Scan-line effects and grid backgrounds
- Glow effects on interactive elements

❌ **DON'T:**
- No emojis anywhere
- No bright flashy colors (keep it dark terminal)
- No "Level 1, Level 2" (use SECTOR naming)
- No comic sans or playful fonts
- No purple (#a855f7) - that's old color scheme

---

## **OUTPUT FORMAT:**

For each file, provide the complete code with this structure:

```tsx
// FILE: src/app/(dashboard)/settings/page.tsx
// UPDATED: [Date]
// CHANGES: Brief summary of what was changed

'use client';

// ... complete code here ...
```

Thank you! 🎯
