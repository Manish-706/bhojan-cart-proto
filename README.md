# Bhojan Kart Admin
 
React admin dashboard built from the [Bhojan Kart Admin Figma design](https://www.figma.com/design/9TfhOxEpA4dIK3NtijASxJ/Bhojan-Kart-Admin?node-id=1-2).

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router
- Recharts
- Lucide React icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project structure

```
src/
  components/
    layout/     # Sidebar, Header, App shell
    dashboard/  # Dashboard sections (charts, tables, maps)
    ui/         # Reusable primitives (SectionCard, Dropdown, StatCard)
  constants/    # Navigation and dashboard mock data
  pages/        # Route-level pages
  routes/       # React Router config
  lib/          # Utilities (cn)
```

## Routes

| Path | Page |
|------|------|
| `/` | Dashboard (full Figma layout) |
| `/kitchen` | Kitchen Operations |
| `/menus` | Menus |
| `/customers` | Customers |
| `/messages` | Messages |
| `/payments` | Payments |

Sidebar also includes Generate Labels, Get Help, and Logout placeholders.

## Design tokens

Colors and typography match Figma: Poppins font, primary green `#0C5814`, accent orange `#FF5E2A`, page background `#EFEFF4`.

Assets exported from Figma live in `public/images/`.
