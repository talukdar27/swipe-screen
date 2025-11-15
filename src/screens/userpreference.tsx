import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function UserPreferenceScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centerContent}>
        <Text style={styles.title}>choose your{"\n"}hustle</Text>
        <TouchableOpacity
          style={styles.optionButton}
          onPress={() => navigation.navigate("FreelancerLoading")}
        >
          <Text style={styles.optionText}>freelancer</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optionButton}
          onPress={() => navigation.navigate("Clientloading")}
        >
          <Text style={styles.optionText}>client</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "flex-start",
  },
  centerContent: {
    alignItems: "center",
    marginTop: 210,
  },
  title: {
    color: "#fff",
    fontSize: 36,
    fontFamily: "font-regular",
    fontWeight: "400",
    textAlign: "center",
    marginBottom: 48,
    lineHeight: 40,
  },
  optionButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 48,
    marginVertical: 10,
    width: 220,
    alignItems: "center",
  },
  optionText: {
    color: "#000",
    fontSize: 20,
    fontFamily: "font-regular",
    fontWeight: "400",
  }
});