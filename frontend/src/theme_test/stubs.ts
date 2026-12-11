// theme-test.html runs with no backend or network: fetch and WebSocket are answered here, per section, the same way
// every time. Imported first by main.tsx, so every module after it sees the stubs.
import type { Model } from "../model.ts"
import { FILES, SAMPLE } from "./fixtures.ts"

const withJoint = (name: string, value: number) =>
    SAMPLE.jointList.map((
        joint,
    ) => (joint.name === name ? { ...joint, value } : joint))

/** each section: the model GET api/model answers (null: the backend fails) */
export const SECTIONS: Record<string, { model: Model | null }> = {
    // the sample robot as it opens: nothing selected, the sample hint
    editor: { model: SAMPLE },
    // a leg's upper link selected (its revolute joint's axis, limits and value; neighbors highlighted), unsaved, undo on
    selected: {
        model: {
            ...SAMPLE,
            selected: "front_left_upper",
            unsavedChanges: true,
            canUndo: true,
            jointList: withJoint("front_left_upper_pitch", 0.6),
        },
    },
    // the root selected: no joint, so the origin rows are disabled
    "root-selected": { model: { ...SAMPLE, selected: SAMPLE.root } },
    // the backend fails: the warn EmptyState over the empty scene
    error: { model: null },
}

const name = new URLSearchParams(location.search).get("section")
export const SECTION = name && SECTIONS[name] ? name : null

const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
        status,
        headers: { "content-type": "application/json" },
    })

function answer(method: string, path: string): Response {
    const model = SECTIONS[SECTION ?? "editor"].model
    if (path === "api/model") {
        return model ? json(model) : json({ error: "the URDF couldn't be read (theme test sample)" }, 500)
    }
    if (path === "api/files") {
        return json({
            dir: "/home/robot/.local/share/dim/urdf_saves",
            files: FILES,
        })
    }
    return method === "GET" ? json({ error: "not in the theme test's stubs" }, 404) : json({})
}

const realFetch = globalThis.fetch
globalThis.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(
        input instanceof Request ? input.url : String(input),
        location.href,
    )
    const method = (init?.method ?? (input instanceof Request ? input.method : "GET"))
        .toUpperCase()
    // the page's own built files and Desktop's theme still load; nothing else leaves the page
    if (
        url.origin === location.origin && !/\/(api|gateways)\//.test(url.pathname)
    ) {
        return realFetch(input, init)
    }
    return Promise.resolve(
        answer(method, url.pathname.replace(/^.*?\/(api|gateways)\//, "$1/")),
    )
}

/** every socket (the zenoh-gateway): stays connecting, quietly */
globalThis.WebSocket = class extends EventTarget {
    static CONNECTING = 0
    static OPEN = 1
    static CLOSING = 2
    static CLOSED = 3
    readyState = 0
    binaryType = "arraybuffer"
    onopen = null
    onclose = null
    onmessage = null
    onerror = null
    constructor(readonly url: string | URL) {
        super()
    }
    send() {}
    close() {
        this.readyState = 3
    }
} as unknown as typeof WebSocket
