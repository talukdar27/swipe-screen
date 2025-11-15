import React from "react";
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Clientloadingscreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centerContent}>
        <Text style={styles.title}>
          get ready to{"\n"}get ready to find the perfect freelancer
        </Text>
        <Text style={styles.subtitle}>your perfect match is waiting for you</Text>
        <TouchableOpacity onPress={() => {navigation.navigate("StudentSwipeScreen")}} className="m-5 outline-4 outline-white" >
                  <Text style={styles.title}>Go to SwipeScreen</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontFamily: "font-regular",
    fontWeight: "400",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 40,
  },
  subtitle: {
    color: "#fff",
    fontSize: 18,
    fontFamily: "font-regular",
    fontWeight: "400",
    textAlign: "center",
    marginTop: 24,
    opacity: 0.8,
  },
});