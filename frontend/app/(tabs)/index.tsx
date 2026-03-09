import { StyleSheet } from 'react-native';

import { View } from '@/components/Themed';
import TasksFeature from '../Feature01/TasksFeature';

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <TasksFeature />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
