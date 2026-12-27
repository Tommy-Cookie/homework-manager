/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 */

import "./index.css";
import "./myui.css";

import { LocaleProvider } from "./locale/context";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WindowIds } from "./main";

import App from "./app/App";
import Open from "./open/Open";
import New from "./new/New";

const params = new URLSearchParams(window.location.search);
const windowId: WindowIds = (params.get("win") as WindowIds) ?? "main";

function Root() {
    switch (windowId) {
        case "main":
            return <App />;
        case "open":
            const serial = params.get("serial") || "";
            return <Open serial={serial} />;
        case "new":
            return <New edit={false} />;
        case "edit":
            const serial2 = params.get("serial") || "";
            return <New edit={true} serial={serial2} />;
        case "settings":
            return <center>wip</center>;
        default:
            return <></>;
    }
}

const root = createRoot(document.querySelector("#root")!);
root.render(
    <StrictMode>
        <LocaleProvider lang="zh">
            <Root />
        </LocaleProvider>
    </StrictMode>
);
