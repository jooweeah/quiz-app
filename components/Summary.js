import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Summary({ route }) {
  const { data, answers } = route.params;

  let score = 0;
  for (let i = 0; i < data.length; i++) {
    const question = data[i];
    const userAnswer = answers[i];

    if (question.type === 'multiple-answer') {
      let correct = true;
      if (userAnswer === null || userAnswer.length !== question.correct.length) {
        correct = false;
      } else {
        for (let j = 0; j < question.correct.length; j++) {
          if (!userAnswer.includes(question.correct[j])) {
            correct = false;
          }
        }
      }
      if (correct) score++;
    } else {
      if (userAnswer === question.correct) {
        score++;
      }
    }
  }

  return (
    <SafeAreaView style={styles.outer}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.inner}>
          <Text style={styles.title}>Results</Text>
          <Text testID="total" style={styles.score}>{score} / {data.length}</Text>

          {data.map((q, qi) => {
            const userAnswer = answers[qi];

            let questionCorrect = false;
            if (q.type === 'multiple-answer') {
              let allCorrect = true;
              if (userAnswer === null || userAnswer.length !== q.correct.length) {
                allCorrect = false;
              } else {
                for (let j = 0; j < q.correct.length; j++) {
                  if (!userAnswer.includes(q.correct[j])) {
                    allCorrect = false;
                  }
                }
              }
              questionCorrect = allCorrect;
            } else {
              questionCorrect = userAnswer === q.correct;
            }

            let correctSet = [];
            if (Array.isArray(q.correct)) {
              correctSet = q.correct;
            } else {
              correctSet = [q.correct];
            }

            let userSet = [];
            if (Array.isArray(userAnswer)) {
              userSet = userAnswer;
            } else if (userAnswer !== null) {
              userSet = [userAnswer];
            }

            return (
              <View key={qi} style={styles.card}>
                <Text style={styles.prompt}>{qi + 1}. {q.prompt}</Text>
                {questionCorrect ? (
                  <Text style={styles.correctLabel}>✓ Correct</Text>
                ) : (
                  <Text style={styles.wrongLabel}>✗ Incorrect</Text>
                )}
                {q.choices.map((choice, ci) => {
                  const isCorrectChoice = correctSet.includes(ci);
                  const wasChosen = userSet.includes(ci);

                  if (wasChosen && !isCorrectChoice) {
                    return <Text key={ci} style={styles.strikeChoice}>{choice}</Text>;
                  } else if (wasChosen && isCorrectChoice) {
                    return <Text key={ci} style={styles.boldCorrectChoice}>{choice}</Text>;
                  } else if (isCorrectChoice) {
                    return <Text key={ci} style={styles.correctChoice}>{choice}</Text>;
                  } else {
                    return <Text key={ci} style={styles.choice}>{choice}</Text>;
                  }
                })}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, backgroundColor: '#f5f5f5' },
  scroll: { alignItems: 'center' },
  inner: { width: '100%', maxWidth: 600, padding: 24 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  score: { fontSize: 20, color: '#4a90e2', marginBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 8, padding: 16, marginBottom: 16 },
  prompt: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  correctLabel: { fontSize: 13, marginBottom: 8, color: '#2e7d32' },
  wrongLabel: { fontSize: 13, marginBottom: 8, color: '#c62828' },
  choice: { fontSize: 14, paddingVertical: 2, color: '#333' },
  correctChoice: { fontSize: 14, paddingVertical: 2, color: '#2e7d32' },
  boldCorrectChoice: { fontSize: 14, paddingVertical: 2, color: '#2e7d32', fontWeight: '700' },
  strikeChoice: { fontSize: 14, paddingVertical: 2, color: '#c62828', textDecorationLine: 'line-through' },
});
