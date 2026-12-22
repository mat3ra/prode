import type { Constructor } from "@mat3ra/code/dist/js/utils/types";
import type { EffectiveMassPropertySchema } from "@mat3ra/esse/dist/js/types";

import {
    EffectiveMassPropertySchemaMixin,
    effectiveMassPropertySchemaMixin,
} from "../../generated/EffectiveMassPropertySchemaMixin";
import Property from "../../Property";
import { PropertyName, PropertyType } from "../../settings";

type Schema = EffectiveMassPropertySchema;

type Base = typeof Property<Schema> & Constructor<EffectiveMassPropertySchemaMixin>;

const PropertyBase = Property as Base;

export default class EffectiveMassProperty extends PropertyBase implements Schema {
    static readonly propertyType = PropertyType.array_of_objects;

    static readonly propertyName = PropertyName.effective_mass;

    constructor(config: Omit<Schema, "name">) {
        super({ ...config, name: EffectiveMassProperty.propertyName });
    }
}

effectiveMassPropertySchemaMixin(EffectiveMassProperty.prototype);
