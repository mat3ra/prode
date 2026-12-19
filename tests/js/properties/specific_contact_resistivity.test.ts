/* eslint-disable no-unused-expressions */
import { expect } from "chai";

import SpecificContactResistivityNTypeProperty from "../../../src/js/properties/scalar/SpecificContactResistivityNTypeProperty";
import SpecificContactResistivityPTypeProperty from "../../../src/js/properties/scalar/SpecificContactResistivityPTypeProperty";
import PropertyFactory from "../../../src/js/PropertyFactory";
import { PropertyName, PropertyType } from "../../../src/js/settings";

const P_TYPE_VALUE = 1272000000;
const N_TYPE_VALUE = 11.61;
const UNITS = "ohm*cm^2";

const CASES = [
    {
        PropertyClass: SpecificContactResistivityPTypeProperty,
        name: PropertyName.specific_contact_resistivity_p,
        value: P_TYPE_VALUE,
    },
    {
        PropertyClass: SpecificContactResistivityNTypeProperty,
        name: PropertyName.specific_contact_resistivity_n,
        value: N_TYPE_VALUE,
    },
];

describe("SpecificContactResistivityProperty", () => {
    CASES.forEach(({ PropertyClass, name, value }) => {
        it(`should create ${name} with correct constructor, propertyType, propertyName, and isRefined`, () => {
            const property = new PropertyClass({ value, units: UNITS });

            expect(property).to.be.instanceOf(PropertyClass);
            expect(PropertyClass.propertyType).equal(PropertyType.scalar);
            expect(PropertyClass.propertyName).equal(name);
            expect(PropertyClass.isRefined).to.be.true;
            expect(property.value).to.equal(value);
        });

        it(`should be created by PropertyFactory from ${name}`, () => {
            const property = PropertyFactory.createProperty({ name, value, units: UNITS } as never);

            expect(property).to.be.instanceOf(PropertyClass);
        });
    });
});
