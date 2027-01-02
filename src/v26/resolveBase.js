import specsOfBase from "declarative-spec-base";

const startFunc = (definition) => {
    if (!definition.baseFromSpec) {
        return [];
    }

    const baseTemplate = specsOfBase[definition.baseFromSpec];
    if (baseTemplate === undefined) {
        throw new Error(`Base spec not found: ${definition.baseFromSpec}`);
    }

    return structuredClone(baseTemplate);
};

export default startFunc;