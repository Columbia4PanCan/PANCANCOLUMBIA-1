# Columbia University for PanCAN

The official website of Columbia University for PanCAN, a student chapter that supports the Pancreatic Cancer Action Network (PanCAN) through awareness, fundraising and community events at Columbia.

The site is fully static and has four pages: **Home**, **Events**, **Join** and **Contact**.

## Tech stack

| Area      | Technology                          |
| --------- | ----------------------------------- |
| Framework | Next.js 16 (App Router)             |
| UI        | React 19, TypeScript                |
| Styling   | Tailwind CSS 4, CSS Modules         |
| Font      | Montserrat (self-hosted via Fontsource) |
| Hosting   | Vercel                              |

## Getting started

### Prerequisites

- Node.js 22 or newer
- npm

### Installation

```sh
npm ci
npm run dev
```

The development server runs at [http://127.0.0.1:3000](http://127.0.0.1:3000).

### Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the local development server           |
| `npm run build`     | Create and verify a production build         |
| `npm run typecheck` | Run the TypeScript compiler without emitting |

## Project structure

```
src/
├── app/                  # Routes: Home, Events, Join, Contact, 404
│   ├── layout.tsx        # Root layout, header and global metadata
│   └── globals.css       # Global styles and theme
├── components/           # Shared UI (header, banners, logo, <Text>)
└── lib/
    ├── site.ts           # Site name, contact email, navigation, board members
    ├── content.ts        # Events list
    └── rich-text.tsx     # Lightweight formatting for site text
public/
└── images/               # Board portraits, event photos and banners
```

## Updating content

All content lives in the source code. After making a change, commit and push; Vercel deploys automatically.

### Events

Edit `src/lib/content.ts`. Each event has a name, description, date, location and photo. Set `is_upcoming: true` to feature an event at the top of the Events page. Event photos go in `public/images/events/`.

### Board members

Edit the `boardMembers` list in `src/lib/site.ts`. The `portrait` field matches a file name in `public/images/board/` (for example, `portrait: 'khadicha'` uses `khadicha.webp`).

### Page text

Wording is written directly in the page files under `src/app/`. Text passed to the `<Text>` component supports simple formatting:

- `**bold text**` renders as bold
- `[link text](https://example.com)` renders as a link

### Contact details

The chapter email and navigation links are set in `src/lib/site.ts`.

## Security

`next.config.ts` applies a Content Security Policy and standard security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) to every page. If you add external resources such as fonts, scripts or embeds, update the policy to allow them.

## Contact

Questions about the chapter or this website: [columbia4pancan@gmail.com](mailto:columbia4pancan@gmail.com)
