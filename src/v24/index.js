import definitions from "declarative-definitions";
import specsOfBase from "declarative-spec-base";

import runInstructionsSteps from "json-renderers-run-instructions-steps";

import resolveOptionSteps from "./runOptions/index.js";
import registerGlobal from "./registerGlobal/index.js";

const startFunc = ({
    instructionMainKey,
    instructionSubKey,
    data,
    options,
    showLog = false
} = {}) => {
    const definition = definitions[instructionMainKey]?.[instructionSubKey];
    if (!definition) {
        throw new Error(`Definition not found: ${instructionMainKey}.${instructionSubKey}`);
    };

    if (showLog) console.log("[v24] json-renderers-run-instructions : ", instructionMainKey, instructionSubKey);

    const baseTemplate = specsOfBase[definition.baseFromSpec];

    if (baseTemplate === undefined) {
        throw new Error(`Base spec not found: ${definition.baseFromSpec}`);
    }

    const base = structuredClone(baseTemplate);
    const baseSteps = definition["instructions-type"] ?? [];
    const optionSteps = options ? resolveOptionSteps({ options }) : [];
    const instructions = [...baseSteps, ...optionSteps];

    if (showLog) console.log("[v23] instructions : ", instructions);

    return runInstructionsSteps({
        instructions,
        base,
        data,
        showLog
    });
};

export default startFunc;

registerGlobal(startFunc);
