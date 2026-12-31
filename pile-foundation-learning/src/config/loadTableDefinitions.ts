import type { LoadTableDefinition } from "../components/types/loadingInput";

export const loadTableDefinitions: readonly LoadTableDefinition[] = [
    {
        loadcase: "DL",
        locations: ["Bearning Level", "Piercap CG", "Pilecap CG"],
    },
    {
        loadcase: "SIDL",
        locations: ["Bearning Level"],
    },
    {
        loadcase: "LWR",
        locations: ["Bearning Level"],
    },
    {
        loadcase: "OTOS",
        locations: ["Bearning Level L1", "Bearning Level L2", "Rail Level"],
    },
    {
        loadcase: "OTBS",
        locations: [
            "Bearning Level L1",
            "Bearning Level L2",
            "Bearning Level L3",
            "Bearning Level L4",
            "Rail Level",
        ],
    },
    {
        loadcase: "BTOS",
        locations: [
            "Bearning Level L1",
            "Bearning Level L2",
            "Bearning Level R1",
            "Bearning Level R2",
            "Rail Level",
        ],
    },
    {
        loadcase: "BTBS",
        locations: [
            "Bearning Level L1",
            "Bearning Level L2",
            "Bearning Level L3",
            "Bearning Level L4",
            "Bearning Level R1",
            "Bearning Level R2",
            "Bearning Level R3",
            "Bearning Level R4",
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
            "Bearning Level L1",
            "Bearning Level L2",
            "Bearning Level L3",
            "Bearning Level L4",
            "Bearning Level R1",
            "Bearning Level R2",
            "Bearning Level R3",
            "Bearning Level R4",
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
            "Bearning Level L1",
            "Bearning Level L2",
            "Bearning Level L3",
            "Bearning Level L4",
            "Bearning Level R1",
            "Bearning Level R2",
            "Bearning Level R3",
            "Bearning Level R4",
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
        locations: ["Bearning Level"],
    },
    {
        loadcase: "WLZ_DOWN",
        locations: ["Bearing Level"],
    },
    {
        loadcase: "WLZ_DOWN_LL",
        locations: ["Bearning Level"],
    },
];
