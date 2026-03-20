import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
  Pressable
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useQuotes } from "../context/QuotesContext";

const defaultMoods = ["hopeful", "calm", "brave", "grateful", "gentle"];

const EditQuoteScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { quotes, addQuote, updateQuote } = useQuotes();
  const editingId = route.params?.id;

  const existing = editingId ? quotes.find((q) => q.id === editingId) : null;

  const [text, setText] = useState(existing?.text || "");
  const [author, setAuthor] = useState(existing?.author || "");
  const [tagsInput, setTagsInput] = useState((existing?.tags || []).join(", "));
  const [mood, setMood] = useState(existing?.mood || "");
  const [isFavorite, setIsFavorite] = useState(existing?.isFavorite || false);

  useEffect(() => {
    navigation.setOptions({
      title: editingId ? "Edit quote" : "Write quote"
    });
  }, [navigation, editingId]);

  const handleSave = () => {
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (!text.trim()) {
      return;
    }

    if (editingId) {
      updateQuote(editingId, {
        text,
        author,
        tags,
        mood: mood || null,
        isFavorite
      });
    } else {
      addQuote({
        text,
        author,
        tags,
        mood: mood || null,
        isFavorite
      });
    }

    navigation.goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#020617" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 16,
            paddingBottom: 32
          }}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={{ color: "#F9FAFB", fontSize: 24, fontWeight: "700", marginBottom: 4 }}>
            Write for someone tired
          </Text>
          <Text style={{ color: "#6B7280", fontSize: 14, marginBottom: 20 }}>
            Imagine they are overwhelmed and scrolling. What would you say to help them breathe and
            feel less alone?
          </Text>

          <View
            style={{
              borderRadius: 20,
              padding: 16,
              backgroundColor: "#020617",
              borderWidth: 1,
              borderColor: "#111827",
              marginBottom: 18
            }}
          >
            <Text style={{ color: "#9CA3AF", fontSize: 13, marginBottom: 6 }}>Your words</Text>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Write your quote or gentle message..."
              placeholderTextColor="#4B5563"
              multiline
              style={{
                minHeight: 120,
                color: "#E5E7EB",
                fontSize: 16,
                textAlignVertical: "top"
              }}
            />
          </View>

          <View
            style={{
              borderRadius: 18,
              padding: 14,
              backgroundColor: "#020617",
              borderWidth: 1,
              borderColor: "#111827",
              marginBottom: 12
            }}
          >
            <Text style={{ color: "#9CA3AF", fontSize: 13, marginBottom: 4 }}>Author</Text>
            <TextInput
              value={author}
              onChangeText={setAuthor}
              placeholder="Optional (your name, or leave as Anonymous)"
              placeholderTextColor="#4B5563"
              style={{ color: "#E5E7EB", fontSize: 14 }}
            />
          </View>

          <View
            style={{
              borderRadius: 18,
              padding: 14,
              backgroundColor: "#020617",
              borderWidth: 1,
              borderColor: "#111827",
              marginBottom: 12
            }}
          >
            <Text style={{ color: "#9CA3AF", fontSize: 13, marginBottom: 4 }}>Tags</Text>
            <TextInput
              value={tagsInput}
              onChangeText={setTagsInput}
              placeholder="Comma separated (e.g. calm, exam, breakup)"
              placeholderTextColor="#4B5563"
              style={{ color: "#E5E7EB", fontSize: 14 }}
            />
          </View>

          <View
            style={{
              borderRadius: 18,
              padding: 14,
              backgroundColor: "#020617",
              borderWidth: 1,
              borderColor: "#111827",
              marginBottom: 12
            }}
          >
            <Text style={{ color: "#9CA3AF", fontSize: 13, marginBottom: 10 }}>Mood</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {defaultMoods.map((m) => (
                <Pressable
                  key={m}
                  onPress={() => setMood((prev) => (prev === m ? "" : m))}
                  style={({ pressed }) => [
                    {
                      borderRadius: 999,
                      paddingHorizontal: 14,
                      paddingVertical: 6,
                      marginRight: 8,
                      marginBottom: 8,
                      backgroundColor: mood === m ? "#38BDF8" : "#020617",
                      borderWidth: 1,
                      borderColor: mood === m ? "#38BDF8" : "#1F2937",
                      opacity: pressed ? 0.85 : 1
                    }
                  ]}
                >
                  <Text
                    style={{
                      color: mood === m ? "#020617" : "#9CA3AF",
                      fontSize: 13,
                      fontWeight: "500"
                    }}
                  >
                    {m}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <Pressable
            onPress={() => setIsFavorite((prev) => !prev)}
            style={({ pressed }) => [
              {
                flexDirection: "row",
                alignItems: "center",
                borderRadius: 999,
                paddingHorizontal: 16,
                paddingVertical: 10,
                alignSelf: "flex-start",
                backgroundColor: "#020617",
                borderWidth: 1,
                borderColor: isFavorite ? "#F97316" : "#1F2937",
                marginBottom: 24,
                opacity: pressed ? 0.85 : 1
              }
            ]}
          >
            <Text
              style={{
                fontSize: 16,
                marginRight: 8,
                color: isFavorite ? "#F97316" : "#4B5563"
              }}
            >
              ★
            </Text>
            <Text
              style={{
                color: "#E5E7EB",
                fontSize: 14
              }}
            >
              Mark as a favorite reminder
            </Text>
          </Pressable>

          <Pressable
            onPress={handleSave}
            disabled={!text.trim()}
            style={({ pressed }) => [
              {
                borderRadius: 999,
                paddingVertical: 14,
                alignItems: "center",
                backgroundColor: text.trim() ? "#38BDF8" : "#1F2937",
                opacity: pressed && text.trim() ? 0.9 : 1
              }
            ]}
          >
            <Text
              style={{
                color: text.trim() ? "#020617" : "#6B7280",
                fontSize: 15,
                fontWeight: "600"
              }}
            >
              {editingId ? "Save changes" : "Save quote"}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditQuoteScreen;

