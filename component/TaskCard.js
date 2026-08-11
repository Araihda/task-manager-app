import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function TaskCard({ task }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.category}>{task.category}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1.5,
    borderColor: "#E8B99A",
    backgroundColor: "#FBF6F0",
    borderRadius: 20,
    paddingVertical: 22,
    paddingHorizontal: 18,
    marginBottom: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },
  category: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
});
