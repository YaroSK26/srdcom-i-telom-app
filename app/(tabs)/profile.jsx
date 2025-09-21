"use client";

import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";
import { useAuth, useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { LogOut, User, Mail, Calendar, Settings } from "lucide-react-native";
import Colors from "../../constants/Colors";



export default function ProfileScreen() {
  const { signOut } = useAuth();
  const { user } = useUser();
  const router = useRouter();

  const handleSignOut = () => {
    Alert.alert("Odhlásiť sa", "Ste si istí, že sa chcete odhlásiť?", [
      {
        text: "Zrušiť",
        style: "cancel",
      },
      {
        text: "Odhlásiť",
        style: "destructive",
        onPress: async () => {
          try {
            await signOut();
            router.replace("/(auth)/sign-in");
          } catch (error) {
            console.error("Sign out error:", error);
          }
        },
      },
    ]);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("sk-SK", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        style={styles.container}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Profil</Text>

          {/* User Info Card */}
          <View style={styles.userCard}>
            <View style={styles.avatarContainer}>
              <User color={Colors.white} size={40} />
            </View>
            <Text style={styles.userName}>
              {user?.firstName} {user?.lastName}
            </Text>
            <View style={styles.userInfo}>
              <Mail color={Colors.textSecondary} size={16} />
              <Text style={styles.userEmail}>
                {user?.primaryEmailAddress?.emailAddress}
              </Text>
            </View>
            <View style={styles.userInfo}>
              <Calendar color={Colors.textSecondary} size={16} />
              <Text style={styles.userDate}>
                Člen od{" "}
                {user?.createdAt
                  ? formatDate(new Date(user.createdAt))
                  : "neznámy dátum"}
              </Text>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.actionButton}>
              <Settings color={Colors.white} size={20} />
              <Text style={styles.actionText}>Nastavenia</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.signOutButton]}
              onPress={handleSignOut}
            >
              <LogOut color={Colors.white} size={20} />
              <Text style={styles.actionText}>Odhlásiť sa</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.gradientEnd,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.white,
    marginBottom: 30,
  },
  userCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.buttonBackground,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.white,
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  userEmail: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  userDate: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  actionsContainer: {
    gap: 16,
  },
  actionButton: {
    backgroundColor: Colors.buttonBackground,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  signOutButton: {
    backgroundColor: "rgba(255, 107, 107, 0.2)",
    borderColor: "rgba(255, 107, 107, 0.3)",
  },
  actionText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
  },
});
