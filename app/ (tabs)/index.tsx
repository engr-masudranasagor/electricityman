import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { WebView } from "react-native-webview";

const GAME_URL = "https://electricityman.vercel.app/";

export default function HomeScreen() {
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <View style={styles.container}>
      {hasError ? (
        <View style={styles.fallback}>
          <Text style={styles.title}>গেম লোড করা যাচ্ছে না</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setHasError(false);
              setReloadKey((k) => k + 1);
            }}
          >
            <Text style={styles.buttonText}>আবার চেষ্টা করুন</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <WebView
          key={reloadKey}
          source={{ uri: GAME_URL }}
          javaScriptEnabled
          domStorageEnabled
          startInLoadingState
          renderLoading={() => (
            <View style={styles.loading}>
              <ActivityIndicator size="large" color="#ffffff" />
            </View>
          )}
          onError={() => setHasError(true)}
          onHttpError={() => setHasError(true)}
          style={styles.webview}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#071124" },
  webview: { flex: 1, backgroundColor: "#071124" },
  loading: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#071124",
  },
  fallback: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  title: { color: "#ffffff", fontSize: 18, marginBottom: 16 },
  button: { backgroundColor: "#2563eb", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});
