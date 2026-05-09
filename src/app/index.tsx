import React from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// Import Expo Vector Icons
import { AntDesign, FontAwesome } from "@expo/vector-icons";

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* App Logo Section */}
          <View style={styles.logoSection}>
            <Image
              source={require("../../assets/images/logo.jpg")}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          {/* Heading and Subheading */}
          <View style={styles.headerSection}>
            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.subtitle}>
              Let's experience the joy of telecare AI.
            </Text>
          </View>

          {/* Input Fields */}
          <View style={styles.formSection}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email id..."
                placeholderTextColor="#A0A0A0"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your password..."
                placeholderTextColor="#A0A0A0"
                secureTextEntry
              />
            </View>
          </View>

          {/* Sign In Button */}
          <Pressable style={styles.signInButton}>
            <Text style={styles.signInButtonText}>Sign In →</Text>
          </Pressable>

          {/* Social Login Icons with Expo Vector Icons */}
          <View style={styles.socialSection}>
            <Pressable style={styles.socialCircle}>
              <FontAwesome name="facebook" size={24} color="black" />
            </Pressable>

            <Pressable style={styles.socialCircle}>
              <AntDesign name="google" size={24} color="black" />
            </Pressable>

            <Pressable style={styles.socialCircle}>
              <FontAwesome name="instagram" size={24} color="black" />
            </Pressable>
          </View>

          {/* Sign up and Forgot Password */}
          <View style={styles.footerSection}>
            <Text style={styles.footerText}>
              Don't have an account?{" "}
              <Text style={styles.boldText}>Sign Up.</Text>
            </Text>
            <Pressable>
              <Text style={styles.forgotPasswordText}>
                Forgot your password?
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: "center",
  },
  logoSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  logoImage: {
    width: 60,
    height: 60,
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#000",
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    marginTop: 10,
    textAlign: "center",
    lineHeight: 22,
  },
  formSection: {
    width: "100%",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderColor: "#EEE",
    borderRadius: 16,
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#000",
    backgroundColor: "#FAFAFA",
  },
  signInButton: {
    backgroundColor: "#000",
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  signInButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },
  socialSection: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 40,
    gap: 15,
  },
  socialCircle: {
    width: 55,
    height: 55,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
  },
  footerSection: {
    marginTop: 40,
    alignItems: "center",
  },
  footerText: {
    color: "#666",
    fontSize: 15,
  },
  boldText: {
    color: "#000",
    fontWeight: "700",
  },
  forgotPasswordText: {
    marginTop: 20,
    color: "#000",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});

export default HomeScreen;
