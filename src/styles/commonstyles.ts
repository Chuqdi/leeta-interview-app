import { Dimensions, StyleSheet } from "react-native";
import colors from "./colors";
import { Fonts } from "./fonts";

const { height, width } = Dimensions.get("screen");

const commonStyles = StyleSheet.create({
  // FONT FAMILY
  fontInterDisplayLight: { fontFamily: Fonts["InterDisplay-Light"] },
  fontInterDisplayThin: { fontFamily: Fonts["InterDisplay-Thin"] },
  fontInterDisplayExtraBold: { fontFamily: Fonts["InterDisplay-ExtraBold"] },
  fontInterDisplayRegular: { fontFamily: Fonts["InterDisplay-Regular"] },
  fontInterDisplayBold: { fontFamily: Fonts["InterDisplay-Bold"] },

  // LAYOUT
  flex1: { flex: 1 },
  row: { flexDirection: "row" },
  justifyContentCenter: { justifyContent: "center" },
  justifyContentBetween: { justifyContent: "space-between" },
  alignItemsCenter: { alignItems: "center" },
  alignSelfEnd: { alignSelf: "flex-end" },
  rowBetweenCenter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  //GAPS
  gap4: {
    gap: 4,
  },
  gap6: {
    gap: 6,
  },
  gap12: {
    gap: 12,
  },
  gap16: {
    gap: 16,
  },
  gap30: {
    gap: 30,
  },
  // BACKGROUND
  bgWhite: { backgroundColor: colors.white },
  bgDark: { backgroundColor: colors.black },
  bgGrey: { backgroundColor: colors.backgroundGrey },
  bgLightGrey: { backgroundColor: colors.grey },
  bgPrimary: { backgroundColor: colors.primary },
  bgTransparent: {
    backgroundColor: "transparent",
  },

  // TEXT
  textDark: { color: colors.textDark },
  textGrey: { color: colors.grey },
  textLightGrey: { color: colors.lightGrey },
  textWhite: { color: colors.white },
  textPrimary: { color: colors.primary },

  // FONT SIZES
  text12: { fontSize: 12 },
  text13: { fontSize: 13 },
  text14: { fontSize: 14 },
  text16: { fontSize: 16 },
  text18: { fontSize: 18 },

  // FONT WEIGHTS
  fontRegular: { fontWeight: "400" },
  fontMedium: { fontWeight: "500" },
  fontSemiBold: { fontWeight: "600" },
  fontBold: { fontWeight: "700" },

  // BORDER RADIUS
  rounded6: { borderRadius: 6 },
  rounded8: { borderRadius: 8 },
  rounded12: { borderRadius: 12 },
  rounded16: { borderRadius: 16 },
  roundedFull: { borderRadius: 999 },

  // SPACING — padding
  p2: { padding: 2 },
  p4: { padding: 4 },
  p6: { padding: 6 },
  p8: { padding: 8 },
  p12: { padding: 12 },
  p16: { padding: 16 },
  ph8: { paddingHorizontal: 8 },
  ph14: { paddingHorizontal: 14 },
  ph16: { paddingHorizontal: 16 },
  pv6: { paddingVertical: 6 },
  pv8: { paddingVertical: 8 },
  pv12: { paddingVertical: 12 },

  // SPACING — margin
  mt2: { marginTop: 2 },
  mt4: { marginTop: 4 },
  mt6: { marginTop: 6 },
  mt10: { marginTop: 10 },
  mh16: { marginHorizontal: 16 },
  mv6: { marginVertical: 6 },
  mv8: { marginVertical: 8 },

  // SHADOW
  shadowSm: {
    shadowColor: colors.black,
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  //HEIGHT
  h20: {
    height: 20,
  },
  h30: {
    height: 30,
  },
  h40: {
    height: 40,
  },
  h56: {
    height: 56,
  },
  hFull: {
    height: "100%",
  },

  //WIDTH
  w16: {
    width: 16,
  },
  w36: {
    width: 36,
  },
  w40: {
    width: 40,
  },

  //BORDER
  borderWidth1: {
    borderWidth: 1,
  },
  borderColorGrey: {
    borderColor: colors.lightGrey,
  },
  borderColorPrimary: {
    borderColor: colors.primary,
  },

  // COMPACT
  coverScreen: { width, height },
  fullWidth: { width: "100%" },
});

export default commonStyles;
