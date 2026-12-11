// theme-test.html: every themed state of the editor (the 3D frame view, the Frames tree, the Selected Frame panel with
// a joint, the hints and toolbars, the error state) with the backend's sample robot, for screenshots in every skin.
// ?section=<name> shows one section full-page (the screenshot tool captures one screen); no section stacks them all.
import { SECTION, SECTIONS } from "./stubs.ts"

import { createRoot } from "react-dom/client"
import { type ReactNode, useEffect, useState } from "react"
import { AppProvider, memorySource } from "dimos-react"
import { App } from "../App.tsx"

/** html[data-theme-test-ready] once the section is drawn: the model's frames listed, or the error shown */
function markReadyWhenDrawn() {
    const drawn = () =>
        /frames \([1-9]/i.test(document.body.innerText) ||
        document.querySelector('[data-testid="onboard-model-error"]')
    const poll = () => (drawn() ? (document.documentElement.dataset.themeTestReady = "1") : requestAnimationFrame(poll))
    requestAnimationFrame(poll)
}

/** The 3D labels are drawn on a canvas once, in IBM Plex Mono: draw them after the font is loaded, so they never
 * come out in the fallback font (the app itself can draw them before the font arrives) */
function FontsFirst({ children }: { children: ReactNode }) {
    const [loaded, setLoaded] = useState(false)
    useEffect(() => {
        document.fonts.load('32px "IBM Plex Mono"').then(() => document.fonts.ready).finally(() => setLoaded(true))
    }, [])
    return loaded ? children : null
}

const root = createRoot(document.getElementById("root")!)
if (SECTION) {
    root.render(
        <AppProvider url={false} source={memorySource()}>
            <FontsFirst>
                <App />
            </FontsFirst>
        </AppProvider>,
    )
    markReadyWhenDrawn()
} else {
    // every section, one screen each, in its own frame
    const skin = document.documentElement.dataset.skin ?? "portal"
    root.render(
        <div className="theme-test-index">
            {Object.keys(SECTIONS).map((name) => (
                <section key={name}>
                    <h2>{name}</h2>
                    <iframe
                        title={name}
                        src={`?section=${name}&skin=${encodeURIComponent(skin)}`}
                    />
                </section>
            ))}
        </div>,
    )
}
