import { Question } from '@/types/game';

export const mockQuestions: Question[] = [
  {
    id: 'q1',
    bloomLevel: 'remember',
    text: 'What is the condition for real and distinct roots of ax² + bx + c = 0?',
    options: [
      'b² - 4ac > 0',
      'b² - 4ac = 0',
      'b² - 4ac < 0',
      'a + b + c = 0',
    ],
    correctAnswer: 0,
    hint: 'Think about the discriminant formula and what it means for roots to be real and different.',
    explanation: 'For real and distinct roots, the discriminant (Δ = b² - 4ac) must be positive.',
  },
  {
    id: 'q2',
    bloomLevel: 'understand',
    text: 'If the discriminant of x² - 5x + k = 0 is 9, what is the value of k?',
    options: ['k = 2', 'k = 3', 'k = 4', 'k = 5'],
    correctAnswer: 2,
    hint: 'Set up the equation: (-5)² - 4(1)(k) = 9 and solve for k.',
    explanation: 'Using Δ = b² - 4ac = 9: 25 - 4k = 9, therefore 4k = 16, so k = 4.',
  },
  {
    id: 'q3',
    bloomLevel: 'apply',
    text: 'Solve: 2x² - 7x + 3 = 0',
    options: ['x = 1, x = 3/2', 'x = 3, x = 1/2', 'x = 2, x = 3', 'x = 1/2, x = 3'],
    correctAnswer: 1,
    hint: 'Try factoring as (2x - 1)(x - 3) = 0, or use the quadratic formula.',
    explanation: 'Factoring gives (2x - 1)(x - 3) = 0, so x = 3 and x = 1/2.',
  },
  {
    id: 'q4',
    bloomLevel: 'analyze',
    text: 'For what values of k does x² + kx + 4 = 0 have equal roots?',
    options: ['k = ±2', 'k = ±3', 'k = ±4', 'k = ±5'],
    correctAnswer: 2,
    hint: 'Equal roots occur when the discriminant equals zero. Set k² - 4(1)(4) = 0.',
    explanation: 'For equal roots, Δ = 0: k² - 16 = 0, so k² = 16, giving k = ±4.',
  },
  {
    id: 'q5',
    bloomLevel: 'evaluate',
    text: 'Which equation has roots that are reciprocals of each other?',
    options: [
      '3x² + 5x + 3 = 0',
      '2x² - 3x + 2 = 0',
      '4x² + 7x + 4 = 0',
      'x² - 6x + 1 = 0',
    ],
    correctAnswer: 3,
    hint: 'If roots are reciprocals, their product equals 1. Check c/a for each equation.',
    explanation: 'For reciprocal roots, the product of roots = c/a = 1, so a = c. Only x² - 6x + 1 = 0 has a = c = 1.',
  },
  {
    id: 'q6',
    bloomLevel: 'create',
    text: 'Create a quadratic equation with roots 1/(2+√3) and 1/(2-√3)',
    options: [
      'x² - 2x + 1 = 0',
      'x² - 4x + 1 = 0',
      'x² - x + 1 = 0',
      'x² + 4x - 1 = 0',
    ],
    correctAnswer: 1,
    hint: 'Rationalize the roots first, then find their sum and product. Use the formula: x² - (sum)x + (product) = 0.',
    explanation: 'Rationalizing: roots become (2-√3) and (2+√3). Sum = 4, Product = 1. Equation: x² - 4x + 1 = 0.',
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
