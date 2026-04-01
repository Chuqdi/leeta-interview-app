import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import {
  ActivityIndicator,
  StyleProp,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import ThemeText from "./ThemeText";

type props = {
  title: string;
  isLoading?: boolean;
  iconRight?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant: "primary" | "secondary";
} & React.ComponentProps<typeof TouchableOpacity>;
const Button = ({
  title,
  variant,
  style,
  isLoading,
  iconRight,
  ...rest
}: props) => {
  return (
    <TouchableOpacity
      style={[
        commonStyles.rounded8,
        commonStyles.h56,
        commonStyles.justifyContentCenter,
        commonStyles.alignItemsCenter,
        commonStyles.bgPrimary,
        commonStyles.row,
        commonStyles.gap4,
        variant === "secondary" && [
          commonStyles.bgTransparent,
          commonStyles.borderWidth1,
          commonStyles.p8,
          {
            borderColor: colors.primary,
          },
        ],
        style,
        isLoading && {
          pointerEvents: "none",
          opacity: 6,
        },
      ]}
      {...rest}
    >
      {isLoading && <ActivityIndicator color="#fff" />}
      <ThemeText
        text={title}
        color={variant === "primary" ? colors.white : colors.primary}
        fontSize={13}
        weight="bold"
      />
      {iconRight && iconRight}
    </TouchableOpacity>
  );
};

export default Button;
