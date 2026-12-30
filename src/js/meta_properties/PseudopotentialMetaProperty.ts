import type { FileDataItem as Schema } from "@mat3ra/esse/dist/js/types";
import uniqBy from "lodash/uniqBy";

import {
    type PseudopotentialMetaPropertySchemaMixin,
    pseudopotentialMetaPropertySchemaMixin,
} from "../generated/PseudopotentialMetaPropertySchemaMixin";
import MetaProperty from "../MetaProperty";
import { PropertyName, PropertyType } from "../settings";

type RawDataObject = {
    path: string;
};

type SuggestedCutoffs = NonNullable<Schema["cutoffs"]>;

/** Plane-wave expansion a cutoff applies to: "wavefunction" or "density". */
export type CutoffEntity = keyof SuggestedCutoffs;

/** Accuracy level of a suggested cutoff: "standard", "high" or "low". */
export type CutoffAccuracyLevel = NonNullable<
    SuggestedCutoffs["wavefunction"]
>[number]["accuracy_level"];

enum CompatibleExchangeCorrelationKey {
    hse06 = "hse06",
}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface PseudopotentialMetaProperty extends PseudopotentialMetaPropertySchemaMixin {}

export type ExchangeCorrelation = {
    functional?: string;
    approximation: string;
};

// TODO: move to esse schema
export type PseudopotentialFilter = {
    searchText?: string;
    appName?: string;
    type?: string;
    exchangeCorrelation?: ExchangeCorrelation;
    elements?: string[];
};

class PseudopotentialMetaProperty extends MetaProperty<Schema> implements Schema {
    static readonly propertyName = PropertyName.pseudopotential;

    static readonly propertyType = PropertyType.non_scalar;

    static readonly compatibleExchangeCorrelation = {
        hse06: ["pbe", "hse06"],
    };

    /**
     * Density cutoff as a multiple of the wavefunction cutoff, by pseudopotential type, used when a
     * pseudopotential suggests no density cutoff: ultrasoft ones need a harder augmentation charge.
     */
    static readonly densityToWavefunctionCutoffRatio: Partial<Record<Schema["type"], number>> = {
        us: 8,
    };

    static readonly defaultDensityToWavefunctionCutoffRatio = 4;

    readonly name = PropertyName.pseudopotential;

    constructor(config: Omit<Schema, "name">) {
        super({ ...config, name: PseudopotentialMetaProperty.propertyName });
    }

    get isCustom() {
        return this.source === "user";
    }

    /**
     * Cutoff the pseudopotential suggests for one plane-wave expansion at an accuracy level, in Ry;
     * 0 when it suggests none.
     */
    getSuggestedCutoff(
        cutoffEntity: CutoffEntity,
        accuracyLevel: CutoffAccuracyLevel = "standard",
    ): number {
        const cutoffs = this.cutoffs?.[cutoffEntity] || [];
        return cutoffs.find((cutoff) => cutoff.accuracy_level === accuracyLevel)?.value ?? 0;
    }

    /**
     * Suggested density cutoff in Ry, derived from the suggested wavefunction cutoff when the
     * pseudopotential suggests no density cutoff; 0 when it suggests neither.
     */
    getSuggestedDensityCutoff(accuracyLevel: CutoffAccuracyLevel = "standard"): number {
        const densityCutoff = this.getSuggestedCutoff("density", accuracyLevel);
        if (densityCutoff > 0) {
            return densityCutoff;
        }
        const ratio =
            PseudopotentialMetaProperty.densityToWavefunctionCutoffRatio[this.type] ??
            PseudopotentialMetaProperty.defaultDensityToWavefunctionCutoffRatio;
        return this.getSuggestedCutoff("wavefunction", accuracyLevel) * ratio;
    }

    /**
     * @summary Attempts filtering raw data by search text, split by "," into multiple regular expressions,
     *           splitting to multiple regexps allows to control the order of filtered items
     *           if raw data is not empty but filtered data is, returns first element of raw data (assumed to be default)
     * @note Filters by path!
     */
    static safelyFilterRawDataBySearchText(
        rawData: PseudopotentialMetaProperty[],
        searchText: string,
        separator = ",",
    ) {
        if (!searchText) return rawData;
        const filteredData: PseudopotentialMetaProperty[] = [];
        searchText.split(separator).forEach((txt) => {
            const text = txt.trim(); // remove whitespace and do nothing if empty string
            if (!text) return;
            try {
                const regexp = new RegExp(text);
                const filteredData_ = rawData.filter((el) => el.path.match(regexp));
                filteredData.push(...filteredData_);
            } catch (e: unknown) {
                if (e instanceof Error) {
                    console.error(e.message);
                }
            }
        });
        return filteredData.length ? filteredData : rawData.splice(0, 1);
    }

    static isCompatibleWithOther(
        functional: string,
    ): functional is CompatibleExchangeCorrelationKey {
        return Object.keys(this.compatibleExchangeCorrelation).includes(functional);
    }

