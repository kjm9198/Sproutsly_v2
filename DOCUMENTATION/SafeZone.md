# UI Architecture: Tactical Safe Zones

To maintain a professional "Command Center" aesthetic, this project follows strict **Safe Zone** guidelines. Content must never touch the physical boundaries of the browser viewport.

## 1. Global Viewport Padding
The root layout must maintain a minimum gutter on all four sides:
- **Ceiling (Top):** 32px (`pt-8`)
- **Floor (Bottom):** 32px (`pb-8`)
- **Walls (Left/Right):** 24px (`px-6`)

## 2. Component Spacing (Guttering)
- **Sidebar to Content:** 24px gap (`gap-6`).
- **Grid Cards:** Maintain a `gap-4` or `gap-6` between nodes to prevent visual crowding.

## 3. Implementation Logic (Tailwind)
```html
<div className="min-h-screen bg-[#020617] p-6 lg:p-8 overflow-hidden flex flex-col">
  <div className="flex-1 w-full max-w-[1600px] mx-auto flex gap-6">
    <!-- Sidebar -->
    <!-- Content Area -->
  </div>
</div>
```

## 4. Why This Matters
Floating the UI inside a safe zone creates a HUD (Head-Up Display) effect, making the app feel like a high-end software tool rather than a standard website. It also prevents UI elements from being cut off by browser scrollbars or OS-level UI overlays.
