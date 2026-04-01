import { useOrders } from "@/src/hooks/useOrders";
import { useAppSelector } from "@/src/store/useAppSelector";
import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import { IOrder, IOrderStatus } from "@/src/types";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useCallback, useEffect, useState } from "react";
import { FlatList, RefreshControl, TouchableOpacity, View } from "react-native";
import ThemeText from "../ui/ThemeText";
import SingleOrderSection from "./SingleOrderSection";

const FILTERS: { label: string; value: IOrderStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Accepted", value: "accepted" },
  { label: "Completed", value: "completed" },
];

export default function ListOrdersSection() {
  const {
    orders,
    fetchOrders,
    filterOrders,
    clearFilter,
    activeFilter,
    errorMessage,
  } = useOrders();
  const ordersList = useAppSelector((state) => state.orders.orders);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchOrders();
      setLoading(false);
    };
    load();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    activeFilter
      ? await filterOrders({ status: activeFilter })
      : await fetchOrders();
    setRefreshing(false);
  }, [activeFilter, fetchOrders, filterOrders]);

  const handleFilter = useCallback(
    async (value: IOrderStatus | "all") => {
      if (value === "all") {
        clearFilter();
      } else {
        await filterOrders({ status: value });
      }
    },
    [filterOrders, clearFilter],
  );

  const renderHeaderComponent = () => (
    <View style={[commonStyles.gap12]}>
      <View
        style={[
          commonStyles.row,
          commonStyles.p8,
          commonStyles.bgGrey,
          commonStyles.rounded12,
        ]}
      >
        {FILTERS.map((f) => {
          const isActive =
            f.value === "all" ? !activeFilter : activeFilter === f.value;
          return (
            <TouchableOpacity
              key={f.value}
              onPress={() => handleFilter(f.value)}
              style={[
                commonStyles.h40,
                commonStyles.justifyContentCenter,
                commonStyles.alignItemsCenter,
                isActive ? commonStyles.bgWhite : commonStyles.bgTransparent,
                commonStyles.flex1,
              ]}
            >
              <ThemeText
                text={f.label}
                color={isActive ? colors.black : colors.lightGrey}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      <ThemeText
        text={`Pending Orders (${ordersList?.filter((order) => order?.status === "pending").length})`}
        weight="bold"
        fontSize={17}
      />
      {!!errorMessage && (
        <TouchableOpacity
          onPress={onRefresh}
          style={[
            commonStyles.alignSelfEnd,
            commonStyles.borderWidth1,
            commonStyles.borderColorPrimary,
            commonStyles.p6,
            commonStyles.row,
            commonStyles.rounded6,
            commonStyles.alignItemsCenter,
            commonStyles.gap4,
          ]}
        >
          <ThemeText text="Refresh" fontSize={14} color={colors.primary} />
          <Ionicons name="reload" size={15} color={colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );

  if (loading && !errorMessage) return <ThemeText text="Loading Orders..." />;

  return (
    <View>
      <FlatList
        data={orders}
        keyExtractor={(item: IOrder) => item.id}
        contentContainerStyle={[commonStyles.gap12]}
        ListHeaderComponent={renderHeaderComponent}
        scrollEnabled={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
            progressBackgroundColor={colors.white}
          />
        }
        ListEmptyComponent={<ThemeText text="No orders found." />}
        renderItem={({ item }: { item: IOrder }) => (
          <SingleOrderSection item={item} key={item.id} />
        )}
      />
    </View>
  );
}
