import { formatPrice } from "@/src/config";
import { useAppSelector } from "@/src/store/useAppSelector";
import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import Button from "../ui/Button";
import ThemeText from "../ui/ThemeText";

const EarningsBreakdownSection = () => {
  const orders = useAppSelector((state) => state.orders.orders);
  return (
    <View style={[commonStyles.gap30]}>
      <View style={[commonStyles.row, commonStyles.gap12]}>
        <View
          style={[
            commonStyles.bgWhite,
            commonStyles.rounded12,
            commonStyles.p16,
            commonStyles.gap6,
          ]}
        >
          <FontAwesome5 name="border-none" size={24} color={colors.primary} />
          <ThemeText text="Today's Orders" color={colors.grey} />
          <ThemeText
            text={orders?.length?.toString() || "0"}
            weight="bold"
            fontSize={17}
          />
        </View>

        <View
          style={[
            commonStyles.bgWhite,
            commonStyles.rounded12,
            commonStyles.flex1,
            commonStyles.p16,
            commonStyles.gap6,
          ]}
        >
          <Ionicons name="cash-outline" size={24} color={colors.blue} />
          <ThemeText text="Today's earnings" color={colors.grey} />
          <ThemeText
            text={
              !orders?.length
                ? "#0"
                : formatPrice(
                    orders?.reduce((sum, order) => sum + order.amount, 0),
                  )
            }
            weight="bold"
            fontSize={17}
          />
        </View>
      </View>

      <View
        style={[
          commonStyles.rounded12,
          commonStyles.p16,
          commonStyles.flex1,
          commonStyles.row,
          commonStyles.alignItemsCenter,
          commonStyles.bgWhite,
          commonStyles.justifyContentBetween,
        ]}
      >
        <View>
          <ThemeText text="Gas Price" color={colors.grey} />
          <ThemeText text="#350,050" weight="bold" fontSize={17} />
        </View>

        <Button
          style={[commonStyles.h40]}
          title="Update Price"
          variant="secondary"
        />
      </View>
    </View>
  );
};

export default EarningsBreakdownSection;
