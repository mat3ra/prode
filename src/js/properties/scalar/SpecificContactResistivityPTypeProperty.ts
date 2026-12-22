import type { Constructor } from "@mat3ra/code/dist/js/utils/types";
import type { SpecificContactResistivityPTypePropertySchema } from "@mat3ra/esse/dist/js/types";

import {
    SpecificContactResistivityPTypePropertySchemaMixin,
    specificContactResistivityPTypePropertySchemaMixin,
} from "../../generated/SpecificContactResistivityPTypePropertySchemaMixin";
import Property from "../../Property";
import { PropertyName, PropertyType } from "../../settings";

type Schema = SpecificContactResistivityPTypePropertySchema;

type Base = typeof Property<Schema> &
    Constructor<SpecificContactResistivityPTypePropertySchemaMixin>;

class SpecificContactResistivityPTypeProperty extends (Property as Base) implements Schema {
    static readonly isRefined = true;

    static readonly propertyName = PropertyName.specific_contact_resistivity_p;

    static readonly propertyType = PropertyType.scalar;

    constructor(config: Omit<Schema, "name">) {
        super({ ...config, name: SpecificContactResistivityPTypeProperty.propertyName });
    }
}

specificContactResistivityPTypePropertySchemaMixin(
    SpecificContactResistivityPTypeProperty.prototype,
);

export default SpecificContactResistivityPTypeProperty;
