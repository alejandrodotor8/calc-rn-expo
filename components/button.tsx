import * as Haptics from "expo-haptics";
import React, { memo } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { COLORS } from "@/constants/colors";

const backgroundColor = {
  orange: COLORS.orange,
  gray: COLORS.lightGray,
  darkGray: COLORS.darkGray,
};
const textColor = {
  orange: COLORS.textPrimary,
  gray: COLORS.darkGray,
  darkGray: COLORS.textPrimary,
};

interface ButtonProps {
  label: string;
  variant?: "orange" | "gray" | "darkGray";
  size?: "small" | "large";
  onPress: () => void;
}

export const Button = memo(
  ({ label, variant = "darkGray", size = "small", onPress }: ButtonProps) => {
    return (
      <Pressable
        onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid)}
        onPress={onPress}
        style={({ pressed }) => [
          styles.container,
          styles[size],
          {
            backgroundColor: backgroundColor[variant] + (pressed ? "99" : ""),
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}
      >
        <Text style={[styles.text, { color: textColor[variant] }]}>
          {label}
        </Text>
      </Pressable>
    );
  }
);

Button.displayName = "Button";

const styles = StyleSheet.create({
  container: {
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  small: {
    width: "23%",
    aspectRatio: 1,
    marginHorizontal: "1%",
  },
  large: {
    width: "46%",
    aspectRatio: 2,
    marginHorizontal: "2%",
  },
  text: {
    color: COLORS.textPrimary,
    fontSize: 30,
  },
});
