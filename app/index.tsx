import React from "react";
import { View } from "react-native";

import { ThemeText } from "@/components/atoms/theme-text";
import { globalStyles } from "@/styles/global-styles";

export default function Main() {
  return (
    <View style={globalStyles.calculatorContainer}>
      <ThemeText variant="h1">034344</ThemeText>
      <ThemeText variant="h2">3330</ThemeText>
    </View>
  );
}
