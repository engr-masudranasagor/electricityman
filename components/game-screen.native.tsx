import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView, WebViewNavigation } from 'react-native-webview';

const GAME_URL = 'https://electricityman.vercel.app/';

function isAllowedHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function GameScreen() {
  const webViewRef = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasInitialLoaded, setHasInitialLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true;
      }
      return false;
    });

    return () => subscription.remove();
  }, [canGoBack]);

  const handleShouldStartLoad = useCallback((request: WebViewNavigation) => {
    const allowed = isAllowedHttpsUrl(request.url);
    if (!allowed) {
      return false;
    }
    return true;
  }, []);

  const handleRetry = useCallback(() => {
    setLoadError(false);
    setIsLoading(true);
    if (hasInitialLoaded) {
      webViewRef.current?.reload();
    } else {
      webViewRef.current?.injectJavaScript('window.location.reload();');
    }
  }, [hasInitialLoaded]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar hidden translucent backgroundColor="#071124" />

      <View style={styles.webviewWrap}>
        <WebView
          ref={webViewRef}
          source={{ uri: GAME_URL }}
          style={styles.webview}
          javaScriptEnabled
          domStorageEnabled
          setSupportMultipleWindows={false}
          originWhitelist={['https://*']}
          mixedContentMode="never"
          onShouldStartLoadWithRequest={handleShouldStartLoad}
          onNavigationStateChange={(navState) => {
            setCanGoBack(navState.canGoBack);
          }}
          onLoadStart={() => {
            if (!hasInitialLoaded) {
              setIsLoading(true);
            }
            setLoadError(false);
          }}
          onLoadEnd={() => {
            setIsLoading(false);
            setHasInitialLoaded(true);
          }}
          onError={() => {
            setIsLoading(false);
            if (!hasInitialLoaded) {
              setLoadError(true);
            }
          }}
          onHttpError={(syntheticEvent) => {
            const { statusCode } = syntheticEvent.nativeEvent;
            if (statusCode >= 400 && !hasInitialLoaded) {
              setIsLoading(false);
              setLoadError(true);
            }
          }}
        />

        {isLoading && !loadError && (
          <View style={styles.overlay}>
            <Text style={styles.loadingText}>বিদ্যুৎ ভাই লোড হচ্ছে...</Text>
          </View>
        )}

        {loadError && !hasInitialLoaded && (
          <View style={styles.overlay}>
            <Text style={styles.errorTitle}>গেমটি লোড করা যায়নি</Text>
            <Text style={styles.errorSubtitle}>
              ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।
            </Text>
            <Pressable style={styles.retryButton} onPress={handleRetry}>
              <Text style={styles.retryButtonText}>আবার চেষ্টা করুন</Text>
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071124',
  },
  webviewWrap: {
    flex: 1,
    backgroundColor: '#071124',
  },
  webview: {
    flex: 1,
    backgroundColor: '#071124',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#071124',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  loadingText: {
    color: '#FACC15',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  errorTitle: {
    color: '#FACC15',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtitle: {
    color: '#E2E8F0',
    fontSize: 15,
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#FACC15',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#071124',
    fontSize: 16,
    fontWeight: '700',
  },
});
