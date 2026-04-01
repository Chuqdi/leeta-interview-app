import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import AntDesign from "@expo/vector-icons/AntDesign";
import { TouchableOpacity, View } from "react-native";
import ThemeText from "../ui/ThemeText";

const CustomerDetailsSection = ({
  customerName,
  phoneNumber,
}: {
  customerName: string;
  phoneNumber: string;
}) => {
  return (
    <View
      style={[
        commonStyles.bgWhite,
        commonStyles.rounded16,
        commonStyles.p16,
        commonStyles.gap16,
      ]}
    >
      <ThemeText text="Customer details" color={colors.grey} weight="bold" />

      <View
        style={[
          commonStyles.justifyContentBetween,
          commonStyles.alignItemsCenter,
          commonStyles.row,
        ]}
      >
        <View
          style={[
            commonStyles.row,
            commonStyles.alignItemsCenter,
            commonStyles.gap12,
          ]}
        >
          <View
            style={[
              commonStyles.h40,
              commonStyles.w40,
              commonStyles.justifyContentCenter,
              commonStyles.alignItemsCenter,
              commonStyles.roundedFull,
              {
                backgroundColor: "#173abb3e",
              },
            ]}
          >
            <ThemeText text="AO" weight="bold" />
          </View>

          <View>
            <ThemeText weight="bold" text={customerName} color={colors.blue} />
            <ThemeText
              text={phoneNumber}
              fontSize={13}
              style={{ textTransform: "uppercase" }}
            />
          </View>
        </View>
        <View
          style={[
            commonStyles.row,
            commonStyles.alignItemsCenter,
            commonStyles.gap6,
          ]}
        >
          <TouchableOpacity
            style={[
              commonStyles.borderWidth1,
              commonStyles.w40,
              commonStyles.h40,
              commonStyles.rounded12,
              commonStyles.justifyContentCenter,
              commonStyles.alignItemsCenter,
              commonStyles.borderColorGrey,
            ]}
          >
            <AntDesign name="message" size={18} color={colors.grey} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              commonStyles.borderWidth1,
              commonStyles.w40,
              commonStyles.h40,
              commonStyles.rounded12,
              commonStyles.justifyContentCenter,
              commonStyles.alignItemsCenter,
              commonStyles.borderColorGrey,
            ]}
          >
            <AntDesign name="phone" size={18} color={colors.grey} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={[commonStyles.gap4]}>
        <ThemeText text="Delivery Address" weight="bold" color={colors.grey} />
        <ThemeText text="12 Boulevar, Victoria Islan" color={colors.grey} />
        <ThemeText
          fontSize={13}
          text="12KM away from you"
          color={colors.primary}
        />
        <View
          style={[
            commonStyles.row,
            commonStyles.gap4,
            commonStyles.alignItemsCenter,
          ]}
        >
          <TouchableOpacity>
            <AntDesign
              name="info-circle"
              size={20}
              color={colors.deliveredText}
            />
          </TouchableOpacity>
          <ThemeText
            weight="bold"
            text="Delivery requires PIN confirmation"
            fontSize={13}
            color={colors.deliveredText}
          />
        </View>
      </View>
    </View>
  );
};

export default CustomerDetailsSection;
