import type { InMemoryEntity } from "@mat3ra/code/dist/js/entity";
import type {
    BaseInMemoryEntitySchema,
    SpecificContactResistivityPTypePropertySchema,
} from "@mat3ra/esse/dist/js/types";

export type SpecificContactResistivityPTypePropertySchemaMixin = Omit<
    SpecificContactResistivityPTypePropertySchema,
    "_id" | "slug" | "systemName" | "schemaVersion"
>;

export type SpecificContactResistivityPTypePropertyInMemoryEntity = InMemoryEntity<
    BaseInMemoryEntitySchema & SpecificContactResistivityPTypePropertySchemaMixin
>;

export function specificContactResistivityPTypePropertySchemaMixin<T extends InMemoryEntity>(
    item: InMemoryEntity,
): asserts item is T & SpecificContactResistivityPTypePropertySchemaMixin {
    // @ts-expect-error
    const properties: InMemoryEntity<SpecificContactResistivityPTypePropertySchemaMixin> &
        SpecificContactResistivityPTypePropertySchemaMixin = {
        get name() {
            return this.requiredProp("name");
        },
        set name(value: SpecificContactResistivityPTypePropertySchema["name"]) {
            this.setProp("name", value);
        },
        get units() {
            return this.requiredProp("units");
        },
        set units(value: SpecificContactResistivityPTypePropertySchema["units"]) {
            this.setProp("units", value);
        },
        get value() {
            return this.requiredProp("value");
        },
        set value(value: SpecificContactResistivityPTypePropertySchema["value"]) {
            this.setProp("value", value);
        },
    };

    Object.defineProperties(item, Object.getOwnPropertyDescriptors(properties));
}
