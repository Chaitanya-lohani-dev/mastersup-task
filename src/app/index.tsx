import { supabase } from "@/lib/supabase";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { useEffect } from "react";

export default function LoginScreen() {
  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        router.replace("/onboarding");
      }
    };

    checkSession();
  }, []);

  const handleGoogleLogin = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
        skipBrowserRedirect: true,
      },
    });

    if (error) {
      console.log(error);
      return;
    }

    if (data?.url) {
      window.location.href = data.url;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.phoneFrame}>
        <View style={styles.content}>
          <Text style={styles.logo}>MastersUp</Text>

          <Text style={styles.heading}>
            Welcome Back
          </Text>

          <Text style={styles.subheading}>
            Sign in with Google to continue your learning journey.
          </Text>

          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleLogin}
          >
            <Text style={styles.googleButtonText}>
              Continue with Google
            </Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            React Native + Expo + Supabase
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  phoneFrame: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 32,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },

  content: {
    alignItems: "center",
  },

  logo: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2563EB",
    marginBottom: 24,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },

  subheading: {
    fontSize: 16,
    textAlign: "center",
    color: "#6B7280",
    marginBottom: 40,
    lineHeight: 24,
  },

  googleButton: {
    backgroundColor: "#2563EB",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  googleButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  footer: {
    marginTop: 32,
    color: "#9CA3AF",
    fontSize: 12,
  },
});