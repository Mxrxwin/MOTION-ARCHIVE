# [Motion Archive](https://motion-archive-pi.vercel.app/)

[![Open the live demo on Vercel](docs/live-demo.svg)](https://motion-archive-pi.vercel.app/)

A collection of 38 interactive design references for React and TypeScript. Explore scroll-driven animation, WebGL particle backgrounds, 3D objects, ASCII art and GLSL shaders. Tune a live preview, then copy its source and usage example.

[Browse all effects](https://motion-archive-pi.vercel.app/components) · [Effect guides](https://motion-archive-pi.vercel.app/effects) · [Particle Tide](https://motion-archive-pi.vercel.app/components?effect=particle-tide) · [ASCII Saturn](https://motion-archive-pi.vercel.app/components?effect=ascii-saturn)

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

## Contributing

Contributions are welcome. [Open an issue](https://github.com/Mxrxwin/MOTION-ARCHIVE/issues) to suggest an effect or [send a pull request](https://github.com/Mxrxwin/MOTION-ARCHIVE/pulls) with a fix or new example. For visual changes, include a screenshot or short recording.

## Credits

Built with Next.js, React, Three.js, React Three Fiber, GSAP and Shiki. The interface uses Geist and Lucide icons.
