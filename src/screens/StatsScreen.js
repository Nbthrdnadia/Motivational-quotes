import React, { useMemo } from "react";
import { SafeAreaView, Text, View } from "react-native";
import { useQuotes } from "../context/QuotesContext";

const StatCard = ({ label, value, subtitle }) => {
  return (
    <View
      style={{
        flex: 1,
        borderRadius: 18,
        padding: 16,
        backgroundColor: "#020617",
        borderWidth: 1,
        borderColor: "#111827",
        marginBottom: 14,
        marginRight: 10
      }}
    >
      <Text style={{ color: "#6B7280", fontSize: 12, marginBottom: 4 }}>{label}</Text>
      <Text style={{ color: "#F9FAFB", fontSize: 20, fontWeight: "700", marginBottom: 4 }}>
        {value}
      </Text>
      {subtitle && <Text style={{ color: "#6B7280", fontSize: 12 }}>{subtitle}</Text>}
    </View>
  );
};

const StatsScreen = () => {
  const {
    quotes,
    currentStreak,
    longestStreak,
    totalViews,
    totalQuotesCreated,
    favorites
  } = useQuotes();

  const moodCounts = useMemo(() => {
    const counts = {};
    quotes.forEach((q) => {
      if (!q.mood) return;
      counts[q.mood] = (counts[q.mood] || 0) + 1;
    });
    return counts;
  }, [quotes]);

  const topMood = useMemo(() => {
    let best = null;
    let bestCount = 0;
    Object.entries(moodCounts).forEach(([mood, count]) => {
      if (count > bestCount) {
        best = mood;
        bestCount = count;
      }
    });
    return best ? `${best} (${bestCount})` : "—";
  }, [moodCounts]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#020617" }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24, flex: 1 }}>
        <Text style={{ color: "#F9FAFB", fontSize: 24, fontWeight: "700", marginBottom: 6 }}>
          Your kindness in numbers
        </Text>
        <Text style={{ color: "#6B7280", fontSize: 14, marginBottom: 20 }}>
          Every quote is a tiny light. These are all the lights you’ve turned on.
        </Text>

        <View style={{ flexDirection: "row", marginBottom: 4 }}>
          <StatCard
            label="Quotes written"
            value={totalQuotesCreated}
            subtitle={`${quotes.length} currently saved`}
          />
          <StatCard
            label="Favorites"
            value={favorites.length}
            subtitle="Saved as daily reminders"
          />
        </View>

        <View style={{ flexDirection: "row", marginBottom: 4 }}>
          <StatCard
            label="Current streak"
            value={`${currentStreak}d`}
            subtitle="Days in a row being kind"
          />
          <StatCard
            label="Longest streak"
            value={`${longestStreak}d`}
            subtitle="Your best run so far"
          />
        </View>

        <View style={{ flexDirection: "row", marginBottom: 4 }}>
          <StatCard
            label="Reads"
            value={totalViews}
            subtitle="How many times quotes were opened"
          />
          <StatCard label="Most used mood" value={topMood} />
        </View>

        <View
          style={{
            marginTop: 18,
            borderRadius: 18,
            padding: 16,
            backgroundColor: "#020617",
            borderWidth: 1,
            borderColor: "#111827"
          }}
        >
          <Text style={{ color: "#9CA3AF", fontSize: 14, marginBottom: 6 }}>
            A gentle reminder
          </Text>
          <Text style={{ color: "#E5E7EB", fontSize: 14, lineHeight: 20 }}>
            These numbers aren’t here to judge you. They’re here to show how often you chose
            softness instead of silence. Even one quote can make a long day feel lighter.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default StatsScreen;

