import { renderMonogram } from "./utilities/monogram";

// Home-screen icon on iPhone and iPad; iOS rounds the corners itself
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return renderMonogram(size.width, 0);
}
