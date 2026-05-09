import { MaterialCommunityIcons } from "@expo/vector-icons";

import { Pressable, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ForgotPasswordHomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        {/* Header Section */}
        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.subtitle}>
          Select which methods you'd like to reset.
        </Text>

        <View style={styles.methodsList}>
          {/* Email Option - Styled as Selected/Active */}
          <View style={[styles.methodCard, styles.selectedMethodCard]}>
            <View style={[styles.iconContainer, styles.selectedIconContainer]}>
              <MaterialCommunityIcons
                name="email-outline"
                size={24}
                color="white"
              />
            </View>
            <View style={styles.methodTextContent}>
              <Text style={styles.methodTitle}>Email Address</Text>
              <Text style={styles.methodSubtitle}>
                Send via email address securely.
              </Text>
            </View>
          </View>

          {/* 2FA Option */}
          <View style={styles.methodCard}>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="cellphone-lock"
                size={24}
                color="black"
              />
            </View>
            <View style={styles.methodTextContent}>
              <Text style={styles.methodTitle}>2 Factor Authentication</Text>
              <Text style={styles.methodSubtitle}>Send via 2FA securely.</Text>
            </View>
          </View>

          {/* Authenticator Option */}
          <View style={styles.methodCard}>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="shield-lock-outline"
                size={24}
                color="black"
              />
            </View>
            <View style={styles.methodTextContent}>
              <Text style={styles.methodTitle}>Google Authenticator</Text>
              <Text style={styles.methodSubtitle}>
                Send via authenticator securely.
              </Text>
            </View>
          </View>
        </View>

        {/* Action Button */}
        <Pressable style={styles.resetButton}>
          <Text style={styles.resetButtonText}>Reset Password</Text>
          <MaterialCommunityIcons name="arrow-right" size={22} color="white" />
        </Pressable>
      </View>

      {/* Decorative Background Icon */}
      <View style={styles.backgroundDecoration}>
        <MaterialCommunityIcons
          name="lock-outline"
          size={220}
          color="#F8F8F8"
        />
      </View>
    </SafeAreaView>
  );
};

export default ForgotPasswordHomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    paddingHorizontal: 28,
    marginTop: 60,
    zIndex: 2,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#000",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#777",
    marginTop: 10,
    marginBottom: 45,
  },
  methodsList: {
    gap: 18,
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0F0F0",
    // Modern elevation/shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  selectedMethodCard: {
    borderColor: "#000",
    borderWidth: 1.5,
    backgroundColor: "#FFFFFF",
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },
  selectedIconContainer: {
    backgroundColor: "#000",
  },
  methodTextContent: {
    marginLeft: 16,
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
  },
  methodSubtitle: {
    fontSize: 13,
    color: "#888",
    marginTop: 3,
  },
  resetButton: {
    flexDirection: "row",
    backgroundColor: "#000",
    height: 62,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 45,
    gap: 12,
  },
  resetButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },
  backgroundDecoration: {
    position: "absolute",
    bottom: -60,
    right: -40,
    zIndex: 1,
  },
});
