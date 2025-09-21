"use client";

import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Heart } from "lucide-react-native";
import versesData from "../../assets/data/verses";
import Colors from "../../constants/Colors";



export default function VersesScreen() {
  const [favorites, setFavorites] = useState(new Set());

  const toggleFavorite = (verseId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(verseId)) {
      newFavorites.delete(verseId);
    } else {
      newFavorites.add(verseId);
    }
    setFavorites(newFavorites);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        style={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Všetky verše</Text>
          <Text style={styles.subtitle}>
            {versesData.length} veršov v kolekcii
          </Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          {versesData.map((verse) => (
            <View key={verse.id} style={styles.verseCard}>
              <Text style={styles.verseText}>"{verse.text}"</Text>
              <View style={styles.verseFooter}>
                <Text style={styles.verseReference}>{verse.adresa}</Text>
                <TouchableOpacity
                  onPress={() => toggleFavorite(verse.id)}
                  style={styles.favoriteButton}
                >
                  <Heart
                    color={favorites.has(verse.id) ? "#ff6b6b" : Colors.white}
                    size={20}
                    fill={favorites.has(verse.id) ? "#ff6b6b" : "transparent"}
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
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
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.white,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  verseCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  verseText: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.white,
    fontStyle: "italic",
    marginBottom: 16,
  },
  verseFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  verseReference: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textSecondary,
  },
  favoriteButton: {
    padding: 4,
  },
});
