import React from "react";
import { View } from "react-native";

import { Button } from "@/components/button";
import { ThemeText } from "@/components/theme-text";
import { globalStyles } from "@/styles/global-styles";

export default function Main() {
  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 12, marginBottom: 8 }}>
        <ThemeText variant="h2">3330</ThemeText>
        <ThemeText variant="h1">034344</ThemeText>
      </View>
      <View style={globalStyles.row}>
        <Button label="C" variant="gray" onPress={() => {}} />
        <Button label="+/-" variant="gray" onPress={() => {}} />
        <Button label="del" variant="gray" onPress={() => {}} />
        <Button label="÷" variant="orange" onPress={() => {}} />
      </View>
      <View style={globalStyles.row}>
        <Button label="7" onPress={() => {}} />
        <Button label="8" onPress={() => {}} />
        <Button label="9" onPress={() => {}} />
        <Button label="x" variant="orange" onPress={() => {}} />
      </View>
      <View style={globalStyles.row}>
        <Button label="4" onPress={() => {}} />
        <Button label="5" onPress={() => {}} />
        <Button label="6" onPress={() => {}} />
        <Button label="-" variant="orange" onPress={() => {}} />
      </View>
      <View style={globalStyles.row}>
        <Button label="1" onPress={() => {}} />
        <Button label="2" onPress={() => {}} />
        <Button label="3" onPress={() => {}} />
        <Button label="+" variant="orange" onPress={() => {}} />
      </View>
      <View style={globalStyles.row}>
        <Button label="0" size="large" onPress={() => {}} />
        <Button label="." onPress={() => {}} />
        <Button label="=" variant="orange" onPress={() => {}} />
      </View>
    </View>
  );
}