    /**
     * @summary Exclusive filter of raw data by all fields of the passed object
     */
    static filterRawDataByExchangeCorrelation(
        rawData: PseudopotentialMetaProperty[],
        exchangeCorrelation: ExchangeCorrelation,
    ) {
        const { functional } = exchangeCorrelation;

        return rawData.filter((item) => {
            return functional && this.isCompatibleWithOther(functional)
                ? this.compatibleExchangeCorrelation[functional].includes(
                      item.exchangeCorrelation?.functional || "",
                  )
                : functional === item.exchangeCorrelation?.functional;
        });
    }

    // filter unique (assuming that path is always unique)
    static filterUnique(array: PseudopotentialMetaProperty[]) {
        return uniqBy(array, (item) => item.path);
    }

    // filter unique by apps (assuming that path is always unique)
    static filterUniqueByAppName(array: PseudopotentialMetaProperty[], appName: string) {
        return PseudopotentialMetaProperty.filterUnique(this.filterByAppName(array, appName));
    }

    static filterRawDataByPath(rawData: RawDataObject[], pseudoPath = "") {
        const regexp = new RegExp(pseudoPath);
        return rawData.filter((el) => el.path.match(regexp));
    }

    static filterByAppName(pseudos: PseudopotentialMetaProperty[], appName: string) {
        return pseudos.filter((pseudo) => pseudo.apps.includes(appName));
    }

    static filterByElements(pseudos: PseudopotentialMetaProperty[], elements: string[]) {
        return pseudos.filter((pseudo) => elements.includes(pseudo.element));
    }

    /** Apply several filters at once.
     * @example
     * // filter object
     * {
     *     exchangeCorrelation: {
     *         approximation: "gga",
     *         functional: "pbe"
     *     },
     *     searchText: "gbrv",
     *     appName: "vasp",
     *     elements: ["Si", "Ne", "Fe"],
     * }
     */
    static applyPseudoFilters(
        pseudos: PseudopotentialMetaProperty[],
        pseudoFilter: PseudopotentialFilter,
    ) {
        let filteredPseudos = [...pseudos];

        Object.entries(pseudoFilter).forEach(([fKey, fValue]) => {
            if (typeof fValue === "string") {
                if (fKey === "searchText") {
                    filteredPseudos = this.safelyFilterRawDataBySearchText(filteredPseudos, fValue);
                } else if (fKey === "appName") {
                    filteredPseudos = this.filterByAppName(filteredPseudos, fValue);
                } else if (fKey === "type") {
                    filteredPseudos = this.filterByType(filteredPseudos, fValue);
                }
            } else if (
                typeof fValue === "object" &&
                "functional" in fValue &&
                "approximation" in fValue
            ) {
                filteredPseudos = this.filterRawDataByExchangeCorrelation(filteredPseudos, fValue);
            } else if (Array.isArray(fValue)) {
                filteredPseudos = this.filterByElements(filteredPseudos, fValue);
            } else {
                throw new Error(`Invalid filter value: ${fValue}`);
            }
        });

        return filteredPseudos;
    }

    /**
     * Sorts pseudos by the given pattern.
     * NOTE: This is currently used to prioritize gbrv pseudopotentials over norm-conserving ones for QE.
     */
    static sortPseudosByPattern(pseudos: PseudopotentialMetaProperty[], pattern = "/gbrv/") {
        return pseudos.concat([]).sort((a, b) => {
            return (b.path.includes(pattern) ? 1 : 0) - (a.path.includes(pattern) ? 1 : 0);
        });
    }

    /**
     * Prioritizes pseudos with 'default' and the given pseudopotential version (e.g. '5.4') in
     * path (VASP). Without a version nothing is prioritized.
     */
    static sortByPathVASP(pseudos: PseudopotentialMetaProperty[], version?: string) {
        if (!version) {
            return pseudos.concat([]);
        }
        return pseudos.concat([]).sort((a, b) => {
            if (a.path.includes("default") && a.path.includes(version)) {
                return -1;
            }
            if (b.path.includes("default") && b.path.includes(version)) {
                return 1;
            }
            return 0;
        });
    }

    static sortByPathApplicationSpecific(
        pseudos: PseudopotentialMetaProperty[],
        appName?: string,
        pseudopotentialVersion?: string,
    ) {
        if (appName === "vasp") {
            return this.sortByPathVASP(pseudos, pseudopotentialVersion);
        }
        return pseudos;
    }

    static filterByType(pseudos: PseudopotentialMetaProperty[], pseudoType?: string) {
        if (pseudoType === undefined || pseudoType === "any") return pseudos;
        return pseudos.filter((pseudo) => pseudo.type.includes(pseudoType));
    }
}

pseudopotentialMetaPropertySchemaMixin(PseudopotentialMetaProperty.prototype);

export default PseudopotentialMetaProperty;
