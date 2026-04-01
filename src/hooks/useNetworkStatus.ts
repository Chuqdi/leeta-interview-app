import NetInfo, { NetInfoState } from "@react-native-community/netinfo";
import { useEffect, useState } from "react";

interface NetworkStatus {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  type: string | null;
  isWeak: boolean;
  effectiveType: string | null;
}

export const useNetworkStatus = () => {
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>({
    isConnected: true,
    isInternetReachable: null,
    type: null,
    isWeak: false,
    effectiveType: null,
  });

  useEffect(() => {
    // Subscribe to network state updates
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      const isWeak = checkWeakConnection(state);

      setNetworkStatus({
        isConnected: state.isConnected ?? false,
        isInternetReachable: state.isInternetReachable,
        type: state.type,
        isWeak,
        //@ts-ignore
        effectiveType: state.details?.cellularGeneration || null,
      });
    });

    // Cleanup subscription
    return () => unsubscribe();
  }, []);

  // Check if connection is weak based on various factors
  const checkWeakConnection = (state: NetInfoState): boolean => {
    if (!state.isConnected) return false;

    // Check cellular generation (2G is considered weak)
    if (state.type === "cellular" && state.details) {
      const generation = state.details.cellularGeneration;
      if (generation === "2g") return true;
    }

    // Check connection strength (if available)
    if (state.details && "strength" in state.details) {
      const strength = state.details.strength as number;
      // Consider weak if strength is below 30%
      if (strength < 30) return true;
    }

    return false;
  };

  return networkStatus;
};
