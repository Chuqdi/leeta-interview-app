import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import { View } from "react-native";
import RatingStars from "../ui/RatingStars";
import ThemeText from "../ui/ThemeText";

const ReviewsListSection = () => {
  return (
    <View
      style={[
        commonStyles.p12,
        commonStyles.gap12,
        commonStyles.rounded16,
        commonStyles.bgWhite,
      ]}
    >
      {[1, 2, 3].map((_, index) => (
        <View
          style={[commonStyles.pv12, commonStyles.gap6]}
          key={`review_${index}`}
        >
          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.alignItemsCenter,
            ]}
          >
            <View>
              <ThemeText weight="bold" fontSize={16} text="080****6284" />
              <ThemeText color={colors.lightGrey} text="18th Dec, 2024" />
            </View>

            <RatingStars size={15} />
          </View>
          <ThemeText text="Thanks for submitting your review" />
        </View>
      ))}
    </View>
  );
};

export default ReviewsListSection;
