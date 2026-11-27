# Bäckerladen – Design System & UI Richtlinien (design.md)
*Optimiert nach Impeccable Design Standards (Anti-Slop, High-Craft, Barrierefreiheit)*

---

## 1. Design-Philosophie & Ästhetik
- **Charakter**: Warm, handwerklich, einladend, ruhig und hochwertig.
- **Anti-Slop Grundsätze**:
  - ❌ **Keine generischen KI-Gradients** (keine Violett/Cyan/Neon-Farbverläufe, kein Blur-Glow-Gimmick).
  - ❌ **Kein flacher Einheitsbrei**: Vermeide monotone zentrierte Karten mit identischen Border-Radii und belanglosem Grau.
  - ❌ **Keine reinen Schwarz- (#000000) / Reinweiß-Flächen (#ffffff) im Textfluss**: Warme Nuancen nutzen.
  - ✅ **Taktile Handwerksoptik**: Warme Holztöne, Mehl-/Cremetöne, sanfte Schatten und natürliche Kontraste.
  - ✅ **Klare Typografie-Hierarchie**: Charakterstarke Serif-Headlines gepaart mit hochlesbarer Sans-Serif-Fließtextschrift.

---

## 2. Farbpalette (Design Tokens)

### Primärfarben (Backstube & Kruste)
- `--color-primary`: `#7A4822` (Warmes Kastanienbraun / gebackene Brotkruste)
- `--color-primary-light`: `#C48342` (Goldenes Karamell / Weizen)
- `--color-primary-pale`: `#F3E8D9` (Zartes Mehlbeige für Badges & Hintergründe)

### Sekundärfarben (Natur & Frische)
- `--color-secondary`: `#436235` (Salbeigrün / Bio-Tradition)
- `--color-secondary-light`: `#6B8F57` (Kräutergrün für Statusanzeigen & Badges)

### Neutrale Töne (Hintergrund & Papier)
- `--color-background`: `#FAF7F2` (Warmes, unaufdringliches Naturweiß / Leinen)
- `--color-foreground`: `#1E1712` (Dunkles Espressobraun statt hartem #000)
- `--color-cream`: `#F2E9DC` (Warmes Pergament für Trennlinien und Sub-Container)
- `--color-sand`: `#E4D4BE` (Subtile Rahmenfarbe)
- `--color-muted`: `#685749` (Warmer Begleittext mit WCAG AA Konformität > 4.5:1)

---

## 3. Typografie
- **Display / Headlines (`font-serif`)**: Georgia / serif – vermittelt Tradition, Vertrautheit und editorielle Eleganz.
  - `h1`: `clamp(2.5rem, 5.5vw, 4.8rem)`, `leading-[1.1]`, `tracking-[-0.015em]`
  - `h2`: `text-3xl sm:text-4xl lg:text-5xl`, `leading-[1.15]`
  - `h3`: `text-xl sm:text-2xl`, `leading-[1.25]`
- **Body & UI (`font-sans`)**: System UI / Geist Sans – extrem sauber, ergonomisch und hochlesbar.
  - Body Text: `text-base sm:text-lg`, `leading-relaxed` (mind. 1.6 Line-Height)
  - Eyebrow / Badges: `text-xs font-bold uppercase tracking-[0.2em]`

---

## 4. Komponenten & Layout-Regeln (Impeccable Checklist)

1. **Touch-Targets & Ergonomie**:
   - Alle Buttons und interaktiven Elemente haben mind. `44px x 44px` Klickfläche.
   - Deutliche `:focus-visible` Ringe für uneingeschränkte Tastatur-Navigation.

2. **Buttons & Interaktionen**:
   - Pill-Shape (`rounded-full`) für primäre Handlungsaufrufe mit spürbarem Hover-Feedback.
   - Keine abrupten Sprünge: weiche Transitions (`transition-all duration-300`).

3. **Karten & Container**:
   - Dezente, warme Borders (`border-sand` oder `border-cream`) anstelle von harten grauen Rahmen.
   - Weiche Schatten mit warmem Farbton (`shadow-primary/10`).

4. **Barrierefreiheit (A11y)**:
   - Alle Icons und Emojis werden mit `aria-hidden="true"` versehen oder haben ein passendes `aria-label`.
   - Ausreichender Farbkontrast auf allen Hintergründen (mind. 4.5:1 für Fließtext, 3:1 für große Titel).
