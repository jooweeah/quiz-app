import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Question from './components/Question';
import Summary from './components/Summary';

// Correct answers:
// Q1 (true-false): 1 = False
// Q2 (multiple-choice): 2 = Jupiter
// Q3 (multiple-answer): [0, 3] = HTML and CSS
// Q4 (multiple-choice): 1 = 8
// Q5 (true-false): 0 = True

const questions = [
  {
    prompt: 'The Great Wall of China is visible from space with the naked eye.',
    type: 'true-false',
    choices: ['True', 'False'],
    correct: 1,
  },
  {
    prompt: 'Which planet is the largest in our solar system?',
    type: 'multiple-choice',
    choices: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'],
    correct: 2,
  },
  {
    prompt: 'Which of the following are front-end web technologies?',
    type: 'multiple-answer',
    choices: ['HTML', 'Python', 'Django', 'CSS'],
    correct: [0, 3],
  },
  {
    prompt: 'How many legs does a spider have?',
    type: 'multiple-choice',
    choices: ['6', '8', '10', '12'],
    correct: 1,
  },
  {
    prompt: 'Water boils at 100°C at sea level.',
    type: 'true-false',
    choices: ['True', 'False'],
    correct: 0,
  },
];

const Stack = createNativeStackNavigator();

export { Question, Summary };

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="Question"
          component={Question}
          initialParams={{ data: questions, index: 0, answers: [] }}
        />
        <Stack.Screen name="Summary" component={Summary} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
