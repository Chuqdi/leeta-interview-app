import NetworkStatusBarSection from "@/src/components/sections/NetworkStatusBarSection";
import ThemeText from "@/src/components/ui/ThemeText";
import { store } from "@/src/store";
import colors from "@/src/styles/colors";
import fontConfig from "@/src/styles/fonts";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";

import { useFonts } from "expo-font";
import { SplashScreen, Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import { ToastProvider } from "react-native-toast-notifications";
import { Provider as StoreProvider } from "react-redux";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...fontConfig,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  // Early return AFTER all hooks
  if (!loaded && !error) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <StoreProvider store={store}>
          <ToastProvider swipeEnabled offset={100}>
            <NetworkStatusBarSection />
            <StatusBar style="dark" />
            <Tabs
              screenOptions={{
                headerShown: false,
                tabBarActiveBackgroundColor: "#fe723229",
                tabBarLabelPosition: "beside-icon",
                tabBarStyle: {
                  paddingHorizontal: 10,
                  paddingVertical: 10,
                  backgroundColor: "#fff",
                },
                tabBarItemStyle: {
                  borderRadius: 30,
                  marginTop: 10,
                  overflow: "hidden",
                  marginHorizontal: 5,
                },
              }}
              initialRouteName="(order-details)"
            >
              <Tabs.Screen
                options={{
                  sceneStyle: {
                    borderRadius: 20,
                  },

                  tabBarLabel: ({ focused }) =>
                    focused ? (
                      <ThemeText weight="bold" fontSize={13} text="Orders" />
                    ) : undefined,
                  tabBarIcon(props) {
                    return (
                      <FontAwesome5
                        name="border-none"
                        size={20}
                        color={colors.black}
                      />
                    );
                  },
                }}
                name="(order-details)"
              />
              <Tabs.Screen
                options={{
                  tabBarLabel: ({ focused }) =>
                    focused ? (
                      <ThemeText weight="bold" fontSize={13} text="Insights" />
                    ) : undefined,
                  tabBarIcon(props) {
                    return <EvilIcons name="chart" size={30} color="black" />;
                  },
                }}
                name="(sights)"
              />
              <Tabs.Screen
                options={{
                  tabBarLabel: ({ focused }) =>
                    focused ? (
                      <ThemeText weight="bold" fontSize={13} text="Profile" />
                    ) : undefined,
                  tabBarIcon(props) {
                    return <EvilIcons name="user" size={30} color="black" />;
                  },
                }}
                name="(profile)"
              />
            </Tabs>
          </ToastProvider>
        </StoreProvider>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
