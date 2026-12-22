import effectiveMassExample from "@mat3ra/esse/dist/js/example/properties_directory/non_scalar/effective_mass.json";
import type { EffectiveMassPropertySchema } from "@mat3ra/esse/dist/js/types";
import { expect } from "chai";

import EffectiveMassProperty from "../../../src/js/properties/array-of-objects/EffectiveMassProperty";
import { PropertyName, PropertyType } from "../../../src/js/settings";

const EFFECTIVE_MASS_EXAMPLE = effectiveMassExample as EffectiveMassPropertySchema;
const EFFECTIVE_MASS_VALUES = EFFECTIVE_MASS_EXAMPLE.values;

describe("EffectiveMassProperty", () => {
    it("should create a effective mass property with correct constructor, propertyType, propertyName, and values", () => {
        const config: Omit<EffectiveMassPropertySchema, "name"> = {
            values: EFFECTIVE_MASS_VALUES,
        };

        const effectiveMassProperty = new EffectiveMassProperty(config);

        expect(effectiveMassProperty).to.be.instanceOf(EffectiveMassProperty);
        expect(EffectiveMassProperty.propertyType).equal(PropertyType.array_of_objects);
        expect(EffectiveMassProperty.propertyName).equal(PropertyName.effective_mass);
        expect(effectiveMassProperty.values).to.deep.equal(EFFECTIVE_MASS_VALUES);
    });
});
