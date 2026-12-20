import items from "./items.json" with { type: "json" };

const targetHtmlId = "navBarId";

const start = () => {
    try {
        const result = window.ks.jsonRenderers.runInstructions.render.renderFunc({
            instructionMainKey: "menu",
            instructionSubKey: "bs5Responsive",
            base: [],
            data: { items },
            showLog: false
        });
        console.log("result : ", result);

        window.ks.jsonToDom.appendToDom({
            jsonSpec: result,
            targetHtmlId, appendPosition: "replace", showLog: false
        });
    } catch (err) {
        console.error("V7 Table error:", err);
        const container = document.getElementById(targetHtmlId);
        if (container) {
            container.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
        }
    }
};

start();