import { StyleProp, Text, TextStyle } from "react-native";

type props = {
  color?: string;
  fontSize?: number;
  weight?: "bold" | "light" | "regular";
  text: string;
  style?: StyleProp<TextStyle>;
  textAlign?: "center";
} & React.ComponentProps<typeof Text>;

const ThemeText = ({
  color,
  text,
  weight = "regular",
  fontSize,
  textAlign,
  style,
  ...rest
}: props) => {
  return (
    <Text
      style={[
        {
          color: color || "#000",
          fontSize: fontSize || 16,
          textAlign: textAlign || "left",
          fontFamily:
            weight === "bold"
              ? "InterDisplay-Bold"
              : weight === "light"
                ? "InterDisplay-Thin"
                : "InterDisplay-Regular",
        },
        style,
      ]}
      {...rest}
    >
      {text}
    </Text>
  );
};

export default ThemeText;
