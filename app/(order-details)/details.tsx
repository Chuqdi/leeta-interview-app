import CustomerDetailsSection from "@/src/components/sections/CustomerDetailsSection";
import Button from "@/src/components/ui/Button";
import ThemeText from "@/src/components/ui/ThemeText";
import { formatPrice } from "@/src/config";
import { useOrderStatus } from "@/src/hooks/useOrderStatus";
import colors from "@/src/styles/colors";
import commonStyles from "@/src/styles/commonstyles";
import { IOrder } from "@/src/types";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router, useLocalSearchParams } from "expo-router";
import moment from "moment";
import { useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { SafeAreaView } from "react-native-safe-area-context";

const STEPS = [0, 1, 2, 3, 4];
const OrderDetails = () => {
  const { order } = useLocalSearchParams();
  const [orderState, setOrderState] = useState<IOrder>();
  const [code, setCode] = useState("");
  const { changeStatus, loadingStatus } = useOrderStatus(orderState?.id || "");

  const handleCompleteOrder = () => {
    if (code?.length === 4) {
      changeStatus("completed");
    }
  };
  useEffect(() => {
    if (order) {
      setOrderState(JSON.parse(order as string));
    }
  }, [order]);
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
        <TouchableOpacity
          onPress={() => router.back()}
          style={[
            commonStyles.row,
            commonStyles.alignItemsCenter,
            commonStyles.gap6,
          ]}
        >
          <AntDesign name="arrow-left" size={20} color="black" />
          <ThemeText text="Order details" weight="bold" fontSize={17} />
        </TouchableOpacity>

        <View
          style={[
            commonStyles.bgWhite,
            commonStyles.rounded16,
            commonStyles.p16,
            commonStyles.gap16,
          ]}
        >
          <View
            style={[
              commonStyles.row,
              commonStyles.alignItemsCenter,
              commonStyles.justifyContentBetween,
            ]}
          >
            <View>
              <ThemeText text={orderState?.customerName!} weight="bold" />
              <View
                style={[
                  commonStyles.row,
                  commonStyles.alignItemsCenter,
                  commonStyles.gap6,
                ]}
              >
                <ThemeText
                  text={moment(orderState?.createdAt!).format("DD MMMM, yyy")}
                />
                <ThemeText text="|" />
                <ThemeText
                  text={moment(orderState?.createdAt!).format("hh:mm")}
                />
              </View>
            </View>
            <TouchableOpacity>
              <ThemeText
                weight="bold"
                text="Report an issue"
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
          <View
            style={[
              commonStyles.row,
              commonStyles.gap4,
              commonStyles.alignItemsCenter,
            ]}
          >
            <ThemeText text={formatPrice(orderState?.amount!)} />
            <ThemeText weight="bold" text={`Order ${orderState?.id}`} />
          </View>

          <View style={[commonStyles.row]}>
            {STEPS.map((_, index) => {
              const isLastStep = index >= STEPS.length - 1;
              return (
                <View
                  key={`step_${index}`}
                  style={[
                    !isLastStep && commonStyles.flex1,
                    commonStyles.alignItemsCenter,
                    commonStyles.row,
                  ]}
                >
                  <View
                    style={[
                      commonStyles.w16,
                      commonStyles.h20,
                      commonStyles.rounded6,
                      commonStyles.justifyContentCenter,
                      commonStyles.alignItemsCenter,
                      {
                        backgroundColor: isLastStep
                          ? colors.black
                          : colors.deliveredText,
                      },
                    ]}
                  >
                    <AntDesign name="check" size={10} color={colors.white} />
                  </View>
                  {!isLastStep && (
                    <View
                      style={[
                        commonStyles.flex1,
                        {
                          backgroundColor: colors.deliveredText,
                          height: 2,
                        },
                      ]}
                    />
                  )}
                </View>
              );
            })}
          </View>

          <View
            style={[
              commonStyles.row,
              commonStyles.gap4,
              commonStyles.alignItemsCenter,
            ]}
          >
            <ThemeText text="12.40PM" />
            <ThemeText weight="bold" text="Order Delivered" />
          </View>
        </View>

        {orderState?.status != "accepted" && (
          <View style={[commonStyles.gap16]}>
            <ThemeText text="Enter code from Customer" weight="bold" />
            <View
              style={[
                commonStyles.justifyContentCenter,
                commonStyles.alignItemsCenter,
              ]}
            >
              <OtpInput
                autoFocus={false}
                numberOfDigits={4}
                focusColor={colors.primary}
                onTextChange={setCode}
                theme={{
                  containerStyle: {
                    width: "50%",
                    gap: 5,
                  },
                  pinCodeContainerStyle: {
                    borderWidth: 1,
                    borderColor: colors.grey,
                    height: 50,
                    width: 50,
                    borderRadius: 5,
                  },
                }}
              />
            </View>
            <Button
              onPress={handleCompleteOrder}
              variant="primary"
              title={loadingStatus ? "Mark as delivered" : "Complete Order"}
            />
          </View>
        )}

        <CustomerDetailsSection
          customerName={orderState?.customerName!}
          phoneNumber={orderState?.phone!}
        />

        <View style={[commonStyles.gap16]}>
          <ThemeText text="Order items" weight="bold" fontSize={14} />

          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.bgWhite,
              commonStyles.rounded16,
              commonStyles.p16,
            ]}
          >
            <View
              style={[
                commonStyles.row,
                commonStyles.alignItemsCenter,
                commonStyles.gap6,
              ]}
            >
              <View
                style={[
                  commonStyles.justifyContentCenter,
                  commonStyles.alignItemsCenter,
                  commonStyles.rounded8,
                  commonStyles.bgGrey,
                ]}
              >
                <MaterialCommunityIcons
                  name="gas-cylinder"
                  size={30}
                  color="black"
                />
              </View>
              <View>
                <ThemeText
                  weight="bold"
                  text={`${orderState?.quantity} Refill x 1`}
                />
                <ThemeText
                  text="Vendor brings gas to refill customer cyliner"
                  color={colors.grey}
                  ellipsizeMode="middle"
                  fontSize={13}
                />
              </View>
            </View>
            <ThemeText text={formatPrice(orderState?.amount!)} weight="bold" />
          </View>
        </View>

        <View
          style={[
            commonStyles.bgWhite,
            commonStyles.rounded16,
            commonStyles.p12,
            commonStyles.gap16,
          ]}
        >
          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.alignItemsCenter,
            ]}
          >
            <ThemeText text="Order #" color={colors.grey} />
            <View
              style={[
                commonStyles.row,
                commonStyles.alignItemsCenter,
                commonStyles.gap4,
              ]}
            >
              <ThemeText text={orderState?.id!} color={colors.grey} />
              <TouchableOpacity>
                <Feather name="copy" size={15} color="black" />
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.alignItemsCenter,
            ]}
          >
            <ThemeText text="Order Type" color={colors.grey} />
            <View
              style={[
                commonStyles.row,
                commonStyles.alignItemsCenter,
                commonStyles.gap4,
              ]}
            >
              <ThemeText text="LPG" color={colors.grey} />
            </View>
          </View>

          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.alignItemsCenter,
            ]}
          >
            <ThemeText text="Delivery method" color={colors.grey} />
            <View
              style={[
                commonStyles.row,
                commonStyles.alignItemsCenter,
                commonStyles.gap4,
              ]}
            >
              <ThemeText text="On-site refill" color={colors.deliveredText} />
            </View>
          </View>

          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.alignItemsCenter,
            ]}
          >
            <ThemeText text="Price per kg" color={colors.grey} />
            <View
              style={[
                commonStyles.row,
                commonStyles.alignItemsCenter,
                commonStyles.gap4,
              ]}
            >
              <ThemeText text={formatPrice(orderState?.amount!)} />
            </View>
          </View>

          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.alignItemsCenter,
            ]}
          >
            <ThemeText text="Estimated arrival" color={colors.grey} />
            <View
              style={[
                commonStyles.row,
                commonStyles.alignItemsCenter,
                commonStyles.gap4,
              ]}
            >
              <ThemeText text="12:30PM" />
            </View>
          </View>

          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.alignItemsCenter,
            ]}
          >
            <ThemeText text="Payment method" color={colors.grey} />
            <View
              style={[
                commonStyles.row,
                commonStyles.alignItemsCenter,
                commonStyles.gap4,
              ]}
            >
              <ThemeText text="Transfer" />
            </View>
          </View>

          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.alignItemsCenter,
            ]}
          >
            <View
              style={[
                commonStyles.row,
                commonStyles.gap4,
                commonStyles.alignItemsCenter,
              ]}
            >
              <ThemeText text="Delivery Fee" color={colors.grey} />
              <AntDesign name="info-circle" size={15} color={colors.grey} />
            </View>
            <View
              style={[
                commonStyles.row,
                commonStyles.alignItemsCenter,
                commonStyles.gap4,
              ]}
            >
              <ThemeText text="#900" />
            </View>
          </View>

          <View
            style={[
              commonStyles.row,
              commonStyles.justifyContentBetween,
              commonStyles.alignItemsCenter,
            ]}
          >
            <View
              style={[
                commonStyles.row,
                commonStyles.gap4,
                commonStyles.alignItemsCenter,
              ]}
            >
              <ThemeText text="Service Charge" color={colors.grey} />
              <AntDesign name="info-circle" size={15} color={colors.grey} />
            </View>
            <View
              style={[
                commonStyles.row,
                commonStyles.alignItemsCenter,
                commonStyles.gap4,
              ]}
            >
              <ThemeText text="#900" />
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default OrderDetails;
