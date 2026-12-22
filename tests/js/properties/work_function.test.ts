/* eslint-disable no-unused-expressions */
import type { WorkFunctionPropertySchema } from "@mat3ra/esse/dist/js/types";
import { expect } from "chai";

import WorkFunctionProperty from "../../../src/js/properties/scalar/WorkFunctionProperty";
import { PropertyName, PropertyType } from "../../../src/js/settings";

describe("WorkFunctionProperty", () => {
    it("should create a work function property with correct constructor, propertyType, propertyName, and isRefined", () => {
        const config: Omit<WorkFunctionPropertySchema, "name"> = {
            value: 4.02,
            units: "eV",
        };

        const workFunctionProperty = new WorkFunctionProperty(config);

        expect(workFunctionProperty).to.be.instanceOf(WorkFunctionProperty);
        expect(WorkFunctionProperty.propertyType).equal(PropertyType.scalar);
        expect(WorkFunctionProperty.propertyName).equal(PropertyName.work_function);
        expect(WorkFunctionProperty.isRefined).to.be.true;
    });
});
