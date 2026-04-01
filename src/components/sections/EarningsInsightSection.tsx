import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import RatingStars from "../ui/RatingStars";
import ThemeText from "../ui/ThemeText";

const EarningsInsightSection = () => {
  return (
    <View style={[commonStyles.gap6]}>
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
          <ThemeText text="50" weight="bold" fontSize={17} />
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
          <ThemeText text="#350,050" weight="bold" fontSize={17} />
        </View>
      </View>

      <View style={[commonStyles.row, commonStyles.gap12]}>
        <View
          style={[
            commonStyles.bgWhite,
            commonStyles.rounded12,
            commonStyles.p16,
            commonStyles.gap6,
            commonStyles.flex1,
          ]}
        >
          <FontAwesome5 name="users" size={24} color={colors.primary} />
          <ThemeText text="Active Customer's" color={colors.grey} />
          <ThemeText text="50" weight="bold" fontSize={17} />
        </View>

        <View
          style={[
            commonStyles.bgWhite,
            commonStyles.rounded12,
            commonStyles.p16,
            commonStyles.gap6,
            commonStyles.flex1,
          ]}
        >
          <RatingStars size={20} />
          <ThemeText text="Today's earnings" color={colors.grey} />
          <ThemeText text="#350,050" weight="bold" fontSize={17} />
        </View>
      </View>

      <View style={[commonStyles.row, commonStyles.gap12]}>
        <View
          style={[
            commonStyles.bgWhite,
            commonStyles.rounded12,
            commonStyles.p16,
            commonStyles.gap6,
            commonStyles.flex1,
          ]}
        >
          <Ionicons name="cash" size={24} color={"#f1ce1c"} />
          <ThemeText text="Total Earning's" color={colors.grey} />
          <ThemeText text="#50" weight="bold" fontSize={17} />
        </View>

        <View
          style={[
            commonStyles.bgWhite,
            commonStyles.rounded12,
            commonStyles.p16,
            commonStyles.gap6,
          ]}
        >
          <AntDesign name="truck" size={24} color={colors.deliveredText} />
          <ThemeText text="Avg. delivery time" color={colors.grey} />
          <ThemeText text="#350,050" weight="bold" fontSize={17} />
        </View>
      </View>
    </View>
  );
};

export default EarningsInsightSection;
