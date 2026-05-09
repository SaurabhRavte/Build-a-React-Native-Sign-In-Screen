import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignupHomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* App Logo Section */}
      <View style={styles.logoWrapper}>
        <Image
          source={require("../../assets/images/logo.jpg")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.headerTitle}>Sign Up For Free</Text>
        <Text style={styles.headerSubtitle}>Sign up in 1 minute for free!</Text>

        {/* Input Fields */}
        <View style={styles.form}>
          <Text style={styles.inputLabel}>Email Address</Text>
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons
              name="email-outline"
              size={20}
              color="black"
            />
            <TextInput
              placeholder="Enter your email..."
              placeholderTextColor="#888"
              style={styles.input}
            />
          </View>

          <Text style={styles.inputLabel}>Password</Text>
          <View style={[styles.inputContainer, styles.errorBorder]}>
            <MaterialCommunityIcons
              name="lock-outline"
              size={20}
              color="black"
            />
            <TextInput
              placeholder="••••••••••••••"
              placeholderTextColor="#888"
              secureTextEntry={true}
              style={styles.input}
            />
            <MaterialCommunityIcons name="eye-outline" size={20} color="#888" />
          </View>

          <Text style={styles.inputLabel}>Password Confirmation</Text>
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons
              name="lock-check-outline"
              size={20}
              color="black"
            />
            <TextInput
              placeholder="••••••••••••••"
              placeholderTextColor="#888"
              secureTextEntry={true}
              style={styles.input}
            />
          </View>

          {/* Error Message */}
          <View style={styles.errorBanner}>
            <MaterialCommunityIcons
              name="alert-circle"
              size={18}
              color="black"
            />
            <Text style={styles.errorText}>ERROR: Password do not match!</Text>
          </View>
        </View>

        {/* Action Button */}
        <Pressable style={styles.signupButton}>
          <Text style={styles.signupButtonText}>Sign Up</Text>
          <MaterialCommunityIcons name="arrow-right" size={20} color="white" />
        </Pressable>

        {/* Footer */}
        <Pressable style={styles.footer}>
          <Text style={styles.footerText}>
            Already have an account?{" "}
            <Text style={styles.signInLink}>Sign In.</Text>
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default SignupHomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  logoWrapper: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  logo: {
    width: 60,
    height: 60,
  },
  content: {
    paddingHorizontal: 30,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
    color: "#000",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
    marginTop: 5,
  },
  form: {
    gap: 12,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    marginBottom: -8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    borderWidth: 1,
    borderColor: "#EEE",
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
  },
  errorBorder: {
    borderColor: "#000",
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#000",
  },
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    padding: 12,
    borderRadius: 12,
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#DDD",
  },
  errorText: {
    color: "#000",
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 8,
  },
  signupButton: {
    flexDirection: "row",
    backgroundColor: "#000",
    height: 60,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
    gap: 10,
  },
  signupButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },
  footer: {
    marginTop: 25,
    alignItems: "center",
  },
  footerText: {
    color: "#666",
    fontSize: 14,
  },
  signInLink: {
    color: "#000",
    fontWeight: "800",
    textDecorationLine: "underline",
  },
});
