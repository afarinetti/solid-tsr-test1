import { defineConfig } from "@pandacss/dev";
import { createPreset } from '@park-ui/panda-preset'

import blue from '@park-ui/panda-preset/colors/blue'
import slate from '@park-ui/panda-preset/colors/slate'

// import { button } from "./styled-system/recipes";

export default defineConfig({
    // Whether to use css reset
    preflight: true,

    // enable lightningcss
    lightningcss: true,

    // configure presets
    presets: [
        createPreset({
            accentColor: blue,
            grayColor: slate,
            radius: 'sm'
        })
    ],

    // Where to look for your css declarations
    include: ["./src/**/*.{js,jsx,ts,tsx}"],

    // Files to exclude
    exclude: [],

    // Useful for theme customization
    theme: {
        extend: {
            // button: button,
        },
    },

    // The output directory for your css system
    outdir: "styled-system",

    // The JSX framework to use
    jsxFramework: "solid",
});
