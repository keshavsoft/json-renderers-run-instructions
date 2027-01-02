import columns from "./columns.json" with { type: "json" };
import data from "./data.json" with { type: "json" };
import "../../../docs/dist/v26/min.js";

const start = () => {
    try {
        const spec = window.ks.jsonRenderers.runInstructions.render.renderFunc({
            instructionMainKey: "form",
            instructionSubKey: "simpleWithForm",
            data: { columns, data },
            showLog: false
        });

        console.log("table.bodyOnlyNoBase spec:", spec);

        window.ks.jsonToDom.appendToDom({
            jsonSpec: spec,
            targetHtmlId: "formContainerId",
            appendPosition: "replace",
            showLog: false
        });
    } catch (err) {
        console.error("Error in table.bodyOnlyNoBase:", err);
    }
};

start();
