# Third-party components and libraries

This prototype reuses open-source libraries and a small set of UI effect components. Only code with a permissive licence (MIT or Apache-2.0) was copied or adapted. Each copied component keeps a licence comment in its source file.

## Runtime libraries (npm)

| Package | Licence | Source |
| --- | --- | --- |
| React, React DOM | MIT | https://github.com/facebook/react |
| Vite | MIT | https://github.com/vitejs/vite |
| react-router-dom | MIT | https://github.com/remix-run/react-router |
| motion (Motion, formerly Framer Motion) | MIT | https://github.com/motiondivision/motion |
| three | MIT | https://github.com/mrdoob/three.js |
| @react-three/fiber | MIT | https://github.com/pmndrs/react-three-fiber |
| @react-three/drei | MIT | https://github.com/pmndrs/drei |
| gsap, @gsap/react | Standard GSAP licence (GSAP is free to use in this website under the standard GSAP licence; not relicensed here) | https://github.com/greensock/GSAP |

## Copied / adapted UI components

| Component in this repo | Adapted from | Licence | URL |
| --- | --- | --- | --- |
| `src/components/ui/NumberTicker.tsx` | Magic UI `NumberTicker` | MIT © Magic UI | https://github.com/magicuidesign/magicui (file: `apps/www/registry/magicui/number-ticker.tsx`) |
| `src/components/ui/BlurFade.tsx` | Magic UI `BlurFade` | MIT © Magic UI | https://github.com/magicuidesign/magicui (file: `apps/www/registry/magicui/blur-fade.tsx`) |
| `src/components/frames/LogoMarquee.tsx` | Magic UI `Marquee` pattern (rewritten in CSS, no Tailwind) | MIT © Magic UI | https://github.com/magicuidesign/magicui (file: `apps/www/registry/magicui/marquee.tsx`) |

Typography: Hanken Grotesk, SIL Open Font License, self-hosted.

## Considered and not used

| Library | Why it was not copied |
| --- | --- |
| React Bits | Licence is MIT **plus Commons Clause** (https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md). That is not a standard permissive MIT/Apache licence, so no React Bits source was copied. |
| Aceternity UI | No clear MIT/Apache licence could be confirmed on the official repository, so no Aceternity source was copied. |
| 21st.dev community components | Not used; each component would have needed an individual licence check. |
| shadcn/ui primitives | MIT, but not needed for this layout (custom buttons and form already matched the Talentum palette). |

## Frames (first-party)

Reusable designed sections in `src/components/frames/`:

- `HeroFrame` + `HeroScene` (R3F)
- `LogoMarquee`
- `StatsBand`
- `CardsOrbitFrame`
- `MethodPinnedFrame`
- `CasesDepthFrame`
- `FormFrame`
- `PlayStage`
- `SiteHeader`, `SiteFooter`
