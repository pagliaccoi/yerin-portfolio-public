import { hydrateRoot } from "react-dom/client";
import { App, pages } from "./App";
const page = pages.find((entry) => entry.id === document.body.dataset.page);
if (page) hydrateRoot(document, <App page={page} />);
