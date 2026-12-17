# Design System & Section Rules

## 1. Background & Grid
- **Page Background**: `#F1F0EC` (`var(--bg)`).
- **Vertical Grid Lines**: 8-column architectural grid overlay (`rgba(17, 17, 17, 0.08)`), visible across light sections by keeping section backgrounds `transparent`.

## 2. Section Padding Standard
For **About Us** and all **upcoming new sections**:
- **Desktop (`> 1024px`)**: `padding: 100px 40px;` (100px top & bottom, 40px left & right).
- **Tablet (`<= 1024px`)**: `padding: 72px 40px;`
- **Mobile (`<= 768px`)**: `padding: 56px 20px;`

## 3. Text Animation Standard (`LineReveal`)
All headings and editorial text blocks in existing and upcoming sections must use `<LineReveal />` (`components/LineReveal/LineReveal.tsx`):
- **Behavior**: Masked line-by-line vertical rise (`translateY(125%)` -> `0`) with exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), `duration: 1100ms`, `exitDuration: 500ms`, `stagger: 90ms`.
- **Reduced Motion**: Falls back to a `150ms` linear opacity fade.

## 4. Image Animation Standard (`ImageReveal`)
All editorial images in existing and upcoming sections must use `<ImageReveal />` (`components/ImageReveal/ImageReveal.tsx`):
- **Behavior**: Directional `clip-path` wipe (`duration: 1400ms`, `edge: "bottom"`) paired with an inner `scale(1.25)` -> `scale(1)` settle (`duration * 1.3`), using `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Reduced Motion**: Falls back to a `150ms` linear opacity fade with no wipe or scale.
