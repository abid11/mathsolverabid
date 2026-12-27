export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Is this math solver completely free to use?',
    answer:
      'Yes. Math Solver is free to use directly in your web browser with no account, no subscription, and no daily limit on calculations.',
  },
  {
    question: 'Does Math Solver send my equations to a server?',
    answer:
      'No. Every calculation and equation is parsed and solved locally inside your browser using a self-contained expression parser. Your recent solve history is stored only in your own browser using localStorage and can be cleared at any time.',
  },
  {
    question: 'What types of maths problems can I solve here?',
    answer:
      'You can evaluate arithmetic expressions with +, −, ×, ÷, exponents, parentheses, decimals, percentages (including "15% of 200"), factorials, pi, e, square roots, logarithms (log and ln), absolute value, and trigonometry (sin, cos, tan with a Degrees/Radians switch). You can also solve linear equations such as 2x+5=15 and quadratic equations such as x^2-5x+6=0.',
  },
  {
    question: 'How does the quadratic equation solver work?',
    answer:
      'It rewrites the equation in standard form ax² + bx + c = 0, computes the discriminant Δ = b² − 4ac, states whether there are two distinct real roots, one repeated root, or two complex conjugate roots, and applies the quadratic formula step by step to find both roots.',
  },
  {
    question: 'Can I switch between degrees and radians for trigonometry?',
    answer:
      'Yes. Use the Degrees / Radians toggle right above the solver input. Degrees is selected by default so expressions like sin(30) return 0.5 immediately.',
  },
  {
    question: 'Can I use this tool on my phone or tablet?',
    answer:
      'Yes. The solver layout adjusts smoothly to mobile screens and includes a built-in on-screen keypad with large tap targets for numbers, operators, variables, parentheses, and common functions.',
  },
];
