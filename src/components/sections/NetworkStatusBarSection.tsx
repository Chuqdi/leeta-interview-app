import { useNetworkStatus } from "@/src/hooks/useNetworkStatus";
import colors from "@/src/styles/colors";
import { useEffect, useState } from "react";
import { Animated, StyleSheet, Text } from "react-native";

const NetworkStatusBarSection = () => {
  const networkStatus = useNetworkStatus();
  const [slideAnim] = useState(new Animated.Value(-100));
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    if (!networkStatus.isConnected || networkStatus.isWeak) {
      setShowBar(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else if (showBar && networkStatus.isConnected && !networkStatus.isWeak) {
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setShowBar(false);
      });
    }
  }, [networkStatus.isConnected, networkStatus.isWeak]);

  if (!showBar && networkStatus.isConnected && !networkStatus.isWeak) {
    return null;
  }

  const getStatusInfo = () => {
    if (!networkStatus.isConnected) {
      return {
        message: "No Internet Connection",
        backgroundColor: colors.cancelledText,
      };
    }
    if (networkStatus.isWeak) {
      return {
        message: "Weak Connection - Experience may be affected",
        backgroundColor: colors.primary,
      };
    }
    if (networkStatus.isInternetReachable === false) {
      return {
        message: "Connected but no internet access",
        backgroundColor: colors.primary,
      };
    }
    return {
      message: "Connection restored",
      backgroundColor: colors.deliveredText,
    };
  };

  const { message, backgroundColor } = getStatusInfo();

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <Text style={styles.text}>{message}</Text>
      {networkStatus.type && (
        <Text style={styles.subText}>
          {networkStatus.type.toUpperCase()}
          {networkStatus.effectiveType && ` (${networkStatus.effectiveType})`}
        </Text>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingVertical: 12,
    paddingHorizontal: 16,
    paddingTop: 50, // Account for status bar
    zIndex: 9999,
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  subText: {
    color: "#fff",
    fontSize: 11,
    marginTop: 4,
    opacity: 0.9,
  },
});

export default NetworkStatusBarSection;
