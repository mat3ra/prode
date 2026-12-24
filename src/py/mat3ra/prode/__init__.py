from enum import Enum
from types import SimpleNamespace
from typing import List

from mat3ra.esse.models.properties_directory.enum_options import (
    ScalarPropertyEnum,
    NonScalarPropertyEnum,
    TensorPropertyEnum,
    ObjectPropertyEnum,
    ProtoPropertyEnum,
    MetaPropertyEnum,
)


class AllPropertyEnum(str, Enum):
    """All property names combined from all categories"""

    pass


for enum_class in [
    ScalarPropertyEnum,
    NonScalarPropertyEnum,
    TensorPropertyEnum,
    ObjectPropertyEnum,
    ProtoPropertyEnum,
    MetaPropertyEnum,
]:
    for item in enum_class:
        setattr(AllPropertyEnum, item.name, item.value)


PropertyName = SimpleNamespace(
    scalar=ScalarPropertyEnum,
    non_scalar=NonScalarPropertyEnum,
    tensor=TensorPropertyEnum,
    object=ObjectPropertyEnum,
    proto=ProtoPropertyEnum,
    meta=MetaPropertyEnum,
    all=AllPropertyEnum,
)


def add_fermi_energy_to_properties(properties: List[dict], fermi_energy_properties: List[dict]) -> List[dict]:
    """
    Returns copies of `properties` with `fermiEnergy` set to the value of the first Fermi energy property.

    Args:
        properties (List[dict]): Property documents to extend, e.g. `band_structure` and `density_of_states`.
        fermi_energy_properties (List[dict]): `fermi_energy` property documents; only the first is used.

    Returns:
        List[dict]: The property documents with a `fermiEnergy` key. `fermiEnergy` is None when
            `fermi_energy_properties` is empty or its first item has no `value`. The key holds a bare number, converted
            to no unit and carrying no `units` key; the unit is that of `fermi_energy_properties[0]["units"]`.

    Does not raise: an empty `fermi_energy_properties` yields `fermiEnergy` None on every property.
    """
    fermi_energy = fermi_energy_properties[0].get("value") if fermi_energy_properties else None
    return [{**property_data, "fermiEnergy": fermi_energy} for property_data in properties]
