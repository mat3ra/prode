import type { InMemoryEntity } from "@mat3ra/code/dist/js/entity";
import type {
    BaseInMemoryEntitySchema,
    WorkFunctionPropertySchema,
} from "@mat3ra/esse/dist/js/types";

export type WorkFunctionPropertySchemaMixin = Omit<
    WorkFunctionPropertySchema,
    "_id" | "slug" | "systemName" | "schemaVersion"
>;

export type WorkFunctionPropertyInMemoryEntity = InMemoryEntity<
    BaseInMemoryEntitySchema & WorkFunctionPropertySchemaMixin
>;

export function workFunctionPropertySchemaMixin<T extends InMemoryEntity>(
    item: InMemoryEntity,
): asserts item is T & WorkFunctionPropertySchemaMixin {
    // @ts-expect-error
    const properties: InMemoryEntity<WorkFunctionPropertySchemaMixin> &
        WorkFunctionPropertySchemaMixin = {
        get name() {
            return this.requiredProp("name");
        },
        set name(value: WorkFunctionPropertySchema["name"]) {
            this.setProp("name", value);
        },
        get units() {
            return this.requiredProp("units");
        },
        set units(value: WorkFunctionPropertySchema["units"]) {
            this.setProp("units", value);
        },
        get value() {
            return this.requiredProp("value");
        },
        set value(value: WorkFunctionPropertySchema["value"]) {
            this.setProp("value", value);
        },
    };

    Object.defineProperties(item, Object.getOwnPropertyDescriptors(properties));
}
