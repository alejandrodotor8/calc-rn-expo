import * as NavigationBar from "expo-navigation-bar";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { globalStyles } from "@/styles/global-styles";
import "react-native-reanimated";

const isAndroid = Platform.OS === "android";
if (isAndroid) {
  NavigationBar.setBackgroundColorAsync("black");
}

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
