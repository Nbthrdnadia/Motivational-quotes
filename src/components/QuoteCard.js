import React from "react";
import { Pressable, Text, View } from "react-native";

const QuoteCard = ({ quote, onPress, onToggleFavorite }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          borderRadius: 20,
          padding: 18,
          marginBottom: 16,
          backgroundColor: "#020617",
          borderWidth: 1,
          borderColor: "#111827",
          opacity: pressed ? 0.85 : 1
        }
      ]}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 8
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: "#E5E7EB",
            fontWeight: "600",
            flex: 1
          }}
          numberOfLines={3}
        >
          “{quote.text}”
        </Text>
        <Pressable
          onPress={onToggleFavorite}
          hitSlop={10}
          style={{ marginLeft: 12, paddingVertical: 4, paddingHorizontal: 4 }}
        >
          <Text style={{ fontSize: 18, color: quote.isFavorite ? "#F97316" : "#4B5563" }}>
            ★
          </Text>
        </Pressable>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 4 }}>
        <Text style={{ color: "#9CA3AF", fontSize: 13 }}>
          {quote.author ? `— ${quote.author}` : "— Anonymous"}
        </Text>
        {quote.tags && quote.tags.length > 0 && (
          <Text style={{ color: "#6B7280", fontSize: 12 }} numberOfLines={1}>
            {quote.tags.slice(0, 3).join(" • ")}
          </Text>
        )}
      </View>
    </Pressable>
  );
};

export default QuoteCard;

