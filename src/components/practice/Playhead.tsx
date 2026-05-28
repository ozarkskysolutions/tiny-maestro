import { StyleSheet, View } from 'react-native';

import { colors } from '../../theme/colors';

export function Playhead() {
  return (
    <View style={styles.container}>
      <View style={styles.knob} />
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    bottom: 0,
    left: '31%',
    position: 'absolute',
    top: 0,
    width: 16,
    zIndex: 4,
  },
  knob: {
    backgroundColor: colors.white,
    borderColor: '#D8DEE8',
    borderRadius: 8,
    borderWidth: 2,
    height: 16,
    marginTop: 5,
    width: 16,
  },
  line: {
    backgroundColor: colors.success,
    flex: 1,
    marginTop: -1,
    width: 4,
  },
});
