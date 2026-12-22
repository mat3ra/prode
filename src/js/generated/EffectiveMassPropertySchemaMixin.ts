import type { InMemoryEntity } from "@mat3ra/code/dist/js/entity";
import type {
    BaseInMemoryEntitySchema,
    EffectiveMassPropertySchema,
} from "@mat3ra/esse/dist/js/types";

export type EffectiveMassPropertySchemaMixin = Omit<
    EffectiveMassPropertySchema,
    "_id" | "slug" | "systemName" | "schemaVersion"
>;

export type EffectiveMassPropertyInMemoryEntity = InMemoryEntity<
    BaseInMemoryEntitySchema & EffectiveMassPropertySchemaMixin
>;

export function effectiveMassPropertySchemaMixin<T extends InMemoryEntity>(
    item: InMemoryEntity,
): asserts item is T & EffectiveMassPropertySchemaMixin {
    // @ts-expect-error
    const properties: InMemoryEntity<EffectiveMassPropertySchemaMixin> &
        EffectiveMassPropertySchemaMixin = {
        get name() {
            return this.requiredProp("name");
        },
        set name(value: EffectiveMassPropertySchema["name"]) {
            this.setProp("name", value);
        },
        get values() {
            return this.requiredProp("values");
        },
        set values(value: EffectiveMassPropertySchema["values"]) {
            this.setProp("values", value);
        },
    };

    Object.defineProperties(item, Object.getOwnPropertyDescriptors(properties));
}
