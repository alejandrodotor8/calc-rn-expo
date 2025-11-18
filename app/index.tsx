import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Main() {
  return (
    <View style={styles.main}>
      <Text style={styles.text}>Main</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    backgroundColor: "black",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
