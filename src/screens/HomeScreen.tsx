import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Dimensions } from "react-native";

const { height } = Dimensions.get("window");

export default function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Centered "welcome to" and "hustlr" */}
      <View style={styles.centerContainer}>
        <Text style={styles.welcome}>welcome to</Text>
        <Text style={styles.title}>hustlr</Text>
      </View>
      {/* Bottom half: subtitle */}
      <View style={styles.bottomHalf}>
        <Text style={styles.subtitle}>
          real opportunities{"\n"}for real hustlers
        </Text>
      </View>
      {/* Button at the bottom */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("UserPreference")}
      >
        <Text style={styles.buttonText}>
          let’s get started <Text style={styles.arrow}>→</Text>
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "flex-end",
  },
  centerContainer: {
    position: "absolute",
    top: height * 0.30, // Adjust for vertical centering
    width: "100%",
    alignItems: "center",
  },
  welcome: {
    color: "#fff",
    fontSize: 28,
    fontFamily: "font-regular",
    fontWeight: "400",
    marginBottom: 8,
  },
  title: {
    color: "#fff",
    fontSize: 48,
    fontFamily: "font-bold",
    fontWeight: "500",
    marginBottom: 0,
  },
  bottomHalf: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 200, // Space above the button
  },
  subtitle: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "font-regular",
    fontWeight: "400",
    textAlign: "center",
    lineHeight: 24,
  },
  button: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingVertical: 30,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderWidth: 1,
    borderColor: "#fff",
  },
  buttonText: {
    color: "#000",
    fontSize: 18,
    fontFamily: "font-regular",
    fontWeight: "400",
    letterSpacing: 0.5,
  },
  arrow: {
    fontSize: 20,
    marginLeft: 8,
  },
});