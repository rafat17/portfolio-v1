// Intentionally empty. Having a loading boundary lets Next.js send the root layout,
// including the intro SplashScreen, right away instead of waiting for the page's
// Sanity data; the splash covers the screen while the page streams in.
export default function Loading() {
  return null;
}
