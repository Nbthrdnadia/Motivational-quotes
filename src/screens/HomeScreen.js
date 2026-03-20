import React, { useMemo, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  Text,
  TextInput,
  View,
  Pressable,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useQuotes } from "../context/QuotesContext";
import QuoteCard from "../components/QuoteCard";
import TagPill from "../components/TagPill";

const HomeScreen = () => {
  const navigation = useNavigation();
  const { quotes, favorites, quoteOfTheDayId, pickQuoteOfTheDay, toggleFavorite } = useQuotes();
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("all");

  const allTags = useMemo(() => {
    const set = new Set();
    quotes.forEach((q) => (q.tags || []).forEach((t) => set.add(t)));
    return Array.from(set);
  }, [quotes]);

  const filtered = useMemo(() => {
    return quotes.filter((q) => {
      const textMatch =
        !search ||
        q.text.toLowerCase().includes(search.toLowerCase()) ||
        (q.author || "").toLowerCase().includes(search.toLowerCase());
      const tagMatch =
        activeTag === "all" || (q.tags || []).map((t) => t.toLowerCase()).includes(activeTag);
      return textMatch && tagMatch;
    });
  }, [quotes, search, activeTag]);

  const quoteOfTheDay = useMemo(
    () => quotes.find((q) => q.id === quoteOfTheDayId),
    [quotes, quoteOfTheDayId]
  );

  const handleOpenQuoteOfTheDay = () => {
    if (!quotes.length) return;
    if (!quoteOfTheDay) {
      pickQuoteOfTheDay();
      return;
    }
    navigation.navigate("QuoteDetail", { id: quoteOfTheDay.id });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#020617" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={{ paddingHorizontal: 20, paddingTop: 8, flex: 1 }}>
          <Text style={{ color: "#9CA3AF", fontSize: 14, marginBottom: 4 }}>
            Welcome to
          </Text>
          <Text style={{ color: "#F9FAFB", fontSize: 28, fontWeight: "700", marginBottom: 12 }}>
            Motivation Space
          </Text>
          <Text style={{ color: "#6B7280", fontSize: 14, marginBottom: 16 }}>
            Write something kind and powerful so anyone using this device can breathe, reflect, and
            feel lighter.
          </Text>

          <Pressable
            onPress={handleOpenQuoteOfTheDay}
            style={({ pressed }) => [
              {
                borderRadius: 24,
                padding: 18,
                marginBottom: 18,
                backgroundColor: "#0B1020",
                borderWidth: 1,
                borderColor: "#1F2937",
                opacity: pressed ? 0.9 : 1
              }
            ]}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 6
              }}
            >
              <Text style={{ color: "#38BDF8", fontSize: 13, fontWeight: "600" }}>
                QUOTE OF THE DAY
              </Text>
              <Text style={{ color: "#6B7280", fontSize: 12 }}>
                {favorites.length ? "From your favorites" : "From all quotes"}
              </Text>
            </View>
            {quoteOfTheDay ? (
              <>
                <Text
                  style={{
                    color: "#E5E7EB",
                    fontSize: 18,
                    fontWeight: "600",
                    marginBottom: 8
                  }}
                  numberOfLines={3}
                >
                  “{quoteOfTheDay.text}”
                </Text>
                <Text style={{ color: "#9CA3AF", fontSize: 13 }}>
                  {quoteOfTheDay.author ? `— ${quoteOfTheDay.author}` : "— Anonymous"}
                </Text>
              </>
            ) : (
              <Text style={{ color: "#9CA3AF", fontSize: 14 }}>
                No quote chosen yet. Tap to pick a gentle reminder for today.
              </Text>
            )}
          </Pressable>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 14,
              paddingVertical: 10,
              borderRadius: 16,
              backgroundColor: "#020617",
              borderWidth: 1,
              borderColor: "#111827",
              marginBottom: 12
            }}
          >
            <Text style={{ color: "#4B5563", marginRight: 8 }}>🔍</Text>
            <TextInput
              placeholder="Search by words or author"
              placeholderTextColor="#4B5563"
              value={search}
              onChangeText={setSearch}
              style={{ flex: 1, color: "#E5E7EB", fontSize: 14 }}
            />
          </View>

          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 110, paddingTop: 4 }}
            ListHeaderComponent={
              <View style={{ marginBottom: 12 }}>
                <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                  <TagPill
                    label="All"
                    active={activeTag === "all"}
                    onPress={() => setActiveTag("all")}
                  />
                  {allTags.map((tag) => (
                    <TagPill
                      key={tag}
                      label={tag}
                      active={activeTag === tag.toLowerCase()}
                      onPress={() => setActiveTag(tag.toLowerCase())}
                    />
                  ))}
                </View>
              </View>
            }
            ListEmptyComponent={
              <View style={{ paddingTop: 32, alignItems: "center" }}>
                <Text style={{ color: "#6B7280", fontSize: 14, textAlign: "center" }}>
                  No quotes yet. Start by writing a message that you wish someone had told you on a
                  hard day.
                </Text>
              </View>
            }
            renderItem={({ item }) => (
              <QuoteCard
                quote={item}
                onPress={() => navigation.navigate("QuoteDetail", { id: item.id })}
                onToggleFavorite={() => toggleFavorite(item.id)}
              />
            )}
          />

          <Pressable
            onPress={() => navigation.navigate("EditQuote")}
            style={({ pressed }) => [
              {
                position: "absolute",
                right: 20,
                bottom: 26,
                borderRadius: 999,
                paddingHorizontal: 22,
                paddingVertical: 14,
                backgroundColor: "#38BDF8",
                shadowColor: "#38BDF8",
                shadowOffset: { width: 0, height: 12 },
                shadowOpacity: 0.35,
                shadowRadius: 20,
                elevation: 8,
                opacity: pressed ? 0.9 : 1,
                flexDirection: "row",
                alignItems: "center"
              }
            ]}
          >
            <Text style={{ color: "#020617", fontSize: 16, fontWeight: "700", marginRight: 6 }}>
              +
            </Text>
            <Text style={{ color: "#020617", fontSize: 14, fontWeight: "600" }}>
              New quote
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default HomeScreen;

