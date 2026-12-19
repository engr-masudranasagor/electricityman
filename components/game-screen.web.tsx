import React from 'react';
import { StyleSheet, View } from 'react-native';

const GAME_URL = 'https://electricityman.vercel.app/';

export default function GameScreen() {
  return (
    <View style={styles.container}>
      <iframe
        src={GAME_URL}
        title="বিদ্যুৎ ভাই (ElectricityMan)"
        style={styles.iframe}
        allow="fullscreen; autoplay"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071124',
  },
  iframe: {
    width: '100%',
    height: '100%',
    border: 'none',
  },
});
