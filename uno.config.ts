import { defineConfig, presetWind4, presetIcons, presetWebFonts } from "unocss";

export default defineConfig({
  presets: [
    presetWind4(),
    presetIcons(),
    presetWebFonts({
      fonts: {
        logo: {
          name: "Ma Shan Zheng",
          weights: ["400"],
          provider: "bunny",
        },
        base: {
          name: "Noto Sans SC",
          provider: "bunny",
        },
      },
    }),
  ],
});
