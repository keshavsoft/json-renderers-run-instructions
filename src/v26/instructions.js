import resolveOptionSteps from "./runOptions/index.js";

const startFunc = (definition, options) => {
    const baseSteps = definition["instructions-type"] ?? [];
    const optionSteps = options ? resolveOptionSteps({ options }) : [];
    const instructions = [...baseSteps, ...optionSteps];

    return instructions;
};

export default startFunc;