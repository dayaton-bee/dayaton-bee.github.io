import { h, render } from "preact";

import { App } from "./App";

import "./styles/index.scss";

// Wait for font to load before rendering
// Canvas text needs the font ready before first draw
document.fonts
  .load('700 40px "Maple Mono"')
  .catch((error) => console.error("Failed to load font.", error))
  .then(() => {
    render(<App />, document.body);
  });
