import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ButtonGroup } from '@rneui/themed';

export default function Question({ route, navigation }) {
  const { data, index, answers } = route.params;
  const question = data[index];

  const [selected, setSelected] = useState(null);

  function handleSelect(i) {
    setSelected(i);
  }

  function handleNext() {
    const newAnswers = [...answers, selected];

    if (index + 1 < data.length) {
      navigation.push('Question', { data: data, index: index + 1, answers: newAnswers });
    } else {
      navigation.replace('Summary', { data: data, answers: newAnswers });
    }
  }

  let selectedIndices = [];
  if (selected !== null) {
    if (question.type === 'multiple-answer') {
      selectedIndices = selected;
    } else {
      selectedIndices = [selected];
    }
  }

  let isDisabled = false;
  if (question.type === 'multiple-answer') {
    if (selected === null || selected.length === 0) {
      isDisabled = true;
    }
  } else {
    if (selected === null) {
      isDisabled = true;
    }
  }

  return (
    <SafeAreaView style={styles.outer}>
      <View style={styles.inner}>
        <Text style={styles.counter}>{index + 1} / {data.length}</Text>
        <Text style={styles.prompt}>{question.prompt}</Text>
        <ButtonGroup
          testID="choices"
          buttons={question.choices}
          selectedIndexes={selectedIndices}
          selectMultiple={question.type === 'multiple-answer'}
          onPress={handleSelect}
          vertical
          containerStyle={styles.buttonGroup}
          selectedButtonStyle={styles.selectedButton}
        />
        <TouchableOpacity
          testID="next-question"
          style={isDisabled ? styles.nextDisabled : styles.next}
          onPress={handleNext}
          disabled={isDisabled}
        >
          <Text style={styles.nextText}>
            {index + 1 < data.length ? 'Next Question' : 'See Results'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, backgroundColor: '#f5f5f5', alignItems: 'center' },
  inner: { width: '100%', maxWidth: 600, padding: 24 },
  counter: { fontSize: 14, color: '#888', marginBottom: 8 },
  prompt: { fontSize: 20, fontWeight: '600', marginBottom: 24, lineHeight: 28 },
  buttonGroup: { borderRadius: 8, marginBottom: 32 },
  selectedButton: { backgroundColor: '#4a90e2' },
  next: {
    backgroundColor: '#4a90e2',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextDisabled: {
    backgroundColor: '#b0c4de',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
