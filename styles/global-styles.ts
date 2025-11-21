import { StyleSheet } from "react-native";

import { COLORS } from "@/constants/colors";

export const globalStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  calculatorContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
});
