import { renderToStaticMarkup } from "react-dom/server";

import App from "./components/App";
import { llmsText } from "./llms";
import { structuredData } from "./structuredData";

/** Everything the build writes to disk. The page ships as plain HTML with no JavaScript. */
export function render() {
    return {
        body: renderToStaticMarkup(<App />),
        jsonLd: JSON.stringify(structuredData()).replaceAll("<", "\\u003c"),
        llms: llmsText()
    };
}
