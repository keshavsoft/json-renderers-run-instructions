import data from "./items.json" with { type: "json" };

import spec from "https://keshavsoft.github.io/declarative-spec-base/json/v4/spec.json" with { type: "json" };

const targetHtmlId = "selectId";

const start = () => {
    try {
        const result = window.ks.jsonRenderers.runInstructions.render.renderFunc({
            instructionMainKey: "select",
            instructionSubKey: "optionsOnly",
            base: [],
            data: { data },
            showLog: true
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