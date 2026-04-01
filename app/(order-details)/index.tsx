import EarningsBreakdownSection from "@/src/components/sections/EarningsBreakdownSection";
import ListOrdersSection from "@/src/components/sections/ListOrdersSection";
import Checkbox from "@/src/components/ui/Checkbox";
import ThemeText from "@/src/components/ui/ThemeText";
import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import Feather from "@expo/vector-icons/Feather";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const OrderIndex = () => {
  return (
    <ScrollView>
      <SafeAreaView
        style={[
          commonStyles.flex1,
          commonStyles.p16,
          commonStyles.gap30,
          {
            backgroundColor: "#d2d2d232",
          },
        ]}
      >
        <View
          style={[
            commonStyles.row,
            commonStyles.justifyContentBetween,
            commonStyles.alignItemsCenter,
          ]}
        >
          <View>
            <ThemeText text="Orders" weight="bold" fontSize={16} />
            <ThemeText
              text="Goodhub Enterprize"
              fontSize={13}
              color={colors.grey}
            />
          </View>

          <View style={[commonStyles.row, commonStyles.gap12]}>
            <View style={[commonStyles.w36]}>
              <Checkbox checked onCheck={() => {}} />
            </View>

            <TouchableOpacity>
              <Feather name="bell" size={20} color="black" />
            </TouchableOpacity>
          </View>
        </View>

        <EarningsBreakdownSection />
        <ListOrdersSection />
      </SafeAreaView>
    </ScrollView>
  );
};

export default OrderIndex;
