import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CategoryCard from "./component/Categorycard";
import TaskCard from "./component/TaskCard";
import { categories } from "./data/categories";
import { tasks } from "./data/tasks";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Hello , Devs</Text>
              <Text style={styles.subtitle}>{tasks.length} tasks today</Text>
            </View>
            <Image
              source={require("./assets/Profile Image.png")}
              style={styles.profileImage}
            />
          </View>

          <View style={styles.searchRow}>
            <View style={styles.searchBar}>
              <Ionicons name="search" size={18} color="#999" />
              <TextInput
                placeholder="Search"
                placeholderTextColor="#999"
                style={styles.searchInput}
              />
            </View>
            <TouchableOpacity style={styles.filterButton}>
              <Image
                source={require("./assets/Filter.png")}
                style={styles.filterIcon}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </ScrollView>

          <Text style={styles.sectionTitle}>Ongoing Task</Text>
          <View style={styles.taskList}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3E8DC",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  greeting: {
    fontSize: 30,
    fontWeight: "800",
    color: "#222",
  },
  subtitle: {
    fontSize: 13,
    color: "#888",
    marginTop: 4,
  },
  profileImage: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 26,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FBF6F0",
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 50,
    marginRight: 10,
  },
  searchInput: {
    marginLeft: 8,
    fontSize: 14,
    flex: 1,
    color: "#333",
  },
  filterButton: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: "#F4623A",
    alignItems: "center",
    justifyContent: "center",
  },
  filterIcon: {
    width: 22,
    height: 22,
    tintColor: "#fff",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
    marginBottom: 14,
  },
  categoryList: {
    paddingRight: 20,
    marginBottom: 30,
  },
  taskList: {
    marginTop: 2,
  },
});
