import React, { useState } from "react";
import { Platform, SafeAreaView, Text, TextInput, View, Pressable } from "react-native";
import { useQuotes } from "../context/QuotesContext";

const SettingsScreen = () => {
  const { notificationTime, scheduleDailyNotification } = useQuotes();
  const [time, setTime] = useState(notificationTime);
  const [status, setStatus] = useState("");

  const handleSaveTime = async () => {
    const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.test(time);
    if (!match) {
      setStatus("Use 24h format HH:MM, e.g. 09:00");
      return;
    }
    setStatus("Saving…");
    await scheduleDailyNotification(time);
    setStatus("Daily reminder updated");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#020617" }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
        <Text style={{ color: "#F9FAFB", fontSize: 24, fontWeight: "700", marginBottom: 6 }}>
          Settings
        </Text>
        <Text style={{ color: "#6B7280", fontSize: 14, marginBottom: 24 }}>
          Adjust gentle reminders. The app follows your device light/dark mode automatically.
        </Text>

        <View
          style={{
            borderRadius: 18,
            padding: 16,
            backgroundColor: "#020617",
            borderWidth: 1,
            borderColor: "#111827",
            marginBottom: 18
          }}
        >
          <Text style={{ color: "#9CA3AF", fontSize: 13, marginBottom: 8 }}>
            Daily quote reminder
          </Text>
          <Text style={{ color: "#6B7280", fontSize: 13, marginBottom: 10 }}>
            Choose when you’d like a small nudge to open your quote of the day.
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 10
            }}
          >
            <TextInput
              value={time}
              onChangeText={setTime}
              placeholder="09:00"
              placeholderTextColor="#4B5563"
              keyboardType={Platform.OS === "ios" ? "numbers-and-punctuation" : "numeric"}
              style={{
                flex: 0.4,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: "#111827",
                paddingHorizontal: 12,
                paddingVertical: 8,
                color: "#E5E7EB",
                fontSize: 16,
                marginRight: 12
              }}
            />
            <Pressable
              onPress={handleSaveTime}
              style={({ pressed }) => [
                {
                  flex: 1,
                  borderRadius: 999,
                  paddingVertical: 10,
                  alignItems: "center",
                  backgroundColor: "#38BDF8",
                  opacity: pressed ? 0.9 : 1
                }
              ]}
            >
              <Text style={{ color: "#020617", fontSize: 14, fontWeight: "600" }}>
                Save reminder
              </Text>
            </Pressable>
          </View>
          {!!status && (
            <Text style={{ color: "#9CA3AF", fontSize: 12, marginTop: 2 }}>{status}</Text>
          )}
        </View>

        <View
          style={{
            borderRadius: 18,
            padding: 16,
            backgroundColor: "#020617",
            borderWidth: 1,
            borderColor: "#111827"
          }}
        >
          <Text style={{ color: "#9CA3AF", fontSize: 13, marginBottom: 6 }}>About</Text>
          <Text style={{ color: "#E5E7EB", fontSize: 14, marginBottom: 6 }}>
            Motivation Space is designed for shared devices. Anyone can write, and anyone can read.
          </Text>
          <Text style={{ color: "#6B7280", fontSize: 13 }}>
            Everything stays on this device only. No accounts, no cloud, just words that make hard
            days softer.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SettingsScreen;

