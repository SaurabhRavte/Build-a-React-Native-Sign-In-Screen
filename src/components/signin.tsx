import {
  AntDesign,
  Feather,
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import React from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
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
              <View style={styles.inputWrapper}>
                <Feather
                  name="mail"
                  size={20}
                  color="black"
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email id..."
                  placeholderTextColor="#A0A0A0"
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrapper}>
                <Feather
                  name="lock"
                  size={20}
                  color="black"
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password..."
                  placeholderTextColor="#A0A0A0"
                  secureTextEntry={true}
                />
                <Ionicons name="eye-outline" size={22} color="#A0A0A0" />
              </View>
            </View>
          </View>

          {/* Sign In Button */}
          <Pressable style={styles.signInButton}>
            <Text style={styles.signInButtonText}>Sign In</Text>
            <MaterialCommunityIcons
              name="arrow-right"
              size={20}
              color="white"
            />
          </Pressable>

          {/* Social Login Icons */}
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
    paddingHorizontal: 28,
    paddingVertical: 40,
    justifyContent: "center",
  },
  logoSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  logoImage: {
    width: 65,
    height: 65,
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 35,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#000",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: "#777",
    marginTop: 8,
    textAlign: "center",
    lineHeight: 22,
  },
  formSection: {
    width: "100%",
  },
  inputContainer: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    height: 58,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    borderRadius: 18,
    paddingHorizontal: 18,
    backgroundColor: "#F9F9F9",
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: "100%",
    fontSize: 16,
    color: "#000",
  },
  signInButton: {
    flexDirection: "row",
    backgroundColor: "#000",
    height: 60,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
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
    marginTop: 35,
    gap: 18,
  },
  socialCircle: {
    width: 58,
    height: 58,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  footerSection: {
    marginTop: 35,
    alignItems: "center",
  },
  footerText: {
    color: "#777",
    fontSize: 15,
  },
  boldText: {
    color: "#000",
    fontWeight: "800",
    textDecorationLine: "underline",
  },
  forgotPasswordText: {
    marginTop: 18,
    color: "#000",
    fontWeight: "600",
    fontSize: 14,
  },
});

export default HomeScreen;
