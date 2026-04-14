import { useCallback, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { LottieRefreshLayout } from 'react-native-lottie-refresh';

export default function App() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <LottieRefreshLayout
      contentStyle={styles.content}
      onRefresh={onRefresh}
      refreshing={refreshing}
      source={require('../assets/refresh.json')}
      style={styles.root}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>Pull down to refresh</Text>
        <Button title="Trigger refresh (demo)" onPress={onRefresh} />
      </View>
    </LottieRefreshLayout>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 18,
    marginBottom: 16,
    textAlign: 'center',
  },
});
