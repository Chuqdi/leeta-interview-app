import { IFont } from "../types";

const fontConfig = {
  "InterDisplay-Thin": require("../assets/fonts/InterDisplay/Thin.ttf"),
  "InterDisplay-Bold": require("../assets/fonts/InterDisplay/Bold.ttf"),
  "InterDisplay-Light": require("../assets/fonts/InterDisplay/Light.ttf"),
  "InterDisplay-ExtraBold": require("../assets/fonts/InterDisplay/ExtraBold.ttf"),
  "InterDisplay-Regular": require("../assets/fonts/InterDisplay/Regular.ttf"),
};

export const Fonts: IFont = {
  "InterDisplay-Bold": "InterDisplay-Bold",
  "InterDisplay-ExtraBold": "InterDisplay-ExtraBold",
  "InterDisplay-Light": "InterDisplay-Light",
  "InterDisplay-Regular": "InterDisplay-Regular",
  "InterDisplay-Thin": "InterDisplay-Thin",
};
export default fontConfig;
