import menuData from "./items.json" with { type: "json" };
import "../../../../docs/dist/v22/min.js";

const start = () => {
    try {
        const renderFunc = window.ks.jsonRenderers.runInstructions.render.renderFunc;

        // 1. Simple Navigation Menu
        const specSimple = renderFunc({
            instructionMainKey: "menu",
            instructionSubKey: "bs5",
            data: { items: menuData.bs5 }
        });

        window.ks.jsonToDom.appendToDom({
            jsonSpec: specSimple,
            targetHtmlId: "menu-simple-container",
            document
        });
        console.log("AAAAAAAAAA : ", menuData.bs5.items);

    } catch (err) {
        console.error("Error rendering menu:", err);
    }
};

window.addEventListener("DOMContentLoaded", start);

