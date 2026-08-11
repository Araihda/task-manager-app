import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CategoryCard({ category }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <Text style={styles.name}>{category.name}</Text>
      <Text style={styles.count}>{category.taskCount} Tasks</Text>
      <Image
        source={category.image}
        style={styles.characterImage}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 170,
    height: 190,
    borderRadius: 24,
    backgroundColor: "#F8F1E8",
    padding: 16,
    marginRight: 14,
    justifyContent: "flex-start",
  },
  characterImage: {
    position: "absolute",
    bottom: 12,
    right: 8,
    width: 110,
    height: 110,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },
  count: {
    fontSize: 13,
    color: "#777",
    marginTop: 2,
  },
});
