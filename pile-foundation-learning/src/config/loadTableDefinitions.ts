import type { LoadTableDefinition } from "../components/types/loadingInput";

export const loadTableDefinitions: readonly LoadTableDefinition[] = [
    {
        loadcase: "DL",
        locations: ["Bearing Level", "Piercap CG", "Pilecap CG"],
    },
    {
        loadcase: "SIDL",
        locations: ["Bearing Level"],
    },
    {
        loadcase: "LWR",
        locations: ["Bearing Level"],
    },
    {
        loadcase: "OTOS",
        locations: ["Bearing Level L1", "Bearing Level L2", "Rail Level"],
    },
    {
        loadcase: "OTBS",
        locations: [
            "Bearing Level L1",
            "Bearing Level L2",
            "Bearing Level L3",
            "Bearing Level L4",
            "Rail Level",
        ],
    },
    {
        loadcase: "BTOS",
        locations: [
            "Bearing Level L1",
            "Bearing Level L2",
            "Bearing Level R1",
            "Bearing Level R2",
            "Rail Level",
        ],
    },
    {
        loadcase: "BTBS",
        locations: [
            "Bearing Level L1",
            "Bearing Level L2",
            "Bearing Level L3",
            "Bearing Level L4",
            "Bearing Level R1",
            "Bearing Level R2",
            "Bearing Level R3",
            "Bearing Level R4",
            "Rail Level",
        ],
    },
    {
        loadcase: "EQX",
        locations: ["Seismic Arrester", "Piercap CG", "Pier CG", "Pilecap CG"],
    },
    {
        loadcase: "EQY",
        locations: [
            "Superstructure CG",
            "Rail Level",
            "Piercap CG",
            "Pier CG",
            "Pilecap CG",
        ],
    },
    {
        loadcase: "EQY_LL",
        locations: [
            "Superstructure CG",
            "Rail Level",
            "Piercap CG",
            "Pier CG",
            "Pilecap CG",
            "Train CG",
        ],
    },
    {
        loadcase: "EQZ_UP",
        locations: ["Bearing Level", "Piercap CG", "Pier CG", "Pilecap CG"],
    },
    {
        loadcase: "EQZ_UP_LL",
        locations: [
            "Bearing Level L1",
            "Bearing Level L2",
            "Bearing Level L3",
            "Bearing Level L4",
            "Bearing Level R1",
            "Bearing Level R2",
            "Bearing Level R3",
            "Bearing Level R4",
            "Piercap CG",
            "Pier CG",
            "Pilecap CG",
        ],
    },
    {
        loadcase: "EQZ_DOWN",
        locations: ["Bearing Level", "Piercap CG", "Pier CG", "Pilecap CG"],
    },
    {
        loadcase: "EQZ_DOWN_LL",
        locations: [
            "Bearing Level L1",
            "Bearing Level L2",
            "Bearing Level L3",
            "Bearing Level L4",
            "Bearing Level R1",
            "Bearing Level R2",
            "Bearing Level R3",
            "Bearing Level R4",
            "Piercap CG",
            "Pier CG",
            "Pilecap CG",
        ],
    },
    {
        loadcase: "WLX",
        locations: ["Piercap CG", "Pier Exposed CG"],
    },
    {
        loadcase: "WLX_LL",
        locations: ["Piercap CG", "Pier Exposed CG"],
    },
    {
        loadcase: "WLY",
        locations: [
            "Piercap CG",
            "Pier Exposed CG",
            "Superstructure CG",
            "Train CG",
        ],
    },
    {
        loadcase: "WLY_LL",
        locations: [
            "Piercap CG",
            "Pier Exposed CG",
            "Superstructure CG",
            "Train CG",
        ],
    },
    {
        loadcase: "WLZ_UP",
        locations: ["Bearing Level"],
    },
    {
        loadcase: "WLZ_UP_LL",
        locations: ["Bearing Level"],
    },
    {
        loadcase: "WLZ_DOWN",
        locations: ["Bearing Level"],
    },
    {
        loadcase: "WLZ_DOWN_LL",
        locations: ["Bearing Level"],
    },
];
