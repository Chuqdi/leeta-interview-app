import { formatPrice, timeAgo } from "@/src/config";
import { useOrderStatus } from "@/src/hooks/useOrderStatus";
import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import { IOrder } from "@/src/types";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { TouchableOpacity, View } from "react-native";
import Button from "../ui/Button";
import ThemeText from "../ui/ThemeText";

export default function SingleOrderSection({ item }: { item: IOrder }) {
  const { changeStatus, loadingStatus } = useOrderStatus(item.id);

  return (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/(order-details)/details",
          params: { order: JSON.stringify(item) },
        })
      }
      style={[
        commonStyles.bgWhite,
        commonStyles.p12,
        commonStyles.rounded16,
        commonStyles.gap12,
      ]}
    >
      <View style={[commonStyles.row, commonStyles.gap12]}>
        <View
          style={[
            commonStyles.justifyContentCenter,
            commonStyles.alignItemsCenter,
            commonStyles.p12,
            commonStyles.rounded8,
            commonStyles.bgGrey,
          ]}
        >
          <MaterialCommunityIcons name="gas-cylinder" size={30} color="black" />
        </View>

        <View style={[commonStyles.gap6, commonStyles.flex1]}>
          <ThemeText text={item?.customerName} weight="bold" fontSize={14} />
          <ThemeText
            text={`Request ${timeAgo(item?.createdAt)}`}
            color={colors.grey}
            fontSize={12}
          />
          <View style={[commonStyles.row, commonStyles.gap12]}>
            <View style={[commonStyles.row, commonStyles.gap4]}>
              <ThemeText text={item.quantity} />
              <ThemeText color={colors.lightGrey} text="|" />
            </View>
            <ThemeText text={formatPrice(item.amount)} />
            <View style={[commonStyles.row, commonStyles.gap4]}>
              <MaterialIcons name="phone" size={15} color="black" />
              <ThemeText text={item.phone} />
            </View>
          </View>
        </View>

        <View
          style={[
            commonStyles.rounded16,
            commonStyles.ph8,
            commonStyles.h30,
            commonStyles.justifyContentCenter,
            commonStyles.alignItemsCenter,
            {
              backgroundColor:
                item.status === "completed"
                  ? colors.deliveredBg
                  : colors.cancelledBg,
            },
          ]}
        >
          <ThemeText
            text={item.status}
            weight="bold"
            style={{ textTransform: "capitalize" }}
            fontSize={12}
          />
        </View>
      </View>

      {item.status === "completed" && (
        <TouchableOpacity
          style={[
            commonStyles.justifyContentCenter,
            commonStyles.alignItemsCenter,
            commonStyles.p4,
          ]}
        >
          <ThemeText
            weight="bold"
            color={colors.primary}
            text="Report an issue"
          />
        </TouchableOpacity>
      )}

      {item.status === "accepted" && (
        <Button
          style={[commonStyles.flex1, commonStyles.h40]}
          title={
            loadingStatus === "completed" ? "Updating..." : "Mark as delivered"
          }
          variant="primary"
          disabled={!!loadingStatus}
          onPress={() => changeStatus("completed")}
        />
      )}

      {item.status === "pending" && (
        <View style={[commonStyles.row, commonStyles.gap6]}>
          <Button
            style={[commonStyles.flex1, commonStyles.h40]}
            title={loadingStatus === "accepted" ? "Accepting..." : "Accept"}
            variant="primary"
            disabled={!!loadingStatus}
            onPress={() => changeStatus("accepted")}
          />
        </View>
      )}
    </TouchableOpacity>
  );
}
