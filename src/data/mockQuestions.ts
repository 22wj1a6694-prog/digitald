import { Question } from '@/types/game';

export const mockQuestions: Question[] = [
  {
    id: 'q1',
    text: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correctAnswer: 2,
    bloomLevel: 'remember',
    hint: 'Think of the city known for the Eiffel Tower.',
    explanation: 'Paris is the capital and most populous city of France.',
  },
  {
    id: 'q2',
    text: 'Explain the concept of photosynthesis in your own words.',
    options: [
      'Plants converting sunlight into chemical energy',
      'Animals breathing oxygen',
      'Water evaporating from leaves',
      'Roots absorbing nutrients',
    ],
    correctAnswer: 0,
    bloomLevel: 'understand',
    hint: 'Consider how plants use sunlight to produce food.',
    explanation: 'Photosynthesis is the process by which plants convert light energy into chemical energy stored in glucose.',
  },
  {
    id: 'q3',
    text: 'Apply the Pythagorean theorem to find the hypotenuse of a right triangle with sides 3 and 4.',
    options: ['5', '7', '25', '12'],
    correctAnswer: 0,
    bloomLevel: 'apply',
    hint: 'Remember: a² + b² = c²',
    explanation: 'Using the Pythagorean theorem: 3² + 4² = 9 + 16 = 25, so c = √25 = 5',
  },
  {
    id: 'q4',
    text: 'Analyze the main causes of the Industrial Revolution.',
    options: [
      'Technological innovation, natural resources, and capital availability',
      'Only steam engines',
      'Only population growth',
      'Only agricultural changes',
    ],
    correctAnswer: 0,
    bloomLevel: 'analyze',
    hint: 'Think about multiple interconnected factors.',
    explanation: 'The Industrial Revolution was driven by a combination of technological innovations, available natural resources, capital investment, and social changes.',
  },
  {
    id: 'q5',
    text: 'Evaluate the effectiveness of renewable energy compared to fossil fuels.',
    options: [
      'Renewable energy is sustainable but faces infrastructure challenges',
      'Fossil fuels are always better',
      'Renewable energy has no drawbacks',
      'Both are exactly the same',
    ],
    correctAnswer: 0,
    bloomLevel: 'evaluate',
    hint: 'Consider both advantages and challenges of each approach.',
    explanation: 'Renewable energy offers sustainability and environmental benefits but requires significant infrastructure investment and faces intermittency challenges.',
  },
  {
    id: 'q6',
    text: 'Create a solution to reduce plastic waste in your community.',
    options: [
      'Implement a comprehensive recycling program with community education and incentives',
      'Do nothing',
      'Only ban plastic bags',
      'Only use paper products',
    ],
    correctAnswer: 0,
    bloomLevel: 'create',
    hint: 'Think about a multi-faceted approach combining education, infrastructure, and incentives.',
    explanation: 'An effective solution requires combining recycling infrastructure, public education, economic incentives, and community engagement.',
  },
];

export const bloomLevelInfo = {
  remember: {
    color: 'bloom-remember',
    label: 'Remember',
    description: 'Recall facts and basic concepts',
  },
  understand: {
    color: 'bloom-understand',
    label: 'Understand',
    description: 'Explain ideas or concepts',
  },
  apply: {
    color: 'bloom-apply',
    label: 'Apply',
    description: 'Use information in new situations',
  },
  analyze: {
    color: 'bloom-analyze',
    label: 'Analyze',
    description: 'Draw connections among ideas',
  },
  evaluate: {
    color: 'bloom-evaluate',
    label: 'Evaluate',
    description: 'Justify a decision or course of action',
  },
  create: {
    color: 'bloom-create',
    label: 'Create',
    description: 'Produce new or original work',
  },
};
