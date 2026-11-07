# Motion Archive

[Live site](https://motion-archive-pi.vercel.app/) · [Browse effects](https://motion-archive-pi.vercel.app/components) · [Saved](https://motion-archive-pi.vercel.app/components?saved=1)

Explore 38 interactive web effects, from ASCII art and scroll animations to 3D objects and procedural shaders. Adjust a live preview, then copy the TypeScript source and a usage example with your settings.

## Explore the archive

- **Index** opens with Particle Tide. Select **Change** to cycle through the four scenes, or select the effect name to open its source and controls.
- **Components** lets you filter by category, technology and difficulty. Press `⌘ K` or `Ctrl K` to search. Share an effect by copying its URL, as in [Iris Torus](https://motion-archive-pi.vercel.app/components?effect=iris-torus). Links open the default settings.
- **Saved** keeps favorites, notes and references in your browser. Use **My references** to export or import a JSON backup when switching devices or domains.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To test a production build, run `npm run build` followed by `npm start`.

## Deployment

Vercel builds the site on every push to `main` and publishes the new version at [motion-archive-pi.vercel.app](https://motion-archive-pi.vercel.app/) when the build succeeds.

## Credits

Built with Next.js, React, Three.js, React Three Fiber, GSAP and Shiki. The interface uses Geist and Lucide icons.
