# Phoenician website

## Phoenician landing page

The whole site is the Phoenician landing page, built as Next.js (App Router) TSX components.

- Run `bun dev` and open `http://localhost:3000`.
- Page: `app/page.tsx`. Sections: `app/components/landing/` (header, 3D hero, civilization, voyage, alphabet explorer, legacy, Phoenician-to-Thai tree, fun facts, name stone, house members, sources, footer).
- 3D hero: `app/components/landing/hero3d/` (three.js with React Three Fiber, loaded on the client only).
- Styles: `app/phoenician.css` (landing page), `app/members.css` (house members paper cards), `app/noom-features.css` (tree and name stone) and `app/landing-3d.css` (3D hero and fun facts).
- Letter audio: `public/audio/letters/01.mp3` to `22.mp3`, Thai letter names recorded once with Paxa Labs TTS (`paxa-tts-flash-v2`, voice `khanomkrok`). The site only plays these files; it holds no TTS API key.
- Data: `app/data/phoenician-letters.ts` (22 letters) and `app/data/pho-members.ts` (house members).
- Images: `public/phoenician/assets`, `public/resumo`, `public/universities`. Phoenician font: `app/fonts` (Noto Sans Phoenician, OFL).
- Includes scroll animations, a 22-letter explorer, a members section with track filters and a ResuMo lightbox, responsive layouts, and reduced-motion support.
- Historical sources are linked at the end of the page. Images were supplied for this project; their public redistribution rights have not been verified.

### Ideas merged from each branch

- `ati`: the main landing page (civilization, voyage, 22-letter explorer, legacy), the stone-tap sound on letter select, the background song player, university logos, and Fah's track code MK08.
- `noom`: the Phoenician-to-Thai family tree, the name stone (type a name, scratch the dust to reveal it in Phoenician), and the fun facts.
- `main` / `turk` / `feat/members-section`: the house members section.
- New on `develop`: the 3D hero (sunset sea, ship, and 22 floating letters that speak their name when tapped), Thai letter names voiced by Paxa Labs, the song player opening on the first tap, and tilting 3D fun-fact cards.
- Not merged: `house-data`, a separate data-only branch with no web code, and the Phoenician typewriter and glyph grid from the old `main` page.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
