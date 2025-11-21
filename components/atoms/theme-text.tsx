import React from "react";
import { StyleSheet, Text, type TextProps } from "react-native";

import { COLORS } from "@/constants/colors";

interface ThemeTextProps extends TextProps {
  variant?: "h1" | "h2";
}

export const ThemeText = ({
  children,
  style,
  numberOfLines = 1,
  variant = "h1",
  ...props
}: ThemeTextProps) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.text,
        variant === "h1" && styles.h1,
        variant === "h2" && styles.h2,
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    color: COLORS.textPrimary,
  },
  h1: {
    color: COLORS.textPrimary,
    fontSize: 64,
    textAlign: "right",
  },
  h2: {
    color: COLORS.textSecondary,
    fontSize: 32,
    textAlign: "right",
    fontWeight: 300,
  },
});
