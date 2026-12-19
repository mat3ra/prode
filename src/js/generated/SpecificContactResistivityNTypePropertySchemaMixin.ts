import type { InMemoryEntity } from "@mat3ra/code/dist/js/entity";
import type {
    BaseInMemoryEntitySchema,
    SpecificContactResistivityNTypePropertySchema,
} from "@mat3ra/esse/dist/js/types";

export type SpecificContactResistivityNTypePropertySchemaMixin = Omit<
    SpecificContactResistivityNTypePropertySchema,
    "_id" | "slug" | "systemName" | "schemaVersion"
>;

export type SpecificContactResistivityNTypePropertyInMemoryEntity = InMemoryEntity<
    BaseInMemoryEntitySchema & SpecificContactResistivityNTypePropertySchemaMixin
>;

export function specificContactResistivityNTypePropertySchemaMixin<T extends InMemoryEntity>(
    item: InMemoryEntity,
): asserts item is T & SpecificContactResistivityNTypePropertySchemaMixin {
    // @ts-expect-error
    const properties: InMemoryEntity<SpecificContactResistivityNTypePropertySchemaMixin> &
        SpecificContactResistivityNTypePropertySchemaMixin = {
        get name() {
            return this.requiredProp("name");
        },
        set name(value: SpecificContactResistivityNTypePropertySchema["name"]) {
            this.setProp("name", value);
        },
        get units() {
            return this.requiredProp("units");
        },
        set units(value: SpecificContactResistivityNTypePropertySchema["units"]) {
            this.setProp("units", value);
        },
        get value() {
            return this.requiredProp("value");
        },
        set value(value: SpecificContactResistivityNTypePropertySchema["value"]) {
            this.setProp("value", value);
        },
    };

    Object.defineProperties(item, Object.getOwnPropertyDescriptors(properties));
}
