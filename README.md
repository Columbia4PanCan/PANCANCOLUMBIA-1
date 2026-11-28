# Columbia University for PanCAN

Next.js App Router + React + TypeScript. Hosted on Vercel.

## Local development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. `npm run build` checks a production build; `npm run typecheck` checks TypeScript.

## Structure

- `src/app/`: Home, Events, Join and Contact pages.
- `src/lib/site.ts`: site name, contact email, navigation and board members.
- `src/lib/content.ts`: the events list. Set `is_upcoming: true` to feature an event at the top of the Events page.
- `src/components/text.tsx`: `<Text>` renders site text. In text, `**bold**` makes bold and `[link text](https://...)` makes a link.

To change wording, edit the text directly in the page files and redeploy.
