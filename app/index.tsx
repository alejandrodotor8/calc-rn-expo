import React from "react";
import { View } from "react-native";

import { ThemeText } from "@/components/atoms/theme-text";
import { Button } from "@/components/molecules/button";
import { globalStyles } from "@/styles/global-styles";

export default function Main() {
  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 12, marginBottom: 8 }}>
        <ThemeText variant="h2">3330</ThemeText>
        <ThemeText variant="h1">034344</ThemeText>
      </View>
      <View style={globalStyles.row}>
        <Button label="C" variant="gray" />
        <Button label="+/-" variant="gray" />
        <Button label="del" variant="gray" />
        <Button label="÷" variant="orange" />
      </View>
      <View style={globalStyles.row}>
        <Button label="7" />
        <Button label="8" />
        <Button label="9" />
        <Button label="x" variant="orange" />
      </View>
      <View style={globalStyles.row}>
        <Button label="4" />
        <Button label="5" />
        <Button label="6" />
        <Button label="-" variant="orange" />
      </View>
      <View style={globalStyles.row}>
        <Button label="1" />
        <Button label="2" />
        <Button label="3" />
        <Button label="+" variant="orange" />
      </View>
      <View style={globalStyles.row}>
        <Button label="0" size="large" />
        <Button label="." />
        <Button label="=" variant="orange" />
      </View>
    </View>
  );
}
