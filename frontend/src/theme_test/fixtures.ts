// Fixed sample data for theme-test.html: the backend's own sample robot (backend/sample.ts, "spot"), as GET api/model
// returns it, and a list of saved files.
import type { Model } from "../model.ts"

export const SAMPLE: Model = {
    "robot": "spot",
    "label": "spot (sample)",
    "path": null,
    "unsavedChanges": false,
    "root": "body",
    "selected": null,
    "arrowScale": 0.5,
    "canUndo": false,
    "structure": 0,
    "revision": 0,
    "linkList": [
        {
            "name": "body",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.9,
                            0.2,
                            0.16,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            0,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.98,
                        0.82,
                        0.12,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "front_left_hip",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.1,
                            0.08,
                            0.1,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            0,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.2,
                        0.2,
                        0.22,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "front_left_upper",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.05,
                            0.05,
                            0.3,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.15,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.3,
                        0.31,
                        0.34,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "front_left_lower",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.035,
                            0.035,
                            0.3,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.15,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.3,
                        0.31,
                        0.34,
                        1,
                    ],
                },
                {
                    "shape": {
                        "type": "sphere",
                        "radius": 0.03,
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.3,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.1,
                        0.1,
                        0.11,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "front_right_hip",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.1,
                            0.08,
                            0.1,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            0,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.2,
                        0.2,
                        0.22,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "front_right_upper",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.05,
                            0.05,
                            0.3,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.15,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.3,
                        0.31,
                        0.34,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "front_right_lower",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.035,
                            0.035,
                            0.3,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.15,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.3,
                        0.31,
                        0.34,
                        1,
                    ],
                },
                {
                    "shape": {
                        "type": "sphere",
                        "radius": 0.03,
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.3,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.1,
                        0.1,
                        0.11,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "rear_left_hip",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.1,
                            0.08,
                            0.1,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            0,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.2,
                        0.2,
                        0.22,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "rear_left_upper",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.05,
                            0.05,
                            0.3,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.15,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.3,
                        0.31,
                        0.34,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "rear_left_lower",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.035,
                            0.035,
                            0.3,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.15,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.3,
                        0.31,
                        0.34,
                        1,
                    ],
                },
                {
                    "shape": {
                        "type": "sphere",
                        "radius": 0.03,
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.3,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.1,
                        0.1,
                        0.11,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "rear_right_hip",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.1,
                            0.08,
                            0.1,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            0,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.2,
                        0.2,
                        0.22,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "rear_right_upper",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.05,
                            0.05,
                            0.3,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.15,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.3,
                        0.31,
                        0.34,
                        1,
                    ],
                },
            ],
        },
        {
            "name": "rear_right_lower",
            "visuals": [
                {
                    "shape": {
                        "type": "box",
                        "size": [
                            0.035,
                            0.035,
                            0.3,
                        ],
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.15,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.3,
                        0.31,
                        0.34,
                        1,
                    ],
                },
                {
                    "shape": {
                        "type": "sphere",
                        "radius": 0.03,
                    },
                    "origin": {
                        "xyz": [
                            0,
                            0,
                            -0.3,
                        ],
                        "rpy": [
                            0,
                            0,
                            0,
                        ],
                    },
                    "color": [
                        0.1,
                        0.1,
                        0.11,
                        1,
                    ],
                },
            ],
        },
    ],
    "jointList": [
        {
            "name": "front_left_hip_roll",
            "type": "revolute",
            "parent": "body",
            "child": "front_left_hip",
            "xyz": [
                0.32,
                0.115,
                0,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                1,
                0,
                0,
            ],
            "lower": -0.6,
            "upper": 0.6,
            "value": 0,
        },
        {
            "name": "front_left_upper_pitch",
            "type": "revolute",
            "parent": "front_left_hip",
            "child": "front_left_upper",
            "xyz": [
                0,
                0.06,
                0,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                0,
                1,
                0,
            ],
            "lower": -2,
            "upper": 2,
            "value": 0,
        },
        {
            "name": "front_left_lower_knee",
            "type": "revolute",
            "parent": "front_left_upper",
            "child": "front_left_lower",
            "xyz": [
                0,
                0,
                -0.3,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                0,
                1,
                0,
            ],
            "lower": 0,
            "upper": 2.4,
            "value": 0,
        },
        {
            "name": "front_right_hip_roll",
            "type": "revolute",
            "parent": "body",
            "child": "front_right_hip",
            "xyz": [
                0.32,
                -0.115,
                0,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                1,
                0,
                0,
            ],
            "lower": -0.6,
            "upper": 0.6,
            "value": 0,
        },
        {
            "name": "front_right_upper_pitch",
            "type": "revolute",
            "parent": "front_right_hip",
            "child": "front_right_upper",
            "xyz": [
                0,
                -0.06,
                0,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                0,
                1,
                0,
            ],
            "lower": -2,
            "upper": 2,
            "value": 0,
        },
        {
            "name": "front_right_lower_knee",
            "type": "revolute",
            "parent": "front_right_upper",
            "child": "front_right_lower",
            "xyz": [
                0,
                0,
                -0.3,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                0,
                1,
                0,
            ],
            "lower": 0,
            "upper": 2.4,
            "value": 0,
        },
        {
            "name": "rear_left_hip_roll",
            "type": "revolute",
            "parent": "body",
            "child": "rear_left_hip",
            "xyz": [
                -0.32,
                0.115,
                0,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                1,
                0,
                0,
            ],
            "lower": -0.6,
            "upper": 0.6,
            "value": 0,
        },
        {
            "name": "rear_left_upper_pitch",
            "type": "revolute",
            "parent": "rear_left_hip",
            "child": "rear_left_upper",
            "xyz": [
                0,
                0.06,
                0,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                0,
                1,
                0,
            ],
            "lower": -2,
            "upper": 2,
            "value": 0,
        },
        {
            "name": "rear_left_lower_knee",
            "type": "revolute",
            "parent": "rear_left_upper",
            "child": "rear_left_lower",
            "xyz": [
                0,
                0,
                -0.3,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                0,
                1,
                0,
            ],
            "lower": 0,
            "upper": 2.4,
            "value": 0,
        },
        {
            "name": "rear_right_hip_roll",
            "type": "revolute",
            "parent": "body",
            "child": "rear_right_hip",
            "xyz": [
                -0.32,
                -0.115,
                0,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                1,
                0,
                0,
            ],
            "lower": -0.6,
            "upper": 0.6,
            "value": 0,
        },
        {
            "name": "rear_right_upper_pitch",
            "type": "revolute",
            "parent": "rear_right_hip",
            "child": "rear_right_upper",
            "xyz": [
                0,
                -0.06,
                0,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                0,
                1,
                0,
            ],
            "lower": -2,
            "upper": 2,
            "value": 0,
        },
        {
            "name": "rear_right_lower_knee",
            "type": "revolute",
            "parent": "rear_right_upper",
            "child": "rear_right_lower",
            "xyz": [
                0,
                0,
                -0.3,
            ],
            "rpy": [
                0,
                0,
                0,
            ],
            "axis": [
                0,
                1,
                0,
            ],
            "lower": 0,
            "upper": 2.4,
            "value": 0,
        },
    ],
}

export const FILES = [
    { file: "spot.urdf", name: "spot" },
    { file: "stereo_mount.urdf", name: "stereo_mount" },
]
