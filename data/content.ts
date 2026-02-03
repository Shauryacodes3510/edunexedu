
import { Lesson, StepType, Subject } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: 'math-real-1',
    title: 'The Secret of LCM & HCF',
    chapter: 'Real Numbers',
    subject: Subject.MATH,
    xpReward: 50,
    steps: [
      {
        id: 's1',
        type: StepType.STORY,
        title: 'The Party Planner Analogy',
        content: "Imagine you're planning a party! You have packs of 6 samosas and 8 gulab jamuns. To ensure every guest gets exactly one of each without any leftovers, you need to find the LCM (Lowest Common Multiple). It's the magic number where both items meet!",
        visualUrl: 'https://picsum.photos/seed/math1/400/300'
      },
      {
        id: 's2',
        type: StepType.EXPLANATION,
        title: 'Visualizing Factors',
        content: "HCF (Highest Common Factor) is like finding the biggest possible plate size that can evenly divide two piles of food. If you have 12 apples and 18 oranges, what's the largest number of plates where each plate has the same number of fruits?",
        visualUrl: 'https://picsum.photos/seed/math2/400/300'
      },
      {
        id: 's3',
        type: StepType.PRACTICE,
        title: 'Try it out!',
        content: "Tap the Lowest Common Multiple of 4 and 6.",
        options: ['8', '12', '24', '4'],
        correctAnswer: '12',
        hint: 'List multiples of 6: 6, 12, 18...'
      },
      {
        id: 's4',
        type: StepType.QUIZ,
        title: 'Quick Check',
        content: "If HCF(a, b) = 5 and LCM(a, b) = 150, and a = 25, find b.",
        options: ['20', '30', '40', '50'],
        correctAnswer: '30',
        hint: 'Formula: HCF × LCM = Product of Numbers'
      },
      {
        id: 's5',
        type: StepType.CHALLENGE,
        title: 'Mini Boss!',
        content: "Find the HCF of 96 and 404 using Prime Factorization.",
        options: ['2', '4', '6', '8'],
        correctAnswer: '4',
        timed: true
      }
    ]
  },
  {
    id: 'sci-elec-1',
    title: 'Current: The Water Flow',
    chapter: 'Electricity',
    subject: Subject.PHYSICS,
    xpReward: 60,
    steps: [
      {
        id: 'e1',
        type: StepType.STORY,
        title: 'Water in Pipes',
        content: "Think of electricity as water flowing through a pipe. The 'Current' is how much water flows per second. The 'Voltage' is the pressure pushing that water through.",
        visualUrl: 'https://picsum.photos/seed/elec1/400/300'
      },
      {
        id: 'e2',
        type: StepType.EXPLANATION,
        title: 'Resistance: The Narrow Pipe',
        content: "Resistance is like a narrow part of the pipe that slows down the flow. Thick wires have low resistance (wide pipe), while thin wires have high resistance (narrow pipe).",
        visualUrl: 'https://picsum.photos/seed/elec2/400/300'
      },
      {
        id: 'e3',
        type: StepType.PRACTICE,
        title: 'Interactive Circuit',
        content: "If you increase the Voltage (pressure) while keeping Resistance the same, what happens to the Current?",
        options: ['Increases', 'Decreases', 'Stays same'],
        correctAnswer: 'Increases',
        hint: 'Think of Ohm\'s Law: V = IR'
      },
      {
        id: 'e4',
        type: StepType.QUIZ,
        title: 'Calculate it!',
        content: "A bulb is connected to a 220V source. If the resistance is 1200 ohms, what is the current?",
        options: ['0.18 A', '0.50 A', '1.2 A', '2.2 A'],
        correctAnswer: '0.18 A',
      },
      {
        id: 'e5',
        type: StepType.CHALLENGE,
        title: 'Boss Round!',
        content: "Which material has the lowest resistance?",
        options: ['Copper', 'Glass', 'Wood', 'Plastic'],
        correctAnswer: 'Copper',
        timed: true
      }
    ]
  }
];
