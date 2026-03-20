import React, { useMemo } from "react";
import { Alert, SafeAreaView, Share, Text, View, Pressable, ScrollView } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useQuotes } from "../context/QuotesContext";
import { formatShortDate } from "../utils/dates";

const QuoteDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { id } = route.params || {};
  const { quotes, deleteQuote, toggleFavorite, recordView } = useQuotes();

  const quote = useMemo(() => quotes.find((q) => q.id === id), [quotes, id]);

  if (!quote) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#020617", justifyContent: "center" }}>
        <Text style={{ color: "#9CA3AF", textAlign: "center" }}>Quote not found.</Text>
      </SafeAreaView>
    );
  }

  recordView(quote.id);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `“${quote.text}”\n\n${quote.author ? `— ${quote.author}\n\n` : ""}From Motivation Space`
      });
    } catch (e) {
      console.warn("Share failed", e);
    }
  };

  const confirmDelete = () => {
    Alert.alert("Delete quote", "Are you sure you want to delete this quote?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteQuote(quote.id);
          navigation.goBack();
        }
      }
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#020617" }}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 32,
          flexGrow: 1
        }}
      >
        <View style={{ marginBottom: 18 }}>
          <Text style={{ color: "#F9FAFB", fontSize: 22, fontWeight: "700", marginBottom: 6 }}>
            A moment to breathe
          </Text>
          <Text style={{ color: "#6B7280", fontSize: 14 }}>
            Read this slowly. Let every sentence land.
          </Text>
        </View>

        <View
          style={{
            borderRadius: 24,
            padding: 20,
            backgroundColor: "#020617",
            borderWidth: 1,
            borderColor: "#111827",
            marginBottom: 20
          }}
        >
          <Text
            style={{
              color: "#E5E7EB",
              fontSize: 20,
              fontWeight: "600",
              marginBottom: 12,
              lineHeight: 28
            }}
          >
            “{quote.text}”
          </Text>
          <Text style={{ color: "#9CA3AF", fontSize: 15, marginBottom: 12 }}>
            {quote.author ? `— ${quote.author}` : "— Anonymous"}
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {quote.tags?.map((tag) => (
              <View
                key={tag}
                style={{
                  borderRadius: 999,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  backgroundColor: "#020617",
                  borderWidth: 1,
                  borderColor: "#1F2937",
                  marginRight: 6,
                  marginBottom: 6
                }}
              >
                <Text style={{ color: "#9CA3AF", fontSize: 12 }}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 24
          }}
        >
          <View>
            <Text style={{ color: "#6B7280", fontSize: 12, marginBottom: 2 }}>Created</Text>
            <Text style={{ color: "#E5E7EB", fontSize: 13 }}>
              {formatShortDate(quote.createdAt)}
            </Text>
          </View>
          <View>
            <Text style={{ color: "#6B7280", fontSize: 12, marginBottom: 2 }}>Shown</Text>
            <Text style={{ color: "#E5E7EB", fontSize: 13 }}>
              {quote.timesShown} {quote.timesShown === 1 ? "time" : "times"}
            </Text>
          </View>
          {quote.mood && (
            <View>
              <Text style={{ color: "#6B7280", fontSize: 12, marginBottom: 2 }}>Mood</Text>
              <Text style={{ color: "#E5E7EB", fontSize: 13 }}>{quote.mood}</Text>
            </View>
          )}
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 16
          }}
        >
          <Pressable
            onPress={() => toggleFavorite(quote.id)}
            style={({ pressed }) => [
              {
                flex: 1,
                borderRadius: 999,
                paddingVertical: 12,
                marginRight: 10,
                backgroundColor: "#020617",
                borderWidth: 1,
                borderColor: quote.isFavorite ? "#F97316" : "#1F2937",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                opacity: pressed ? 0.9 : 1
              }
            ]}
          >
            <Text
              style={{
                fontSize: 18,
                marginRight: 6,
                color: quote.isFavorite ? "#F97316" : "#4B5563"
              }}
            >
              ★
            </Text>
            <Text style={{ color: "#E5E7EB", fontSize: 14, fontWeight: "500" }}>
              {quote.isFavorite ? "Favorited" : "Mark favorite"}
            </Text>
          </Pressable>

          <Pressable
            onPress={handleShare}
            style={({ pressed }) => [
              {
                flex: 1,
                borderRadius: 999,
                paddingVertical: 12,
                marginLeft: 10,
                backgroundColor: "#38BDF8",
                justifyContent: "center",
                alignItems: "center",
                opacity: pressed ? 0.9 : 1
              }
            ]}
          >
            <Text style={{ color: "#020617", fontSize: 14, fontWeight: "600" }}>Share</Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Pressable
            onPress={() => navigation.navigate("EditQuote", { id: quote.id })}
            style={({ pressed }) => [
              {
                flex: 1,
                borderRadius: 999,
                paddingVertical: 11,
                marginRight: 10,
                borderWidth: 1,
                borderColor: "#1F2937",
                alignItems: "center",
                opacity: pressed ? 0.9 : 1
              }
            ]}
          >
            <Text style={{ color: "#E5E7EB", fontSize: 14 }}>Edit</Text>
          </Pressable>

          <Pressable
            onPress={confirmDelete}
            style={({ pressed }) => [
              {
                flex: 1,
                borderRadius: 999,
                paddingVertical: 11,
                marginLeft: 10,
                borderWidth: 1,
                borderColor: "#7F1D1D",
                alignItems: "center",
                opacity: pressed ? 0.9 : 1
              }
            ]}
          >
            <Text style={{ color: "#F87171", fontSize: 14 }}>Delete</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default QuoteDetailScreen;

