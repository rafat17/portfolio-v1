import { renderMonogram } from "./utilities/monogram";

// Browser tab icon: the loading screen's "RA" on a rounded dark badge
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return renderMonogram(size.width, 0.22);
}
