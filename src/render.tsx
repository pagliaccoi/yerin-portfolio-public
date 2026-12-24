import { renderToString } from "react-dom/server";
import { App, pages } from "./App";
export function renderPages() {
  return pages.map((page) => ({
    path: page.path,
    html: "<!doctype html>\n" + renderToString(<App page={page} />) + "\n",
  }));
}
