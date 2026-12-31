import type { InMemoryEntity } from "@mat3ra/code/dist/js/entity";
import type { AnyObject } from "@mat3ra/esse/dist/js/esse/types";
import type { MetaPropertyHolderSchema } from "@mat3ra/esse/dist/js/types";

import {
    type MetaPropertyHolderSchemaMixin,
    metaPropertyHolderSchemaMixin,
} from "../../generated/MetaPropertyHolderSchemaMixin";
import type PseudopotentialMetaProperty from "../../meta_properties/PseudopotentialMetaProperty";
import PropertyFactory from "../../PropertyFactory";

export interface MetaPropertySchemaJSON extends MetaPropertyHolderSchema, AnyObject {}

export type MetaPropertyHolderMixin = {
    property: PseudopotentialMetaProperty;
} & MetaPropertyHolderSchemaMixin;

export type MetaPropertyInMemoryEntity = InMemoryEntity & MetaPropertyHolderMixin;

export function metaPropertyHolderMixin(item: InMemoryEntity) {
    const properties = {
        get property(): PseudopotentialMetaProperty {
            return PropertyFactory.createMetaProperty(this.data) as PseudopotentialMetaProperty;
        },
    } as InMemoryEntity & MetaPropertyHolderMixin;

    Object.defineProperties(item, Object.getOwnPropertyDescriptors(properties));

    metaPropertyHolderSchemaMixin(item);
}
