// Minimal React Native screen used while learning state + press handling.
// Drop it into an Expo app and render <CounterScreen /> from App.js.
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CounterScreen() {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tap counter</Text>
      <Text style={styles.count}>{count}</Text>
      <Pressable style={styles.button} onPress={() => setCount((c) => c + 1)}>
        <Text style={styles.buttonText}>Tap me</Text>
      </Pressable>
      <Pressable onPress={() => setCount(0)}>
        <Text style={styles.reset}>Reset</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16, padding: 24 },
  title: { fontSize: 20, fontWeight: "600" },
  count: { fontSize: 56, fontWeight: "700" },
  button: { backgroundColor: "#173f35", paddingHorizontal: 28, paddingVertical: 12, borderRadius: 6 },
  buttonText: { color: "#f3ead2", fontSize: 16, fontWeight: "600" },
  reset: { color: "#6b6552", textDecorationLine: "underline" },
});
