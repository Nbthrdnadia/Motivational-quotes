import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { startOfDay } from "../utils/dates";

const STORAGE_KEY = "@motivation_space_quotes_v1";

const QuotesContext = createContext(null);

const emptyState = {
  quotes: [],
  favorites: [],
  quoteOfTheDayId: null,
  quoteOfTheDayDate: null,
  lastActiveDate: null,
  currentStreak: 0,
  longestStreak: 0,
  totalViews: 0,
  totalQuotesCreated: 0,
  notificationTime: "09:00"
};

function computeStreak(lastActiveDate, currentStreak) {
  const today = startOfDay(new Date());

  if (!lastActiveDate) {
    return {
      lastActiveDate: today.toISOString(),
      currentStreak: 1
    };
  }

  const last = new Date(lastActiveDate);
  const diffDays = Math.round((today - startOfDay(last)) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return { lastActiveDate, currentStreak };
  }

  if (diffDays === 1) {
    return { lastActiveDate: today.toISOString(), currentStreak: currentStreak + 1 };
  }

  return { lastActiveDate: today.toISOString(), currentStreak: 1 };
}

export const QuotesProvider = ({ children }) => {
  const [state, setState] = useState(emptyState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setState(JSON.parse(stored));
        }
      } catch (e) {
        console.warn("Failed to load quotes", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (loading) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch((e) =>
      console.warn("Failed to save quotes", e)
    );
  }, [state, loading]);

  const ensureActivity = () => {
    setState((prev) => {
      const { lastActiveDate, currentStreak } = computeStreak(
        prev.lastActiveDate,
        prev.currentStreak
      );
      const longestStreak =
        currentStreak > prev.longestStreak ? currentStreak : prev.longestStreak;
      return {
        ...prev,
        lastActiveDate,
        currentStreak,
        longestStreak
      };
    });
  };

  const addQuote = (quote) => {
    setState((prev) => {
      const now = new Date().toISOString();
      const newQuote = {
        id: Date.now().toString(),
        text: quote.text.trim(),
        author: quote.author.trim(),
        tags: quote.tags || [],
        mood: quote.mood || null,
        isFavorite: !!quote.isFavorite,
        createdAt: now,
        updatedAt: now,
        timesShown: 0
      };
      const quotes = [newQuote, ...prev.quotes];
      const favorites = newQuote.isFavorite
        ? Array.from(new Set([...prev.favorites, newQuote.id]))
        : prev.favorites;

      return {
        ...prev,
        quotes,
        favorites,
        totalQuotesCreated: prev.totalQuotesCreated + 1
      };
    });
    ensureActivity();
  };

  const updateQuote = (id, updates) => {
    setState((prev) => {
      const quotes = prev.quotes.map((q) =>
        q.id === id
          ? {
              ...q,
              ...updates,
              updatedAt: new Date().toISOString()
            }
          : q
      );
      const updated = quotes.find((q) => q.id === id);
      let favorites = prev.favorites;

      if (updates.isFavorite !== undefined) {
        if (updates.isFavorite) {
          favorites = Array.from(new Set([...prev.favorites, id]));
        } else {
          favorites = prev.favorites.filter((fid) => fid !== id);
        }
      }

      return {
        ...prev,
        quotes,
        favorites
      };
    });
    ensureActivity();
  };

  const deleteQuote = (id) => {
    setState((prev) => ({
      ...prev,
      quotes: prev.quotes.filter((q) => q.id !== id),
      favorites: prev.favorites.filter((fid) => fid !== id),
      quoteOfTheDayId: prev.quoteOfTheDayId === id ? null : prev.quoteOfTheDayId
    }));
  };

  const toggleFavorite = (id) => {
    setState((prev) => {
      const quotes = prev.quotes.map((q) =>
        q.id === id ? { ...q, isFavorite: !q.isFavorite } : q
      );
      const isFavoriteNow = !prev.quotes.find((q) => q.id === id)?.isFavorite;
      const favorites = isFavoriteNow
        ? Array.from(new Set([...prev.favorites, id]))
        : prev.favorites.filter((fid) => fid !== id);

      return {
        ...prev,
        quotes,
        favorites
      };
    });
    ensureActivity();
  };

  const recordView = (id) => {
    setState((prev) => {
      const quotes = prev.quotes.map((q) =>
        q.id === id ? { ...q, timesShown: q.timesShown + 1 } : q
      );
      return {
        ...prev,
        quotes,
        totalViews: prev.totalViews + 1
      };
    });
    ensureActivity();
  };

  const pickQuoteOfTheDay = () => {
    setState((prev) => {
      const today = startOfDay(new Date()).toISOString();
      if (prev.quoteOfTheDayDate === today && prev.quoteOfTheDayId) {
        return prev;
      }

      const pool =
        prev.favorites.length > 0
          ? prev.quotes.filter((q) => prev.favorites.includes(q.id))
          : prev.quotes;

      if (pool.length === 0) return prev;

      const random = pool[Math.floor(Math.random() * pool.length)];

      return {
        ...prev,
        quoteOfTheDayId: random.id,
        quoteOfTheDayDate: today
      };
    });
  };

  const scheduleDailyNotification = async (time) => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== "granted") return;

    await Notifications.cancelAllScheduledNotificationsAsync();

    const [hour, minute] = time.split(":").map((v) => parseInt(v, 10));

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Your quote of the day",
        body: "Open Motivation Space for a fresh boost.",
        sound: true
      },
      trigger: {
        hour,
        minute,
        repeats: true
      }
    });

    setState((prev) => ({
      ...prev,
      notificationTime: time
    }));
  };

  const value = useMemo(
    () => ({
      ...state,
      loading,
      addQuote,
      updateQuote,
      deleteQuote,
      toggleFavorite,
      recordView,
      pickQuoteOfTheDay,
      scheduleDailyNotification
    }),
    [state, loading]
  );

  return <QuotesContext.Provider value={value}>{children}</QuotesContext.Provider>;
};

export const useQuotes = () => {
  const ctx = useContext(QuotesContext);
  if (!ctx) throw new Error("useQuotes must be used within QuotesProvider");
  return ctx;
};

