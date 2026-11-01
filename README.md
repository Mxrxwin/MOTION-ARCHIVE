# Motion Archive

A local-first library of 38 interactive frontend effects. The index is a live demonstration. The archive pairs each running example with controls, copyable TypeScript, an integration guide and private notes.

## Run locally

Use Node.js 24 and npm. The source generator imports TypeScript directly using Node's type stripping. The GitHub remote uses SHA-256 objects, so use a Git client with SHA-256 support.

```sh
npm ci
npm run dev
```

Open [the index](http://localhost:3000/) or [the workbench](http://localhost:3000/components). No API keys, environment files, account or database are required.

- The index opens on Lunar Relief. Use the arrows to switch to Iris Torus, Particle Tide or Wireframe Morph. The pause setting carries across switches. Scroll to rotate the Moon and shift its shadow. The first two studies also run together in [Featured effects](http://localhost:3000/#featured). Iris Torus uses intensity 0.1 on the index. Open a study by title to try its standard settings.
- Search with Cmd/Ctrl+K. Use `/components?effect=wireframe-morph` to share a selection. The URL stores the effect, while controls are temporary.
- Use arrow keys between inspector tabs. Scroll previews run from 0.00 to 1.00 in one second and hold the last frame for two seconds. Scrub the progress slider to pause at a specific frame. Play resumes the loop and Restart begins at zero. Under Code, save each file under its displayed name. Copy all files adds filename comments as separators. Usage reflects current values.
- Open Saved or use `/components?saved=1`. Open My references from the sidebar or the mobile filter panel to manage personal records and export or import JSON.

## Production and checks

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Keep the server running and use a second terminal for Playwright.

```sh
npx playwright install chromium
npm test
```

For installed Chrome use `CHROME_CHANNEL=chrome npm test`. Set `BASE_URL` for a different port. Tests run in isolated contexts and exercise all effects, clipboard contents, search and filters, local persistence, keyboard focus, navigation, reverse scrolling and the no-WebGL path.

## Architecture

- Next.js App Router and strict React TypeScript. Shared tokens and Geist font variables live in `src/app/globals.css`. CSS modules define each surface.
- `src/components/Hero.tsx` mounts one R3F scene at a time. Wireframe Morph drives a point cloud. Equal-length position buffers allow the vertex shader to interpolate into a diagram. A Canvas rendering of the same geometry covers loading and WebGL fallback.
- The ASCII studies map sampled brightness to glyphs on Canvas. Particle Tide, Stellar Passage and Contour Peaks share a GLSL animation clock and pointer smoothing in `Field.tsx`. The Realism group uses procedural geometry, studio reflections, approximate refraction and lunar surface shading. No external models or texture downloads are required.
- `Story.tsx` uses a scoped GSAP ScrollTrigger. `paintLab.ts` projects a grid, lattice, particle torus and ordered dither onto a continuous Canvas 2D stage. Its linked studies show the techniques in isolation. Narrow screens use unpinned stages.
- `Archive.tsx` owns search, filters and URL selection. The center results and wide inspector scroll independently. The narrow inspector uses a native modal dialog.
- `Demo.tsx` lazy-loads reusable modules by slug. Effects own their drawing code and depend only on sibling helpers and the packages listed in the inspector.
- `scripts/sources.mjs` walks relative imports, reads the actual source and runs Shiki before dev and build. Generated JSON in `public/source` is ignored by Git. The browser loads only requested bundles. Only generated Shiki markup enters the code panel.
- `Personal.tsx` stores versioned JSON at `motion-archive:v1` in localStorage. Notes, bookmarks and references belong to this browser and origin. Clearing site data removes them. Export a backup before moving devices. Import replaces all three collections after validation and confirmation. Snippets remain inert text. Avoid storing secrets.

## Register an effect

1. Add a client TSX file in `src/effects/modules` with a default React export. The filename must match the lowercase, hyphen-separated title slug. Give the component an explicitly sized parent, typed optional controls and a paused prop. Use sibling files for shared helpers.
2. Add an entry in `src/effects/registry.ts` with a new stable ID, categories, rendering method, control bounds and defaults, mapping steps and usage limits. Keep defaults synchronized with the component and declare dependencies in the entry builder.
3. Run `npm run sources` after editing effect files during development. Restart dev after adding modules. Check the preview, file tabs and Usage together.
4. For WebGL additions run `node scripts/posters.mjs` against a running local app with Playwright installed. Commit the resulting gallery artwork in `public/posters`. These are frames generated from the project's own demos.
5. Update the expected registry count in the integration test and run the checks above.

## Rendering limits

Native scrolling remains available throughout. Reduced motion disables autoplay and replaces the pin with static frames. The inspector allows explicit playback. Visibility observers suspend inactive rendering. The catalog opens at most one live WebGL card alongside the inspector. GPU demos cap pixel ratio at 1.6 and use static fallbacks when WebGL 2 is unavailable. The hero uses a smaller point buffer on narrow displays. Test on target hardware before setting performance budgets. Local headless checks do not establish field Core Web Vitals or frame rates.

The pinned React Three Fiber version creates a Three.js Clock internally. Three.js logs a deprecation warning for that call in Chrome. Recheck the warning on the next graphics dependency upgrade.

## Credits

The original procedural art and examples were built for this project. Design references include [LayerZero](https://layerzero.network/), [Vercel](https://vercel.com/), [Lusion](https://lusion.co/), [Basement Studio](https://basement.studio/), [React Bits](https://reactbits.dev/), [Carbon](https://carbon.now.sh/) and [Codrops](https://tympanus.net/codrops/).

The project uses Next.js, React, Three.js, React Three Fiber, Shiki, Geist, Lucide and GSAP. Third-party code, fonts, icons and marks retain their own licenses and terms. See installed package notices and the [GSAP license](https://gsap.com/standard-license/). No separate open-source license has been assigned to original project code.

## Development history

The September 12 – October 12, 2026 author dates are a reconstructed development timeline for demonstration. Git committer timestamps record the actual commits. Use `git log --format=fuller` to inspect both.
