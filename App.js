import React, { useMemo } from "react";
import { useColorScheme } from "react-native";
import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { QuotesProvider } from "./src/context/QuotesContext";
import HomeScreen from "./src/screens/HomeScreen";
import QuoteDetailScreen from "./src/screens/QuoteDetailScreen";
import EditQuoteScreen from "./src/screens/EditQuoteScreen";
import StatsScreen from "./src/screens/StatsScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="Quotes"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen
        name="QuoteDetail"
        component={QuoteDetailScreen}
        options={{ title: "Quote" }}
      />
      <HomeStack.Screen
        name="EditQuote"
        component={EditQuoteScreen}
        options={{ title: "Write Quote" }}
      />
    </HomeStack.Navigator>
  );
}

export default function App() {
  const scheme = useColorScheme();

  const lightTheme = useMemo(
    () => ({
      ...DefaultTheme,
      colors: {
        ...DefaultTheme.colors,
        background: "#050816",
        card: "#0B1020",
        text: "#F9FAFB",
        border: "#1F2937",
        primary: "#38BDF8",
        notification: "#F97316"
      }
    }),
    []
  );

  const darkTheme = useMemo(
    () => ({
      ...DarkTheme,
      colors: {
        ...DarkTheme.colors,
        background: "#020617",
        card: "#020617",
        text: "#E5E7EB",
        border: "#111827",
        primary: "#38BDF8",
        notification: "#F97316"
      }
    }),
    []
  );

  return (
    <QuotesProvider>
      <NavigationContainer theme={scheme === "dark" ? darkTheme : lightTheme}>
        <StatusBar style={scheme === "dark" ? "light" : "light"} />
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: "#020617",
              borderTopColor: "#111827"
            },
            tabBarActiveTintColor: "#38BDF8",
            tabBarInactiveTintColor: "#6B7280"
          }}
        >
          <Tab.Screen name="Home" component={HomeStackNavigator} />
          <Tab.Screen name="Stats" component={StatsScreen} />
          <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </QuotesProvider>
  );
}

