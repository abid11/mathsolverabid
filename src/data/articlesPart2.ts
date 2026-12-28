import type { Article } from './articleTypes';

export const ARTICLES_PART_2: Article[] = [
  {
    slug: 'fractions-decimals-and-percentages-explained',
    title: 'Fractions, Decimals, and Percentages Explained Simply',
    metaTitle: 'Fractions, Decimals & Percentages Explained | Math Solver',
    metaDescription:
      'Convert smoothly between fractions, decimals, and percentages and solve real-world percentage problems like 15% of 200 with clear worked examples.',
    category: 'Arithmetic',
    readTime: '6 min read',
    publishedDate: '2026-12-28',
    excerpt:
      'Three ways of writing the exact same proportion. Learn fast mental conversions, exact decimal tricks, and reliable percentage formulas.',
    relatedSlugs: [
      'order-of-operations-pemdas-guide',
      'how-to-solve-word-problems-in-maths',
      'how-to-check-your-maths-answer',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Fractions, decimals, and percentages often appear in different chapters of a maths textbook, yet they are simply three different languages for describing the exact same idea: a part of a whole. Knowing how to translate cleanly between them lets you pick whichever form makes a calculation quickest—whether you are checking a shop discount, interpreting exam marks, or reading a recipe.',
      },
      {
        type: 'h2',
        text: 'The Core Equivalence Reference',
      },
      {
        type: 'formula',
        title: 'Benchmarks Worth Memorising',
        lines: [
          '1/2  =  0.5    =  50%',
          '1/4  =  0.25   =  25%',
          '3/4  =  0.75   =  75%',
          '1/5  =  0.2    =  20%',
          '1/8  =  0.125  =  12.5%',
          '1/10 =  0.1    =  10%',
          '1/3  ≈  0.333  ≈  33.3%',
        ],
        note: 'Knowing these benchmarks helps you estimate answers in your head before reaching for a calculator.',
      },
      {
        type: 'h2',
        text: 'How to Convert Between All Three Forms',
      },
      {
        type: 'list',
        items: [
          'Fraction to decimal: Divide the numerator (top) by the denominator (bottom). For example, 3/8 = 3 ÷ 8 = 0.375.',
          'Decimal to percentage: Multiply by 100 (move the decimal point two places right). So 0.375 becomes 37.5%.',
          'Percentage to decimal: Divide by 100 (move the decimal point two places left). So 15% becomes 0.15.',
          'Percentage to fraction: Place the number over 100 and simplify by dividing top and bottom by their greatest common factor. For example, 25% = 25/100 = 1/4.',
          'Decimal to fraction: Read the place value (tenths, hundredths, thousandths). For example, 0.4 = 4/10 = 2/5.',
        ],
      },
      {
        type: 'h2',
        text: 'Worked Example 1: Finding a Percentage of a Number',
      },
      {
        type: 'example',
        title: 'Calculating 15% of 200',
        problem: 'What is 15% of 200?',
        steps: [
          'Convert the percentage to a decimal: 15% = 15 ÷ 100 = 0.15.',
          'Multiply by the total (in maths, "of" means multiply): 0.15 × 200.',
          'Compute the product: 0.15 × 200 = 30.',
          'Mental shortcut check: 10% of 200 is 20, 5% of 200 is half of that (10), and 20 + 10 = 30.',
        ],
        answer: '30',
        tryExpr: '15% of 200',
      },
      {
        type: 'h2',
        text: 'Worked Example 2: Comparing Mixed Forms',
      },
      {
        type: 'example',
        title: 'Ordering 3/5, 0.58, and 62%',
        problem: 'Arrange 3/5, 0.58, and 62% from smallest to largest.',
        steps: [
          'Convert every value into a percentage (or all into decimals) so they share one unit.',
          '3/5 = 0.6 = 60%.',
          '0.58 = 58%.',
          '62% is already 62%.',
          'Now compare cleanly: 58% < 60% < 62%.',
        ],
        answer: '0.58, 3/5, 62%',
      },
      {
        type: 'h2',
        text: 'Percentage Change: Increase and Decrease',
      },
      {
        type: 'p',
        text: 'One of the most practical formulas in everyday finance and science is percentage change. Always divide the difference by the original value—never the new value:',
      },
      {
        type: 'formula',
        title: 'Percentage Change Formula',
        lines: [
          'Percentage Change = ((New Value − Original Value) ÷ Original Value) × 100%',
        ],
        note: 'A 20% increase followed by a 20% decrease does NOT bring you back to the start: 100 → 120 → 96.',
      },
      {
        type: 'p',
        text: 'When tackling a discount problem like "25% off $80", you can subtract 25% of 80 ($20) to get $60, or multiply directly by the remaining percentage: 0.75 × 80 = $60. The multiplier method is especially handy when chaining tax and discounts together.',
      },
      {
        type: 'h2',
        text: 'Worked Example 3: Converting a Test Score and Adding Tax',
      },
      {
        type: 'example',
        title: 'From Raw Marks to a Percentage',
        problem: 'You score 34 out of 40 on a maths quiz. What is your percentage score?',
        steps: [
          'Write the score as a fraction: 34/40.',
          'Simplify by dividing numerator and denominator by 2: 17/20.',
          'Convert to a decimal by dividing 17 ÷ 20 = 0.85, or scale the denominator to 100 by multiplying top and bottom by 5: 85/100.',
          'Read off the percentage: 85%.',
        ],
        answer: '85%',
        tryExpr: '(34/40)*100',
      },
      {
        type: 'p',
        text: 'Also keep an eye out for recurring decimals such as 1/3 = 0.3333... or 2/3 = 0.6666.... When an exact calculation continues beyond one step, keep the fraction form until the very final line—rounding too early introduces small drift that grows when you multiply or raise to a power.',
      },
      {
        type: 'link',
        label: 'Calculate percentages in Math Solver',
        to: '/',
        description: 'Type expressions like 15% of 200 or 0.75 * 80 to see instant conversions and exact fractions.',
      },
      {
        type: 'link',
        label: 'Read next: How to Solve Word Problems in Maths',
        to: '/blog/how-to-solve-word-problems-in-maths',
        description: 'Put percentage and fraction skills to work on shopping, recipe, and mixture word problems.',
      },
    ],
  },
  {
    slug: 'how-to-check-your-maths-answer',
    title: 'How to Check Your Maths Answer Before Submitting',
    metaTitle: 'How to Check Your Maths Answer Quickly | Math Solver',
    metaDescription:
      'Discover practical self-checking strategies—back-substitution, estimation, inverse operations, and unit checks—to catch careless maths errors fast.',
    category: 'Study Skills',
    readTime: '6 min read',
    publishedDate: '2026-12-28',
    excerpt:
      'Turn extra minutes at the end of a test into rescued marks by checking your answers with a different method than the one you used to solve them.',
    relatedSlugs: [
      'common-algebra-mistakes-and-how-to-avoid-them',
      'maths-study-tips-for-exams',
      'order-of-operations-pemdas-guide',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Rereading your own working line by line rarely catches your own mistakes. Your brain expects to see what you meant to write rather than what actually landed on the page. Strong mathematicians check their answers using a completely different route—so if both routes agree, the answer is almost certainly right.',
      },
      {
        type: 'h2',
        text: '1. Back-Substitution for Equations',
      },
      {
        type: 'p',
        text: 'Back-substitution is the single most reliable check in algebra. Take the value you found and plug it back into the very first line of the original question—never into a simplified line, because the error might already be hiding there.',
      },
      {
        type: 'example',
        title: 'Checking x = 5 in 2x + 5 = 15',
        problem: 'Verify whether x = 5 solves 2x + 5 = 15.',
        steps: [
          'Replace x with 5 on the left side: 2(5) + 5 = 10 + 5 = 15.',
          'Compare with the right side: 15.',
          'Since LHS = RHS, x = 5 is confirmed.',
        ],
        answer: 'Verified: 15 = 15',
        tryExpr: '2(5)+5',
      },
      {
        type: 'h2',
        text: '2. Order-of-Magnitude Estimation',
      },
      {
        type: 'p',
        text: 'Before trusting a decimal or large multiplication, round every number to one significant figure and do a two-second mental estimate. Suppose you compute 19.4 × 5.2. Rounding gives 20 × 5 = 100. If your paper says 10.088 or 1,008.8, you immediately spot a misplaced decimal point even without re-multiplying.',
      },
      {
        type: 'h2',
        text: '3. Inverse Operations',
      },
      {
        type: 'p',
        text: 'Every basic operation has a natural opposite that reverses it cleanly:',
      },
      {
        type: 'list',
        items: [
          'Check subtraction with addition: if 412 − 168 = 244, check that 244 + 168 = 412.',
          'Check division with multiplication: if 588 ÷ 12 = 49, check that 49 × 12 = 588.',
          'Check square roots by squaring: if √144 = 12, confirm 12 × 12 = 144.',
          'Check factoring by expanding: multiply your brackets back out to verify every coefficient and sign.',
        ],
      },
      {
        type: 'h2',
        text: '4. Unit and Sign Sanity Checks',
      },
      {
        type: 'p',
        text: 'Ask three fast questions about any numerical answer: Is the sign sensible? Is the size sensible? Are the units right? A triangle side length cannot be negative. The probability of an event must always sit between 0 and 1 (0% and 100%). A hypotenuse must always be longer than either shorter leg. An angle inside a triangle must be less than 180°. Catching an impossible answer takes two seconds and saves entire questions.',
      },
      {
        type: 'h2',
        text: '5. Last-Digit and Parity Checks',
      },
      {
        type: 'p',
        text: 'For whole-number arithmetic, the last digit alone catches many copying errors. Multiplying 27 × 14 must end in the same digit as 7 × 4 = 28, so the last digit has to be 8 (the exact product is 378). Similarly, an odd number added to an odd number must always be even; an even number multiplied by any whole number must always be even.',
      },
      {
        type: 'callout',
        title: 'Save a Five-Minute Audit Buffer',
        text: 'In timed exams, plan to leave five minutes at the end solely for checking your highest-value questions—especially re-reading the prompt to confirm you answered what was actually asked (for example, diameter instead of radius, or total cost instead of discount).',
      },
      {
        type: 'h2',
        text: '6. Checking Quadratic Roots Quickly With Sum and Product',
      },
      {
        type: 'p',
        text: 'If you solve a quadratic equation ax² + bx + c = 0 and get two roots r₁ and r₂, you do not always need to substitute both fractions into x². Check Vieta’s identities instead: the sum of the two roots must equal −b/a, and their product must equal c/a.',
      },
      {
        type: 'example',
        title: 'Fast Check for x² − 5x + 6 = 0',
        problem: 'Verify whether x = 2 and x = 3 are valid roots without plugging them back in.',
        steps: [
          'Identify a = 1, b = −5, c = 6.',
          'Check sum of roots: 2 + 3 = 5, which matches −b/a = −(−5)/1 = 5.',
          'Check product of roots: 2 × 3 = 6, which matches c/a = 6/1 = 6.',
        ],
        answer: 'Both roots (2 and 3) are confirmed.',
        tryExpr: 'x^2-5x+6=0',
      },
      {
        type: 'link',
        label: 'Cross-check your homework in Math Solver',
        to: '/',
        description: 'Every solved linear and quadratic equation displays an automatic substitution verification line.',
      },
      {
        type: 'link',
        label: 'Read next: Maths Study Tips for Exams',
        to: '/blog/maths-study-tips-for-exams',
        description: 'Build an effective revision routine focused on active problem solving instead of passive rereading.',
      },
    ],
  },
  {
    slug: 'exponents-and-roots-beginner-guide',
    title: 'Exponents and Roots: A Beginner-Friendly Guide',
    metaTitle: 'Exponents and Roots Beginner Guide | Math Solver',
    metaDescription:
      'Learn how exponents, negative powers, fractional exponents, and square roots work with clear rules, index laws, and worked examples.',
    category: 'Arithmetic',
    readTime: '7 min read',
    publishedDate: '2026-12-28',
    excerpt:
      'Understand repeated multiplication, the essential laws of exponents, why anything to the power zero equals 1, and how square roots reverse squaring.',
    relatedSlugs: [
      'order-of-operations-pemdas-guide',
      'quadratic-formula-explained-with-examples',
      'trigonometry-basics-sin-cos-tan',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Exponents (also called powers or indices) are compact shorthand for repeated multiplication. Writing 2⁵ is far cleaner than writing 2 × 2 × 2 × 2 × 2, and roots simply reverse that process. Together, exponents and roots form the backbone of algebra, geometry, compound interest, scientific notation, and physics.',
      },
      {
        type: 'h2',
        text: 'Anatomy of an Exponent',
      },
      {
        type: 'p',
        text: 'In the expression 3⁴, the large number 3 is called the base and the small raised number 4 is called the exponent. It tells you how many copies of the base to multiply together: 3⁴ = 3 × 3 × 3 × 3 = 81. Note that 3⁴ is NOT 3 × 4 = 12—one of the easiest traps to avoid right from the start.',
      },
      {
        type: 'h2',
        text: 'The Essential Laws of Exponents',
      },
      {
        type: 'formula',
        title: 'Index Laws (for non-zero base a)',
        lines: [
          'Product rule:      aᵐ × aⁿ  =  a^(m + n)',
          'Quotient rule:     aᵐ ÷ aⁿ  =  a^(m − n)',
          'Power of a power:  (aᵐ)ⁿ    =  a^(m × n)',
          'Zero exponent:     a⁰       =  1',
          'Negative exponent: a^(−n)   =  1 / aⁿ',
          'Half exponent:     a^(1/2)  =  √a',
        ],
        note: 'Product and quotient rules only work when the bases match.',
      },
      {
        type: 'p',
        text: 'Why does a⁰ equal 1? Look at the pattern when dividing by 2 repeatedly: 2³ = 8, 2² = 4, 2¹ = 2. Each step divides the previous value by 2. Dividing 2 by 2 once more naturally gives 2⁰ = 1—and continuing the exact same pattern explains why 2⁻¹ = 1/2 and 2⁻² = 1/4.',
      },
      {
        type: 'h2',
        text: 'Square Roots Reverse Squaring',
      },
      {
        type: 'p',
        text: 'The principal square root symbol √ asks: "What non-negative number multiplied by itself gives this value?" While both 12² and (−12)² equal 144, the radical symbol √144 specifically denotes the positive (principal) root, 12. When solving an equation such as x² = 144, however, you MUST include both signs: x = ±12.',
      },
      {
        type: 'example',
        title: 'Evaluating √144 and Combining With Powers',
        problem: 'Evaluate sqrt(144) + 3^2.',
        steps: [
          'Find the principal square root of 144: since 12 × 12 = 144, √144 = 12.',
          'Evaluate the exponent: 3² = 3 × 3 = 9.',
          'Add the two results: 12 + 9 = 21.',
        ],
        answer: '21',
        tryExpr: 'sqrt(144)+3^2',
      },
      {
        type: 'h2',
        text: 'Worked Example: Negative Exponents',
      },
      {
        type: 'example',
        title: 'Evaluating 2⁻³ × 2⁵',
        problem: 'Simplify 2^-3 * 2^5.',
        steps: [
          'Both terms share the same base (2), so add the exponents: −3 + 5 = 2.',
          'Compute 2² = 4.',
          'Alternative check: 2⁻³ = 1/8 = 0.125 and 2⁵ = 32. Multiplying 0.125 × 32 = 4.',
        ],
        answer: '4',
        tryExpr: '2^-3*2^5',
      },
      {
        type: 'h2',
        text: 'Common Mistakes With Roots',
      },
      {
        type: 'p',
        text: 'Square roots split cleanly across multiplication and division—so √(4 × 9) = √4 × √9 = 2 × 3 = 6—but they do NOT split across addition or subtraction. Test √(9 + 16): evaluating inside first gives √25 = 5, whereas wrongly splitting gives √9 + √16 = 3 + 4 = 7. Always simplify everything inside the root bar before taking the square root.',
      },
      {
        type: 'h2',
        text: 'Simplifying Square Roots Without Decimals',
      },
      {
        type: 'p',
        text: 'When a number is not a perfect square—like √50 or √72—look for the largest perfect square factor hiding inside it (4, 9, 16, 25, 36, 49, 64, 81, 100). Pull that factor out of the radical sign cleanly:',
      },
      {
        type: 'example',
        title: 'Simplifying √72',
        problem: 'Write √72 in exact simplified surd form.',
        steps: [
          'Spot the largest perfect square dividing 72: 36 × 2 = 72.',
          'Split the square root across multiplication: √(36 × 2) = √36 × √2.',
          'Evaluate √36 = 6, leaving 6√2 (approximately 8.485).',
        ],
        answer: '6√2',
        tryExpr: 'sqrt(72)',
      },
      {
        type: 'p',
        text: 'Keeping expressions in exact form like 6√2 or 1/8 until the final step avoids rounding errors in geometry, Pythagoras’ theorem, and trigonometry.',
      },
      {
        type: 'link',
        label: 'Evaluate roots and exponents in Math Solver',
        to: '/',
        description: 'Try sqrt(144), 2^-3*2^5, or 12*(3+4)^2 with step-by-step evaluation.',
      },
      {
        type: 'link',
        label: 'Read next: Trigonometry Basics (sin, cos, tan)',
        to: '/blog/trigonometry-basics-sin-cos-tan',
        description: 'See how square roots and exact ratios appear in right-angled triangles.',
      },
    ],
  },
  {
    slug: 'trigonometry-basics-sin-cos-tan',
    title: 'Trigonometry Basics: Understanding sin, cos, and tan',
    metaTitle: 'Trigonometry Basics: sin, cos & tan Explained | Math Solver',
    metaDescription:
      'Learn SOH CAH TOA, how to label right-angled triangles, exact special-angle values, and degrees vs radians with clear worked examples.',
    category: 'Trigonometry',
    readTime: '7 min read',
    publishedDate: '2026-12-28',
    excerpt:
      'A clear, visual introduction to sine, cosine, and tangent ratios, right-triangle side naming, and why checking degrees vs radians matters.',
    relatedSlugs: [
      'exponents-and-roots-beginner-guide',
      'how-to-check-your-maths-answer',
      'maths-study-tips-for-exams',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Trigonometry sounds intimidating until you realise it is simply the study of side-length ratios in right-angled triangles. Once you fix one acute angle inside a right triangle, the ratio of any two sides stays exactly the same no matter how large or small you scale the triangle. Sine (sin), cosine (cos), and tangent (tan) are just names for those three ratios.',
      },
      {
        type: 'h2',
        text: 'Label the Three Sides Correctly First',
      },
      {
        type: 'p',
        text: 'Every right-angled triangle has three sides relative to your chosen reference angle θ (theta):',
      },
      {
        type: 'list',
        items: [
          'Hypotenuse (H): Always the longest side, sitting directly opposite the 90° right angle.',
          'Opposite (O): The side directly across from your chosen angle θ.',
          'Adjacent (A): The remaining side right next to your chosen angle θ (not the hypotenuse).',
        ],
      },
      {
        type: 'p',
        text: 'Remember that if you switch to the other acute angle in the triangle, the Opposite and Adjacent labels swap places, while the Hypotenuse never moves.',
      },
      {
        type: 'h2',
        text: 'The SOH CAH TOA Memory Aid',
      },
      {
        type: 'formula',
        title: 'The Three Core Trigonometric Ratios',
        lines: [
          'sin(θ) = Opposite ÷ Hypotenuse   (SOH)',
          'cos(θ) = Adjacent ÷ Hypotenuse   (CAH)',
          'tan(θ) = Opposite ÷ Adjacent     (TOA)',
        ],
        note: 'Bonus relationship: tan(θ) = sin(θ) ÷ cos(θ) whenever cos(θ) ≠ 0.',
      },
      {
        type: 'h2',
        text: 'Worked Example 1: Evaluating sin(30°)',
      },
      {
        type: 'example',
        title: 'Using sin(30°) to Find a Height',
        problem:
          'A ladder 10 m long leans against a wall, making a 30° angle with the ground. How high up the wall does it reach?',
        steps: [
          'Identify the sides relative to 30°: the ladder (10 m) is the Hypotenuse; the wall height h is the Opposite side.',
          'Choose the ratio connecting Opposite and Hypotenuse: sin(30°) = h ÷ 10.',
          'Since sin(30°) = 0.5, we have 0.5 = h ÷ 10.',
          'Multiply both sides by 10: h = 5 metres.',
        ],
        answer: '5 metres',
        tryExpr: '10*sin(30)',
      },
      {
        type: 'h2',
        text: 'Special Angles Worth Knowing',
      },
      {
        type: 'formula',
        title: 'Common Degree Values',
        lines: [
          'sin(0°)  = 0     | cos(0°)  = 1     | tan(0°)  = 0',
          'sin(30°) = 0.5   | cos(30°) = √3/2  | tan(30°) = 1/√3',
          'sin(45°) = √2/2  | cos(45°) = √2/2  | tan(45°) = 1',
          'sin(60°) = √3/2  | cos(60°) = 0.5   | tan(60°) = √3',
          'sin(90°) = 1     | cos(90°) = 0     | tan(90°) = undefined',
        ],
        note: 'Notice that tan(90°) is undefined because you cannot divide by cos(90°) = 0.',
      },
      {
        type: 'h2',
        text: 'Degrees vs. Radians: Check Your Calculator Mode',
      },
      {
        type: 'p',
        text: 'The most frequent mistake in trigonometry happens before any algebra begins: leaving a calculator in radians when a problem uses degrees (or vice versa). A full circle is 360° or 2π radians, so 180° = π radians and 30° = π/6 radians. In degrees, sin(30) equals 0.5; in radians, sin(30) evaluates the sine of 30 radians (roughly 1,719°), giving about −0.988.',
      },
      {
        type: 'callout',
        title: 'Quick Sanity Check for sin and cos',
        text: 'Because the hypotenuse is always the longest side of a right triangle, sin(θ) and cos(θ) can never be larger than 1 or smaller than −1. If you ever get sin(θ) = 1.4, check your triangle labels or fraction immediately.',
      },
      {
        type: 'h2',
        text: 'Worked Example 2: Using Tangent to Measure a Tree',
      },
      {
        type: 'example',
        title: 'Finding Height From Distance and Angle',
        problem:
          'Standing 12 metres from the base of a tree, you look up at its top at a 45° angle. Ignoring eye height, how tall is the tree?',
        steps: [
          'Relative to the 45° angle, the 12 m ground distance is Adjacent and the tree height h is Opposite.',
          'Choose the ratio linking Opposite and Adjacent: tan(45°) = h ÷ 12.',
          'Because tan(45°) = 1, we get 1 = h ÷ 12.',
          'Multiply both sides by 12: h = 12 metres.',
        ],
        answer: '12 metres',
        tryExpr: '12*tan(45)',
      },
      {
        type: 'p',
        text: 'Whenever you solve a practical height-and-distance question, draw a neat right triangle first, mark the right-angle square, label the known angle, and write O, A, and H on the three sides before picking your formula. That five-second diagram removes almost all guesswork.',
      },
      {
        type: 'link',
        label: 'Test trig expressions with the Degrees/Radians toggle',
        to: '/',
        description: 'Enter sin(30), cos(60), or tan(45) in Math Solver and switch between DEG and RAD to compare values.',
      },
      {
        type: 'link',
        label: 'Read next: Maths Study Tips for Exams',
        to: '/blog/maths-study-tips-for-exams',
        description: 'Plan spaced practice sessions so formulas like SOH CAH TOA stick effortlessly under exam pressure.',
      },
    ],
  },
  {
    slug: 'maths-study-tips-for-exams',
    title: 'Practical Maths Study Tips That Actually Work for Exams',
    metaTitle: 'Maths Study Tips for Exams | Math Solver',
    metaDescription:
      'Prepare effectively for maths exams with active problem solving, spaced revision, error logs, and smart time-management strategies.',
    category: 'Study Skills',
    readTime: '6 min read',
    publishedDate: '2026-12-28',
    excerpt:
      'Stop rereading highlighted notes that fade overnight. Use proven practice habits to build calm recall, speed, and fewer careless errors on exam day.',
    relatedSlugs: [
      'how-to-check-your-maths-answer',
      'common-algebra-mistakes-and-how-to-avoid-them',
      'how-to-solve-word-problems-in-maths',
    ],
    blocks: [
      {
        type: 'p',
        text: 'You cannot learn to swim by reading a book about water, and you cannot master mathematics simply by reading worked solutions and nodding along. Solutions on a page always look effortless because someone else already made every key decision. Real confidence comes from facing a blank sheet of paper and making those decisions yourself.',
      },
      {
        type: 'h2',
        text: '1. Practise Actively Before Peeking at Solutions',
      },
      {
        type: 'p',
        text: 'Pick a question, cover the solution completely, and commit to writing at least the first two lines on paper. Even when you get stuck, that short struggle primes your brain to remember the missing step far better once you look it up. After seeing a hint, close the solution again and finish the problem from start to finish on your own.',
      },
      {
        type: 'h2',
        text: '2. Keep a Small Error Log',
      },
      {
        type: 'p',
        text: 'Keep one sheet of paper titled "My Repeat Mistakes." Every time you lose a mark during homework or a past paper, write a single short line explaining why—not just "got Question 4 wrong," but specifically "forgot to distribute minus sign inside bracket" or "left calculator in radians instead of degrees." Review that single page for five minutes before every practice test.',
      },
      {
        type: 'h2',
        text: '3. Use Spaced, Mixed Practice',
      },
      {
        type: 'p',
        text: 'Doing 30 identical linear equations in one evening builds temporary rhythm, because you already know what method every problem needs. In an actual exam, questions arrive shuffled without chapter labels. Once you understand a topic, mix it with older topics across shorter sessions spread over several days. Deciding which method to choose—factoring, quadratic formula, or trigonometry—is half the skill.',
      },
      {
        type: 'list',
        items: [
          'Day 1: Learn the concept and solve 5 guided examples carefully.',
          'Day 3: Solve 5 mixed questions without notes to test recall.',
          'Day 7: Re-attempt only the questions you missed or hesitated on.',
          'Final week: Sit at least one full timed past paper under realistic conditions.',
        ],
      },
      {
        type: 'h2',
        text: '4. Derive Formulas Instead of Memorising Blindly',
      },
      {
        type: 'p',
        text: 'Whenever possible, learn the tiny reason behind a formula. Remembering that the area of a triangle is half of a rectangle immediately rescues 1/2 × base × height. Understanding that tan(θ) = sin(θ) ÷ cos(θ) lets you recover tangent values straight from sine and cosine. If your memory wobbles under stress, understanding gives you a reliable backup route.',
      },
      {
        type: 'h2',
        text: '5. Manage Time Calmly During the Exam',
      },
      {
        type: 'p',
        text: 'Use a simple two-pass strategy on exam day. On your first pass, solve every problem you immediately recognise, keeping your working neat so partial method marks stay easy to award. If a question stalls you for more than two minutes, circle its number and move on—fresh eyes often unlock it later during your second pass.',
      },
      {
        type: 'callout',
        title: 'Write Out Every Step Cleanly',
        text: 'Exams frequently award method marks for correct setup, proper formula substitution, and valid simplification even if a final arithmetic step slips. Clear line-by-line working protects marks and makes your final five-minute review dramatically faster.',
      },
      {
        type: 'h2',
        text: 'Use Tools to Understand, Not Skip Steps',
      },
      {
        type: 'p',
        text: 'When practising independently, treat a math solver as a patient checker: attempt the question on paper first, then compare your lines against the step-by-step trace. Spotting exactly which line diverged teaches far more than staring at a bare final answer.',
      },
      {
        type: 'h2',
        text: '6. Look After Sleep and Exam-Day Focus',
      },
      {
        type: 'p',
        text: 'Fatigue is the silent enemy of arithmetic accuracy. Late-night cramming might help you recognise a few definitions, yet it dramatically increases sign errors, dropped decimals, and blank moments under time pressure. Finishing a focused 45-minute practice set earlier in the evening and sleeping well consistently outperforms marathon revision sessions.',
      },
      {
        type: 'p',
        text: 'On the morning of the paper, warm up with three easy arithmetic or linear equations rather than attempting the hardest past-paper problem you can find. Getting your pen moving calmly on familiar steps builds steady confidence before the clock starts.',
      },
      {
        type: 'link',
        label: 'Open Math Solver to check your practice problems',
        to: '/',
        description: 'Verify arithmetic, linear equations, and quadratic problems with clear step-by-step working.',
      },
      {
        type: 'link',
        label: 'Read next: How to Check Your Maths Answer',
        to: '/blog/how-to-check-your-maths-answer',
        description: 'Master fast back-substitution and estimation tricks for exam day.',
      },
    ],
  },
];
