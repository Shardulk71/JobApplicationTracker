import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

/** Makes the font variables available to the theme and CSS files. */
export const fontVariables = [jakarta, inter, jetbrains].map((font) => font.variable).join(" ");
