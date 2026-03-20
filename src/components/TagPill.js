import React from "react";
import { Pressable, Text } from "react-native";

const TagPill = ({ label, active, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          borderRadius: 999,
          paddingHorizontal: 14,
          paddingVertical: 6,
          marginRight: 8,
          marginBottom: 8,
          backgroundColor: active ? "#38BDF8" : "#020617",
          borderWidth: 1,
          borderColor: active ? "#38BDF8" : "#1F2937",
          opacity: pressed ? 0.8 : 1
        }
      ]}
    >
      <Text
        style={{
          fontSize: 13,
          color: active ? "#020617" : "#9CA3AF",
          fontWeight: "500"
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export default TagPill;

