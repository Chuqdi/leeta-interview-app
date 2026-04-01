import commonStyles from "@/src/styles/commonstyles";
import AntDesign from "@expo/vector-icons/AntDesign";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { View } from "react-native";

const RatingStars = ({ size }: { size: number }) => {
  return (
    <View style={[commonStyles.row, commonStyles.gap6]}>
      <AntDesign name="star" size={size} color="#f1ce1c" />
      <AntDesign name="star" size={size} color="#f1ce1c" />
      <AntDesign name="star" size={size} color="#f1ce1c" />
      <AntDesign name="star" size={size} color="#f1ce1c" />
      <EvilIcons name="star" size={size + 6} color="#f1ce1c" />
    </View>
  );
};

export default RatingStars;
