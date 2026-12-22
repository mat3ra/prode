import type { Constructor } from "@mat3ra/code/dist/js/utils/types";
import type { SpecificContactResistivityNTypePropertySchema } from "@mat3ra/esse/dist/js/types";

import {
    SpecificContactResistivityNTypePropertySchemaMixin,
    specificContactResistivityNTypePropertySchemaMixin,
} from "../../generated/SpecificContactResistivityNTypePropertySchemaMixin";
import Property from "../../Property";
import { PropertyName, PropertyType } from "../../settings";

type Schema = SpecificContactResistivityNTypePropertySchema;

type Base = typeof Property<Schema> &
    Constructor<SpecificContactResistivityNTypePropertySchemaMixin>;

class SpecificContactResistivityNTypeProperty extends (Property as Base) implements Schema {
    static readonly isRefined = true;

    static readonly propertyName = PropertyName.specific_contact_resistivity_n;

    static readonly propertyType = PropertyType.scalar;

    constructor(config: Omit<Schema, "name">) {
        super({ ...config, name: SpecificContactResistivityNTypeProperty.propertyName });
    }
}

specificContactResistivityNTypePropertySchemaMixin(
    SpecificContactResistivityNTypeProperty.prototype,
);

export default SpecificContactResistivityNTypeProperty;
