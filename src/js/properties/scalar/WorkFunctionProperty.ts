import type { Constructor } from "@mat3ra/code/dist/js/utils/types";
import type { WorkFunctionPropertySchema } from "@mat3ra/esse/dist/js/types";

import {
    WorkFunctionPropertySchemaMixin,
    workFunctionPropertySchemaMixin,
} from "../../generated/WorkFunctionPropertySchemaMixin";
import Property from "../../Property";
import { PropertyName, PropertyType } from "../../settings";

type Schema = WorkFunctionPropertySchema;

type Base = typeof Property<Schema> & Constructor<WorkFunctionPropertySchemaMixin>;

export default class WorkFunctionProperty extends (Property as Base) implements Schema {
    static readonly isRefined = true;

    static readonly propertyName = PropertyName.work_function;

    static readonly propertyType = PropertyType.scalar;

    constructor(config: Omit<Schema, "name">) {
        super({ ...config, name: WorkFunctionProperty.propertyName });
    }
}

workFunctionPropertySchemaMixin(WorkFunctionProperty.prototype);
