import { useState, useCallback, useEffect } from "react";
import { View, Text, ScrollView, RefreshControl } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@expo/vector-icons/Ionicons";
import Colors from "../../constants/Colors";

const versesData = [
  {
    id: "Jn3:16",
    adresa: "Ján 3:16",
    text: "Veď Boh tak miloval svet, že dal svojho jednorodeného Syna, aby nezahynul nik, kto v neho verí, ale aby mal večný život.",
  },
  {
    id: "Ž119:105",
    adresa: "Žalm 119:105",
    text: "Tvoje slovo je svetlom pre moje nohy a pochodeňou na mojich chodníkoch.",
  },
  {
    id: "Rim8:28",
    adresa: "Rimanom 8:28",
    text: "Vieme, že tým, čo milujú Boha, všetko slúži na dobré, tým, čo sú povolaní podľa jeho predsavzatia.",
  },
  {
    id: "Flp4:13",
    adresa: "Filipanom 4:13",
    text: "Všetko môžem v Kristovi, ktorý ma posilňuje.",
  },
  {
    id: "Mt28:20",
    adresa: "Matúš 28:20",
    text: "A hľa, ja som s vami po všetky dni až do konca sveta.",
  },
  {
    id: "Ž23:1",
    adresa: "Žalm 23:1",
    text: "Hospodin je môj pastier, nič mi nechýba.",
  },
  {
    id: "Jer29:11",
    adresa: "Jeremiáš 29:11",
    text: "Veď ja poznám úmysly, ktoré mám s vami — úmysly pokoja a nie nešťastia: dám vám budúcnosť a nádej, znie výrok Hospodina.",
  },
  {
    id: "Prísl3:5",
    adresa: "Príslovia 3:5",
    text: "Dôveruj celým srdcom Hospodinovi, na svoju rozumnosť sa nespoliehaj.",
  },
  {
    id: "Iz41:10",
    adresa: "Izaiáš 41:10",
    text: "Neboj sa, veď som s tebou, nebuď ustráchaný, lebo ja som tvoj Boh. Posilním ťa, áno, pomôžem ti a podopriem ťa svojou spásonosnou pravicou.",
  },
  {
    id: "1Kor13:4-5",
    adresa: "1. Korinťanom 13:4-5",
    text: "Láska je trpezlivá, láska je dobrotivá; nezávidí, nevypína sa, nerozčuľuje sa, nemyslí na zlé.",
  },
  {
    id: "Ef2:8",
    adresa: "Efezanom 2:8",
    text: "Veď spasení ste milosťou skrze vieru. A to nie je z vás, je to Boží dar.",
  },
  {
    id: "Rim10:9",
    adresa: "Rimanom 10:9",
    text: "Ak teda svojimi ústami vyznáš, že Ježiš je Pán, a vo svojom srdci uveríš, že ho Boh vzkriesil z mŕtvych, budeš spasený.",
  },
  {
    id: "2Tim1:7",
    adresa: "2. Timotejovi 1:7",
    text: "Veď Boh nám nedal ducha bojazlivosti, ale ducha sily, lásky a rozvahy.",
  },
  {
    id: "Mt11:28",
    adresa: "Matúš 11:28",
    text: "Poďte ku mne všetci, ktorí sa namáhate a ste preťažení, a ja vám dám odpočinok.",
  },
  {
    id: "Jn14:6",
    adresa: "Ján 14:6",
    text: "Ježiš mu povedal: Ja som cesta, pravda a život. Nik neprichádza k Otcovi, ak len nie skrze mňa.",
  },
];

export default function HomeScreen() {
  const [dailyVerse, setDailyVerse] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const getDailyVerse = useCallback(() => {
    const today = new Date();
    const startOfYear = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - startOfYear.getTime();
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

    const verseIndex = dayOfYear % versesData.length;
    return versesData[verseIndex];
  }, []);

  useEffect(() => {
    setDailyVerse(getDailyVerse());
  }, [getDailyVerse]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setDailyVerse(getDailyVerse());
      setRefreshing(false);
    }, 1000);
  }, [getDailyVerse]);

  const formatDate = () => {
    const today = new Date();
    return today.toLocaleDateString("sk-SK", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!dailyVerse) {
    return (
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: Colors.white, fontSize: 18, fontWeight: "500" }}>
          Načítavam...
        </Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientEnd]}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 40 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={{ marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: Colors.white,
              marginBottom: 8,
            }}
          >
            Dobrý deň, priateľ!
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="calendar-outline" size={16} color={Colors.white} />
            <Text
              style={{
                fontSize: 16,
                color: Colors.textSecondary,
                textTransform: "capitalize",
              }}
            >
              {formatDate()}
            </Text>
          </View>
        </View>

        {/* Daily Verse Card */}
        <View
          style={{
            backgroundColor: Colors.cardBackground,
            borderRadius: 16,
            padding: 24,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: Colors.borderColor,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <Ionicons name="book-outline" size={24} color={Colors.white} />
            <Text
              style={{
                fontSize: 20,
                fontWeight: "bold",
                color: Colors.white,
              }}
            >
              Dnešný verš
            </Text>
          </View>

          <Text
            style={{
              fontSize: 18,
              lineHeight: 28,
              color: Colors.white,
              fontStyle: "italic",
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            "{dailyVerse.text}"
          </Text>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: Colors.textSecondary,
              }}
            >
              {dailyVerse.adresa}
            </Text>
            <Ionicons name="heart-outline" size={20} color={Colors.white} />
          </View>
        </View>

        {/* Stats Card */}
        <View
          style={{
            backgroundColor: Colors.cardBackground,
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: Colors.borderColor,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              color: Colors.white,
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            Vaša duchovná cesta
          </Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
            }}
          >
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "bold",
                  color: Colors.white,
                }}
              >
                1
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  marginTop: 4,
                  color: Colors.textSecondary,
                }}
              >
                Dní s nami
              </Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "bold",
                  color: Colors.white,
                }}
              >
                {versesData.length}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  marginTop: 4,
                  color: Colors.textSecondary,
                }}
              >
                Veršov v kolekcii
              </Text>
            </View>
          </View>
        </View>

        {/* Inspiration Message */}
        <View
          style={{
            backgroundColor: Colors.cardBackground,
            borderRadius: 16,
            padding: 20,
            borderWidth: 1,
            borderColor: Colors.borderColor,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              textAlign: "center",
              fontStyle: "italic",
              color: Colors.textSecondary,
            }}
          >
            "Každý nový deň je príležitosť na rast vo viere a láske."
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
