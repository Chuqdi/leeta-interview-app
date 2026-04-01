import commonStyles from "@/src/styles/commonstyles";
import { TouchableOpacity, View } from "react-native";

const Checkbox = ({
  checked,
  onCheck,
}: {
  checked: boolean;
  onCheck: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <TouchableOpacity
      onPress={() => onCheck((v) => !v)}
      style={[
        commonStyles.bgPrimary,
        commonStyles.rounded12,
        commonStyles.flex1,
        commonStyles.h20,
        commonStyles.p2,
        {
          alignItems: checked ? "flex-end" : "flex-start",
        },
      ]}
    >
      <View
        style={[
          commonStyles.bgWhite,
          commonStyles.hFull,
          commonStyles.w16,
          commonStyles.rounded16,
        ]}
      />
    </TouchableOpacity>
  );
};

export default Checkbox;
