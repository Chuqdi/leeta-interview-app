import EarningsInsightSection from "@/src/components/sections/EarningsInsightSection";
import InsightLineChartSection from "@/src/components/sections/InsightLineChartSection";
import ReviewsListSection from "@/src/components/sections/ReviewsListSection";
import RatingStars from "@/src/components/ui/RatingStars";
import ThemeText from "@/src/components/ui/ThemeText";
import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import { useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FILTERS = ["Reviews", "Your Next Month"];
const Insight = () => {
  const [activeFilter, setActiveFilter] = useState(FILTERS[0]);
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
        <View>
          <ThemeText text="Insight" weight="bold" fontSize={16} />
          <ThemeText
            text="Track your orders, earning and performance in real time"
            fontSize={13}
            color={colors.grey}
          />
        </View>

        <EarningsInsightSection />

        <View style={[commonStyles.gap12]}>
          <ThemeText text="Orders Trends" weight="bold" fontSize={16} />
          <InsightLineChartSection />
        </View>

        <View
          style={[
            commonStyles.row,
            commonStyles.p8,
            commonStyles.bgGrey,
            commonStyles.rounded12,
          ]}
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f;
            return (
              <TouchableOpacity
                key={f}
                onPress={() => setActiveFilter(f)}
                style={[
                  commonStyles.h40,
                  commonStyles.justifyContentCenter,
                  commonStyles.alignItemsCenter,
                  isActive ? commonStyles.bgWhite : commonStyles.bgTransparent,
                  commonStyles.flex1,
                ]}
              >
                <ThemeText
                  text={f}
                  color={isActive ? colors.black : colors.lightGrey}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        <View>
          <View
            style={[
              commonStyles.bgDark,
              commonStyles.rounded12,
              commonStyles.justifyContentCenter,
              commonStyles.alignItemsCenter,
              commonStyles.p16,
              commonStyles.gap4,
            ]}
          >
            <ThemeText
              text="4.0"
              weight="bold"
              color={colors.white}
              fontSize={16}
            />
            <RatingStars size={15} />

            <ThemeText
              text="(22 reviews)"
              weight="bold"
              color={colors.lightGrey}
              fontSize={16}
            />
          </View>
        </View>

        <View style={[commonStyles.gap12]}>
          <ThemeText text="Reviews" weight="bold" fontSize={16} />
          <ReviewsListSection />
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default Insight;
