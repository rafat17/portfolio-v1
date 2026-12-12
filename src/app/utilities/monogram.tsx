import { ImageResponse } from "next/og";

// The "RA" monogram from the loading screen, drawn as an image for the browser tab
// (icon.tsx) and the iOS home screen (apple-icon.tsx): Inter Bold with the same
// tight letter spacing, light letters on a dark badge so it reads on light and dark
// tab bars alike.

const LETTERS = "RA";
const BADGE = "#22110F"; // the site's dark text colour
const INK = "#FBF7F5"; // the site's light background colour

// Fetches just the two glyphs of Inter Bold from Google Fonts. Runs when the icon is
// built; if it fails, the icon still renders in the image library's built-in font.
const loadInterBold = async () => {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Inter:wght@700&text=${LETTERS}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return undefined;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return undefined;
  }
};

export const renderMonogram = async (
  size: number,
  // Corner rounding as a share of the size; 0 for a square (iOS rounds it itself)
  radius: number
) => {
  const interBold = await loadInterBold();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BADGE,
          borderRadius: size * radius,
          color: INK,
          fontFamily: "Inter",
          fontWeight: 700,
          fontSize: size * 0.5,
          // The loading screen's -3px at 76px
          letterSpacing: size * 0.5 * (-3 / 76),
          // Optical centring: caps sit slightly high in their line box
          paddingTop: size * 0.02,
        }}
      >
        {LETTERS}
      </div>
    ),
    {
      width: size,
      height: size,
      fonts: interBold
        ? [{ name: "Inter", data: interBold, weight: 700, style: "normal" }]
        : undefined,
    }
  );
};
