import definitions from "declarative-definitions";
import resolveBase from "./resolveBase.js";
import getInstructions from "./instructions.js";

import runInstructionsSteps from "json-renderers-run-instructions-steps";

import registerGlobal from "./registerGlobal/index.js";

const startFunc = ({
    instructionMainKey,
    instructionSubKey,
    data,
    options,
    showLog = false
} = {}) => {
    const definition = definitions[instructionMainKey]?.[instructionSubKey];

    const base = resolveBase(definition);
    const instructions = getInstructions(definition, options);

    return runInstructionsSteps({
        instructions,
        base,
        data,
        showLog
    });
};

export default startFunc;

registerGlobal(startFunc);