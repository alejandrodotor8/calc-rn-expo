import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { globalStyles } from "@/styles/global-styles";
import "react-native-reanimated";

export default function AppLayout() {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        globalStyles.background,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <StatusBar style="light" />
      <Slot />
    </View>
  );
}
