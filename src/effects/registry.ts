import type { Effect, Param } from './types'
function range(
  key: string,
  label: string,
  initial: number,
  min: number,
  max: number,
  step: number,
  help: string,
): Param {
  return { kind: 'range', key, label, initial, min, max, step, help }
}
const color = (initial = '#c7ff43'): Param => ({
  kind: 'color',
  key: 'color',
  label: 'Color',
  initial,
  help: 'Base color before lighting or transparency.',
})
const speed = (initial = 1) =>
  range('speed', 'Speed', initial, 0.1, 3, 0.05, 'Multiplier for the animation clock.')
const amount = (initial = 1) =>
  range(
    'intensity',
    'Intensity',
    initial,
    0.1,
    2.5,
    0.05,
    'Scales the displacement from the rest position.',
  )
const radius = (initial: number) =>
  range('radius', 'Radius', initial, 20, 240, 1, 'Reach of the pointer in CSS pixels.')
const progress = (initial = 0.5) =>
  range(
    'progress',
    'Scroll progress',
    initial,
    0,
    1,
    0.01,
    'Scrub from the first frame (0) to the last (1).',
  )
const ice = color('#e5ebff')
function entry(
  id: number,
  title: string,
  categories: string,
  engine: Effect['engine'],
  level: number,
  params: Param[],
  description: string,
  pipeline: string,
  advice: string,
  gsap = false,
): Effect {
  const gpu = engine === 'WebGL'
  const dependencies = gpu ? ['three', '@react-three/fiber'] : gsap ? ['gsap', '@gsap/react'] : []
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return {
    id: 'E' + String(id).padStart(2, '0'),
    slug,
    title,
    categories: categories.split('|'),
    engine,
    technologies: [
      engine,
      ...(gsap ? ['GSAP'] : []),
      ...(gpu
        ? ['Three.js', 'R3F', ...(categories.includes('Shaders') || id === 13 ? ['GLSL'] : [])]
        : []),
    ],
    difficulty: level === 1 ? 'Beginner' : level === 2 ? 'Intermediate' : 'Advanced',
    dependencies,
    params,
    description,
    steps: pipeline.split('|'),
    advice,
  }
}
export const registry: Effect[] = [
  entry(
    1,
    'Magnetic Button',
    'Hover',
    'DOM',
    1,
    [
      range(
        'strength',
        'Strength',
        0.36,
        0.05,
        0.8,
        0.01,
        'Fraction of the pointer offset applied to the target.',
      ),
      range('damping', 'Damping', 0.5, 0.1, 1.5, 0.05, 'Seconds for the target to settle.'),
      color(),
    ],
    'Pull a label toward the pointer while its hit area stays still.',
    'Measure the pointer from the center of the wrapper.|Scale each axis by strength.|Retarget two reusable GSAP tweens and return both to zero on exit.',
    'Wrap the demo in a real link or button for calls to action. Keep enough padding for the travel.',
    true,
  ),
  entry(
    2,
    '3D Tilt Card',
    'Hover',
    'CSS',
    1,
    [range('intensity', 'Tilt', 24, 2, 45, 1, 'Maximum rotation in degrees.'), color('#eaeef2')],
    'Tilt a printed surface and move its highlight with the viewer.',
    'Normalize both axes around the wrapper center.|Map vertical travel to negative pitch and horizontal travel to yaw.|Project with CSS perspective and move the light origin.',
    'Use for product artwork. Keep the angle shallow around readable text.',
  ),
  entry(
    3,
    'Spotlight Border',
    'Hover',
    'CSS',
    1,
    [radius(110), color()],
    'Light the nearest edge of a panel.',
    'Subtract the inner box origin from the pointer.|Write the local position to a CSS variable.|Mask the radial light with an inset opaque surface.',
    'Use to group small panels. Large gradients increase paint cost.',
  ),
  entry(
    4,
    'Cursor Dot Grid',
    'Cursor|Backgrounds',
    'Canvas',
    2,
    [
      radius(95),
      amount(1.7),
      range('spacing', 'Spacing', 13, 8, 32, 1, 'Distance between neighboring dots in pixels.'),
      color('#eef1f3'),
    ],
    'Push a regular matrix of dots away from the pointer.',
    'Generate centered rows and columns.|Weight each offset by a Gaussian falloff.|Paint displaced circles on a transparent canvas.',
    'Use behind a title. Halving spacing roughly quadruples the dot count.',
  ),
  entry(
    8,
    'Scroll Text Reveal',
    'Scroll|Typography',
    'DOM',
    2,
    [
      progress(0.65),
      range('stagger', 'Stagger', 0.25, 0, 1, 0.05, 'Delay between lines in timeline units.'),
      color('#f2f2f0'),
    ],
    'Lift lines of type through individual masks.',
    'Place each line in a clipping wrapper.|Offset spans by their own height.|Scrub the staggered entrance against the inner scroll range.',
    'Best for short headings. Keep complete text in the DOM for screen readers.',
    true,
  ),
  entry(
    10,
    'Parallax Layers',
    'Scroll',
    'DOM',
    2,
    [progress(), amount()],
    'Separate the foreground and horizon using relative travel.',
    'Stack full-size SVG silhouettes.|Multiply each translation by the layer index.|Scrub all layers with the same linear timeline.',
    'Use for landscape headers. Extend the foreground beyond the viewport to prevent gaps.',
    true,
  ),
  entry(
    11,
    'Pinned Storytelling',
    'Scroll',
    'DOM',
    3,
    [progress(0.6), color()],
    'Hold the scene in place as its message changes.',
    'Use the local wrapper as the ScrollTrigger scroller.|Pin the visual and allocate two more heights of travel.|Sequence each line on a shared timeline.',
    'Use for a short sequence. Avoid nesting another scrolling region inside the pinned stage.',
    true,
  ),
  entry(
    13,
    'Wireframe Morph',
    '3D|Scroll',
    'WebGL',
    3,
    [progress(0), speed(0.6), amount(), color('#edf1f5')],
    'Unfold a twisted point cloud into a flat diagram.',
    'Sample the same number of points on both surfaces.|Rotate and displace in the vertex shader using pointer distance.|Mix positions by scroll progress and blend the point sprites.',
    'Use for large hero graphics. Reduce sample counts on mobile and keep the flat layout readable.',
  ),
  entry(
    14,
    'Interactive Cube Lattice',
    '3D',
    'WebGL',
    3,
    [speed(), amount(), color('#e3e8ee')],
    'Propagate a wave across a field of instanced columns.',
    'Create one box and a matrix per cell.|Measure each cell from the pointer and shift its height by a sine wave.|Upload the instance matrices once per frame.',
    'Use for depth studies. Reuse a single transform object to limit allocations.',
  ),
  entry(
    15,
    'Particle Field',
    '3D|Backgrounds',
    'WebGL',
    3,
    [speed(), amount(), color()],
    'Scatter a spherical shell of particles with a local force.',
    'Distribute seeds along a golden-angle spiral.|Offset a working buffer from the original positions.|Upload the buffer and rotate the cloud gently.',
    'Use for data motifs. Large CPU buffers can stall the render thread.',
  ),
  entry(
    18,
    'Noise Distortion',
    'Shaders',
    'WebGL',
    3,
    [speed(), amount(), ice],
    'Bend alternating bands through a moving noise field.',
    'Interpolate four random values per noise cell.|Add radial displacement around the pointer.|Sample a cosine stripe pattern at the warped UV.',
    'Use as an abstract backdrop. Fine stripes may alias on small displays.',
  ),
  entry(
    19,
    'Dither Field',
    'Shaders|Backgrounds',
    'WebGL',
    3,
    [
      speed(),
      range('intensity', 'Cell scale', 1, 0.4, 4, 0.1, 'Size of each ordered dither cell.'),
      ice,
    ],
    'Quantize a rolling wave with an ordered threshold matrix.',
    'Evaluate a wave around the pointer.|Build a four-by-four Bayer threshold from the pixel coordinate.|Compare luminance against that threshold and tint lit pixels.',
    'Use for print-like backgrounds. Small cells can shimmer at low resolution.',
  ),
]
