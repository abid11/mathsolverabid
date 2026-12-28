import type { Article } from './articleTypes';

export const ARTICLES_PART_1: Article[] = [
  {
    slug: 'how-to-solve-linear-equations-step-by-step',
    title: 'How to Solve Linear Equations Step by Step',
    metaTitle: 'How to Solve Linear Equations Step by Step | Math Solver',
    metaDescription:
      'Learn how to solve one-step, two-step, and multi-step linear equations with clear worked examples, balancing rules, and fast checking methods.',
    category: 'Algebra',
    readTime: '6 min read',
    publishedDate: '2026-12-27',
    excerpt:
      'Master the balancing method for linear equations from simple two-step problems to equations with brackets and variables on both sides.',
    relatedSlugs: [
      'common-algebra-mistakes-and-how-to-avoid-them',
      'quadratic-formula-explained-with-examples',
      'how-to-check-your-maths-answer',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A linear equation is an algebraic statement where the highest power of the unknown variable is 1. When you plot a linear equation on a coordinate grid, it forms a straight line, which is where the word "linear" comes from. Equations such as 2x + 5 = 15, 7 − 3x = 1, and 4(x − 2) = 2x + 6 all follow one reliable principle: whatever operation you perform on the left-hand side, you must perform the exact same operation on the right-hand side.',
      },
      {
        type: 'h2',
        text: 'Think of an Equation Like a Balanced Scale',
      },
      {
        type: 'p',
        text: 'The equals sign does not mean "put the answer here." It means the left side and the right side hold the exact same value. If you remove 5 from the left side without removing 5 from the right side, the balance tips and the statement stops being true. Solving for x simply means stripping away the numbers around x one careful layer at a time until x stands alone on one side.',
      },
      {
        type: 'h2',
        text: 'The Reliable Four-Step Method',
      },
      {
        type: 'p',
        text: 'Whether an equation looks short or intimidating, the same four-step workflow solves almost every linear equation you will encounter in school, university preparation, or everyday budgeting and distance problems.',
      },
      {
        type: 'list',
        items: [
          'Step 1 — Expand brackets and combine like terms on each side separately.',
          'Step 2 — Move all variable terms (like 2x or −x) to one side and all plain numbers (constants) to the opposite side using inverse operations.',
          'Step 3 — Divide or multiply both sides by the coefficient in front of the variable to isolate x.',
          'Step 4 — Substitute your answer back into the original equation to confirm both sides match.',
        ],
      },
      {
        type: 'h2',
        text: 'Worked Example 1: Two-Step Linear Equation',
      },
      {
        type: 'example',
        title: 'Solving 2x + 5 = 15',
        problem: 'Find the value of x in 2x + 5 = 15.',
        steps: [
          'Subtract 5 from both sides to undo the +5: 2x + 5 − 5 = 15 − 5, which simplifies to 2x = 10.',
          'Divide both sides by 2 to undo multiplying by 2: 2x ÷ 2 = 10 ÷ 2, giving x = 5.',
          'Check by substituting x = 5 back into the original equation: 2(5) + 5 = 10 + 5 = 15. Both sides match.',
        ],
        answer: 'x = 5',
        tryExpr: '2x+5=15',
      },
      {
        type: 'p',
        text: 'Notice why we undo addition before division. The variable x was multiplied by 2 first, and then 5 was added. When unwrapping an expression to isolate x, you reverse the usual order of operations—peeling off the outer layers first so the core term stays clean.',
      },
      {
        type: 'h2',
        text: 'Worked Example 2: Variables on Both Sides and Brackets',
      },
      {
        type: 'example',
        title: 'Solving 3(x − 2) = x + 4',
        problem: 'Expand and solve 3(x − 2) = x + 4.',
        steps: [
          'Expand the bracket by multiplying 3 by every term inside: 3x − 6 = x + 4.',
          'Subtract x from both sides to gather x terms on the left: 2x − 6 = 4.',
          'Add 6 to both sides to gather constants on the right: 2x = 10.',
          'Divide both sides by 2: x = 5.',
          'Verify in the original equation: Left side = 3(5 − 2) = 3(3) = 9. Right side = 5 + 4 = 9. Confirmed.',
        ],
        answer: 'x = 5',
        tryExpr: '3(x-2)=x+4',
      },
      {
        type: 'p',
        text: 'If you prefer keeping the variable term positive, you can move x terms to whichever side already has the larger coefficient. In 3x − 6 = x + 4, the left side has 3x while the right side has 1x, so subtracting x keeps a positive 2x on the left and avoids extra negative division.',
      },
      {
        type: 'h2',
        text: 'Worked Example 3: Negative Coefficients',
      },
      {
        type: 'p',
        text: 'Negative signs trip up many learners, so keep the sign attached to the term directly behind it. Consider 14 − 3x = 2, where the minus belongs to 3x, not to 14.',
      },
      {
        type: 'example',
        title: 'Solving 14 − 3x = 2',
        problem: 'Find x when 14 − 3x = 2.',
        steps: [
          'Subtract 14 from both sides: −3x = 2 − 14, which simplifies to −3x = −12.',
          'Divide both sides by −3 (a negative divided by a negative is positive): x = (−12) ÷ (−3) = 4.',
          'Check: 14 − 3(4) = 14 − 12 = 2. Exact match.',
        ],
        answer: 'x = 4',
        tryExpr: '14-3x=2',
      },
      {
        type: 'h2',
        text: 'Special Cases: No Solution and Infinitely Many Solutions',
      },
      {
        type: 'p',
        text: 'Occasionally, every variable term cancels out while you simplify. When that happens, read the remaining numerical statement carefully. If you obtain a true statement like 0 = 0 or 5 = 5, the equation is an identity, meaning every real number satisfies it. If you obtain a false statement like 3 = 7, the equation is a contradiction and has no solution at all—for example, x + 3 = x + 7.',
      },
      {
        type: 'callout',
        title: 'Quick Tip for Fractions in Linear Equations',
        text: 'If a linear equation contains fractions like x/3 + 2 = 5, multiply every term on both sides by the denominator (here 3) right away to clear the fraction: x + 6 = 15, so x = 9. Don’t forget to multiply standalone whole numbers like 2 and 5 as well.',
      },
      {
        type: 'h2',
        text: 'Keep Practising with Instant Verification',
      },
      {
        type: 'p',
        text: 'The fastest way to build speed and accuracy with linear equations is to solve them on paper first and then check each line against a clear worked trace. That way you spot sign errors or distribution slips immediately rather than repeating them across an entire worksheet. Remember that clean presentation—one equals sign per line, aligned vertically—makes self-checking effortless under exam pressure.',
      },
      {
        type: 'link',
        label: 'Open the free Math Solver',
        to: '/',
        description: 'Enter any linear equation such as 2x+5=15 or 3(x-2)=x+4 to inspect every step and see the line graph.',
      },
      {
        type: 'link',
        label: 'Read next: Common Algebra Mistakes and How to Avoid Them',
        to: '/blog/common-algebra-mistakes-and-how-to-avoid-them',
        description: 'Learn the sign and bracket traps that cost the most marks in algebra homework and exams.',
      },
    ],
  },
  {
    slug: 'quadratic-formula-explained-with-examples',
    title: 'Quadratic Formula Explained With Worked Examples',
    metaTitle: 'Quadratic Formula Explained With Examples | Math Solver',
    metaDescription:
      'Understand the quadratic formula, the discriminant b² − 4ac, and how to find two real roots, repeated roots, or complex roots with step-by-step examples.',
    category: 'Algebra',
    readTime: '7 min read',
    publishedDate: '2026-12-27',
    excerpt:
      'Break down ax² + bx + c = 0 using the quadratic formula, learn what the discriminant reveals before you calculate, and practise three distinct cases.',
    relatedSlugs: [
      'how-to-solve-linear-equations-step-by-step',
      'exponents-and-roots-beginner-guide',
      'how-to-check-your-maths-answer',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A quadratic equation is a polynomial equation of degree 2—meaning its highest exponent on the variable is x². Unlike linear equations, which produce straight lines and typically one solution, quadratic equations curve into U-shaped or arch-shaped parabolas. Depending on where that curve sits relative to the horizontal axis, a quadratic can cross the axis twice, touch it once, or miss it completely.',
      },
      {
        type: 'h2',
        text: 'Standard Form and the Quadratic Formula',
      },
      {
        type: 'p',
        text: 'Before you apply the quadratic formula, rearrange the equation so that zero sits alone on the right-hand side. Identify the three numerical coefficients a, b, and c carefully, keeping every negative sign attached to its coefficient. If a term is missing—for example, no plain x term—its coefficient is 0.',
      },
      {
        type: 'formula',
        title: 'Standard Form and Quadratic Formula',
        lines: [
          'ax² + bx + c = 0   (where a ≠ 0)',
          'x = (−b ± √(b² − 4ac)) / (2a)',
        ],
        note: 'The ± symbol means you calculate the formula twice: once using + and once using −.',
      },
      {
        type: 'h2',
        text: 'Why the Discriminant Matters First',
      },
      {
        type: 'p',
        text: 'The expression inside the square root, Δ = b² − 4ac, is called the discriminant. Computing Δ first saves time and immediately tells you what kind of solutions to expect before taking any square root:',
      },
      {
        type: 'list',
        items: [
          'If Δ > 0: The equation has two distinct real roots (the parabola crosses the x-axis twice).',
          'If Δ = 0: The equation has one repeated real root (the vertex of the parabola just touches the x-axis).',
          'If Δ < 0: The equation has two complex conjugate roots containing i = √(−1) (the parabola does not cross the real x-axis).',
        ],
      },
      {
        type: 'p',
        text: 'As a bonus, when Δ is a perfect square such as 1, 4, 9, 16, or 25, both roots will be neat rational numbers—which also tells you the quadratic could have been factored directly.',
      },
      {
        type: 'h2',
        text: 'Worked Example 1: Two Distinct Real Roots',
      },
      {
        type: 'example',
        title: 'Solving x² − 5x + 6 = 0',
        problem: 'Use the quadratic formula to find both roots of x² − 5x + 6 = 0.',
        steps: [
          'Read off the coefficients: a = 1, b = −5, c = 6.',
          'Compute the discriminant: Δ = (−5)² − 4(1)(6) = 25 − 24 = 1.',
          'Since Δ = 1 > 0, expect two distinct real roots.',
          'Substitute into the formula: x = (−(−5) ± √1) ÷ (2 × 1) = (5 ± 1) ÷ 2.',
          'Compute both branches: x₁ = (5 − 1) ÷ 2 = 2 and x₂ = (5 + 1) ÷ 2 = 3.',
        ],
        answer: 'x = 2 and x = 3',
        tryExpr: 'x^2-5x+6=0',
      },
      {
        type: 'p',
        text: 'Notice that x² − 5x + 6 also factors cleanly into (x − 2)(x − 3) = 0, giving the exact same roots. When factoring looks obvious, it is faster; when coefficients are awkward or roots are irrational decimals, the quadratic formula never fails.',
      },
      {
        type: 'h2',
        text: 'Worked Example 2: One Repeated Real Root',
      },
      {
        type: 'example',
        title: 'Solving x² − 6x + 9 = 0',
        problem: 'Find the solution to x² − 6x + 9 = 0.',
        steps: [
          'Coefficients: a = 1, b = −6, c = 9.',
          'Discriminant: Δ = (−6)² − 4(1)(9) = 36 − 36 = 0.',
          'Because Δ = 0, the ± √0 part drops out: x = 6 ÷ 2 = 3.',
          'Check: (3)² − 6(3) + 9 = 9 − 18 + 9 = 0.',
        ],
        answer: 'x = 3 (repeated root)',
        tryExpr: 'x^2-6x+9=0',
      },
      {
        type: 'h2',
        text: 'Worked Example 3: Negative Discriminant (Complex Roots)',
      },
      {
        type: 'example',
        title: 'Solving x² + 4 = 0',
        problem: 'Determine the roots of x² + 4 = 0.',
        steps: [
          'Coefficients: a = 1, b = 0, c = 4.',
          'Discriminant: Δ = 0² − 4(1)(4) = −16.',
          'Since Δ < 0, there are no real solutions. Using √(−16) = 4i gives x = (0 ± 4i) ÷ 2 = ±2i.',
        ],
        answer: 'x = 2i and x = −2i',
        tryExpr: 'x^2+4=0',
      },
      {
        type: 'h2',
        text: 'Watch Out for Common Quadratic Formula Pitfalls',
      },
      {
        type: 'p',
        text: 'Three small habits prevent nearly every error with the quadratic formula. First, always wrap a negative b in parentheses when squaring it: write (−5)² = 25, never −5² = −25. Second, divide the entire numerator (−b ± √Δ) by 2a—not just the square root part. Third, if you have a non-zero right-hand side such as x² − 5x = −6, move every term to the left side first so that c carries the right sign (+6 instead of −6).',
      },
      {
        type: 'p',
        text: 'Once you find the roots, verify them by substituting each value back into the original equation or by checking Vieta’s shortcuts: the sum of the two roots should equal −b/a and their product should equal c/a. For x² − 5x + 6 = 0, the roots 2 and 3 add to 5 (= −(−5)/1) and multiply to 6 (= 6/1)—a fast, reliable confirmation.',
      },
      {
        type: 'link',
        label: 'Test your quadratics in the Math Solver',
        to: '/',
        description: 'Enter equations like x^2-5x+6=0 or 2x^2-4x-6=0 to see the discriminant, both roots, and a live parabola graph.',
      },
      {
        type: 'link',
        label: 'Read next: Exponents and Roots Beginner Guide',
        to: '/blog/exponents-and-roots-beginner-guide',
        description: 'Strengthen your understanding of squaring, square roots, and index laws behind quadratic equations.',
      },
    ],
  },
  {
    slug: 'order-of-operations-pemdas-guide',
    title: 'Order of Operations: A Complete PEMDAS & BODMAS Guide',
    metaTitle: 'Order of Operations (PEMDAS / BODMAS) Guide | Math Solver',
    metaDescription:
      'Learn why 12*(3+4)^2 equals 588 and not 7056. Master PEMDAS and BODMAS rules with clear worked examples and left-to-right tie-breaking.',
    category: 'Arithmetic',
    readTime: '6 min read',
    publishedDate: '2026-12-27',
    excerpt:
      'Stop losing marks to ambiguous arithmetic. Learn the exact priority hierarchy of parentheses, exponents, multiplication/division, and addition/subtraction.',
    relatedSlugs: [
      'common-algebra-mistakes-and-how-to-avoid-them',
      'exponents-and-roots-beginner-guide',
      'fractions-decimals-and-percentages-explained',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Why do two people sometimes get different answers to the exact same arithmetic question like 24 ÷ 4 × 2 or 3 + 4 × 5? Almost every disagreement comes down to the order of operations—the agreed set of rules that ensures every mathematician, student, spreadsheet, and calculator evaluates an expression the exact same way, regardless of where it is read.',
      },
      {
        type: 'h2',
        text: 'PEMDAS and BODMAS Mean the Exact Same Thing',
      },
      {
        type: 'p',
        text: 'Depending on where you studied, you may have learned PEMDAS (Parentheses, Exponents, Multiplication and Division, Addition and Subtraction) or BODMAS (Brackets, Orders, Division and Multiplication, Addition and Subtraction). In some regions it is taught as BIDMAS, where I stands for Indices. All three acronyms describe the exact same four priority tiers:',
      },
      {
        type: 'list',
        items: [
          'Tier 1 — Parentheses / Brackets: Evaluate everything inside ( ), [ ], and { } from innermost outward.',
          'Tier 2 — Exponents / Orders: Evaluate powers like 4², roots like √144, and factorials like 5!.',
          'Tier 3 — Multiplication and Division: Equal priority. Evaluate strictly from left to right.',
          'Tier 4 — Addition and Subtraction: Equal priority. Evaluate strictly from left to right.',
        ],
      },
      {
        type: 'callout',
        title: 'The Biggest Myth About PEMDAS',
        text: 'Multiplication does NOT come before division, and addition does NOT come before subtraction. In 10 − 3 + 2, you work left to right: 10 − 3 = 7, then 7 + 2 = 9. Doing addition first would wrongly give 10 − 5 = 5.',
      },
      {
        type: 'h2',
        text: 'Worked Example 1: Parentheses and Multiplication',
      },
      {
        type: 'example',
        title: 'Evaluating 12 × (3 + 4)',
        problem: 'Simplify 12*(3+4).',
        steps: [
          'Parentheses first: 3 + 4 = 7.',
          'Now multiply: 12 × 7 = 84.',
        ],
        answer: '84',
        tryExpr: '12*(3+4)',
      },
      {
        type: 'h2',
        text: 'Worked Example 2: Adding an Exponent',
      },
      {
        type: 'example',
        title: 'Evaluating 12 × (3 + 4)²',
        problem: 'Simplify 12*(3+4)^2.',
        steps: [
          'Parentheses first: 3 + 4 = 7.',
          'Exponent second (before multiplying by 12): 7² = 49.',
          'Multiplication third: 12 × 49 = 588.',
        ],
        answer: '588',
        tryExpr: '12*(3+4)^2',
      },
      {
        type: 'p',
        text: 'A classic mistake is multiplying 12 × 7 = 84 first and then squaring 84 to get 7,056. Exponents always bind tightly to the expression directly beneath them—here only (3 + 4) is squared, not the 12. If you actually wanted to square the whole product, you would need outer brackets: (12 × (3 + 4))².',
      },
      {
        type: 'h2',
        text: 'Worked Example 3: Left-to-Right Tie Breaking',
      },
      {
        type: 'example',
        title: 'Evaluating 24 ÷ 4 × 2 + 5',
        problem: 'Compute 24 / 4 * 2 + 5 carefully.',
        steps: [
          'Division and multiplication share Tier 3, so evaluate left to right: 24 ÷ 4 = 6.',
          'Next multiply: 6 × 2 = 12.',
          'Finally add: 12 + 5 = 17.',
        ],
        answer: '17',
        tryExpr: '24/4*2+5',
      },
      {
        type: 'h2',
        text: 'How Fraction Bars and Roots Act as Hidden Brackets',
      },
      {
        type: 'p',
        text: 'In printed textbooks, a long horizontal fraction bar groups the entire top expression together and the entire bottom expression together automatically. When you type that same fraction on a single line into a computer or calculator, you must add parentheses: write (8 + 4) / (2 + 1) = 4, not 8 + 4 / 2 + 1 = 11. The same rule applies to square root bars—always wrap multi-term insides like sqrt(9 + 16) = 5.',
      },
      {
        type: 'h2',
        text: 'Tips for Nested Brackets and Unary Minus Signs',
      },
      {
        type: 'p',
        text: 'Pay close attention to the difference between −3² and (−3)². Without brackets, the exponent applies only to 3, so −3² means −(3²) = −9. With brackets, the negative sign is inside the base, so (−3)² = (−3) × (−3) = +9. When writing expressions on paper or typing them into a solver, adding clear parentheses around negative bases, exponents, and denominators removes all guesswork and prevents silent errors.',
      },
      {
        type: 'link',
        label: 'Check any multi-step expression in Math Solver',
        to: '/',
        description: 'Watch how expressions like 12*(3+4)^2 are parsed and reduced one operation at a time.',
      },
      {
        type: 'link',
        label: 'Read next: How to Check Your Maths Answer',
        to: '/blog/how-to-check-your-maths-answer',
        description: 'Simple sanity checks and estimation habits to catch arithmetic errors before submitting work.',
      },
    ],
  },
  {
    slug: 'how-to-solve-word-problems-in-maths',
    title: 'How to Solve Word Problems in Maths Without Getting Stuck',
    metaTitle: 'How to Solve Maths Word Problems Step by Step | Math Solver',
    metaDescription:
      'Turn confusing maths word problems into simple equations using a repeatable five-step translation framework with realistic worked examples.',
    category: 'Problem Solving',
    readTime: '7 min read',
    publishedDate: '2026-12-27',
    excerpt:
      'Learn how to strip out filler text, define your variable cleanly, translate everyday phrases into algebra, and verify your answer in context.',
    relatedSlugs: [
      'how-to-solve-linear-equations-step-by-step',
      'fractions-decimals-and-percentages-explained',
      'maths-study-tips-for-exams',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Many students who comfortably solve 2x + 5 = 15 freeze when the exact same problem arrives disguised as a paragraph. Word problems feel harder not because the arithmetic is tougher, but because you have to act as a translator first—converting English sentences into clean mathematical relationships before you can even start calculating.',
      },
      {
        type: 'h2',
        text: 'The Five-Step Translation Framework',
      },
      {
        type: 'p',
        text: 'Rather than grabbing random numbers from the prompt and guessing whether to multiply or subtract, follow this calm five-step checklist every time:',
      },
      {
        type: 'list',
        items: [
          'Read once for the big picture, then read a second time underlining numbers, units, and the exact question being asked.',
          'Define a single variable clearly in writing (for example: "Let x = the price of one notebook").',
          'Translate each sentence into mathematical relationships using keywords and a quick sketch if shapes or motion are involved.',
          'Solve the resulting equation step by step on clean lines.',
          'Answer in a full sentence with the correct units and verify that the number makes practical sense in the story.',
        ],
      },
      {
        type: 'h2',
        text: 'Translating Everyday Phrases into Algebra',
      },
      {
        type: 'formula',
        title: 'Common Keyword Translations',
        lines: [
          '"sum of", "more than", "increased by"    →  + (addition)',
          '"difference", "less than", "decreased by" →  − (subtraction; watch order)',
          '"times", "product of", "per"              →  × (multiplication)',
          '"shared equally", "ratio of", "out of"    →  ÷ (division)',
          '"is", "equals", "gives", "total is"       →  =',
        ],
        note: 'Be careful with "5 less than x": that translates to x − 5, not 5 − x.',
      },
      {
        type: 'h2',
        text: 'Worked Example 1: Shopping Total',
      },
      {
        type: 'example',
        title: 'Notebook and Pen Problem',
        problem:
          'Sam buys 3 identical notebooks and a pen costing $4. The total bill is $19. How much does one notebook cost?',
        steps: [
          'Let x = the cost of one notebook (in dollars).',
          'Three notebooks cost 3x. Adding the $4 pen gives 3x + 4 = 19.',
          'Subtract 4 from both sides: 3x = 15.',
          'Divide by 3: x = 5.',
          'Check in context: 3 notebooks at $5 each is $15, plus the $4 pen equals $19.',
        ],
        answer: 'One notebook costs $5.',
        tryExpr: '3x+4=19',
      },
      {
        type: 'h2',
        text: 'Worked Example 2: Rectangle Perimeter',
      },
      {
        type: 'example',
        title: 'Finding Garden Dimensions',
        problem:
          'A rectangular garden is 4 metres longer than it is wide. Its total perimeter is 28 metres. Find the width and length.',
        steps: [
          'Let w = width in metres. Then length = w + 4.',
          'Perimeter of a rectangle is 2(width + length), so 2(w + w + 4) = 28.',
          'Simplify inside the bracket: 2(2w + 4) = 28.',
          'Divide both sides by 2: 2w + 4 = 14.',
          'Subtract 4: 2w = 10, so w = 5 metres. Therefore length = 5 + 4 = 9 metres.',
          'Check perimeter: 5 + 9 + 5 + 9 = 28 metres.',
        ],
        answer: 'Width = 5 m, Length = 9 m.',
        tryExpr: '2(2w+4)=28',
      },
      {
        type: 'h2',
        text: 'Watch Out for Red Herrings and Mismatched Units',
      },
      {
        type: 'p',
        text: 'Exam writers sometimes include an extra number you do not actually need—such as the age of a driver in a speed problem or the day of the week on a shopping receipt. Ask yourself whether each number directly affects the quantity requested. Just as importantly, check units before forming an equation: convert hours and minutes to the same unit, or centimetres and metres to the same unit, right at the start.',
      },
      {
        type: 'h2',
        text: 'Check Reasonableness Before Moving On',
      },
      {
        type: 'p',
        text: 'A two-second reality check catches huge setup mistakes immediately. If a word problem asks for the price of a cup of coffee and your equation yields $420 or −$3.50, something went wrong during translation—usually a swapped subtraction, a forgotten multiplier, or missing brackets. Sketching a quick bar model, table, or labelled rectangle also reveals hidden relationships far faster than staring at dense prose.',
      },
      {
        type: 'link',
        label: 'Verify your equation in Math Solver',
        to: '/',
        description: 'Once you write down the equation from a word problem, solve and double-check every step instantly.',
      },
      {
        type: 'link',
        label: 'Read next: How to Solve Linear Equations Step by Step',
        to: '/blog/how-to-solve-linear-equations-step-by-step',
        description: 'Brush up on the algebra steps you use after translating a word problem.',
      },
    ],
  },
  {
    slug: 'common-algebra-mistakes-and-how-to-avoid-them',
    title: 'Common Algebra Mistakes and How to Avoid Them',
    metaTitle: 'Common Algebra Mistakes & How to Avoid Them | Math Solver',
    metaDescription:
      'Spot the most common algebra errors—distributing negatives, squaring binomials, cancelling terms incorrectly, and dropping signs—and learn quick fixes.',
    category: 'Algebra',
    readTime: '7 min read',
    publishedDate: '2026-12-27',
    excerpt:
      'Most lost marks in algebra come from a handful of repeatable slips rather than hard concepts. Learn how to catch and eliminate every one of them.',
    relatedSlugs: [
      'how-to-solve-linear-equations-step-by-step',
      'order-of-operations-pemdas-guide',
      'how-to-check-your-maths-answer',
    ],
    blocks: [
      {
        type: 'p',
        text: 'When teachers mark algebra papers, they rarely see completely random mistakes. Instead, the exact same handful of errors show up across classrooms around the world. Becoming aware of these traps—and knowing one fast way to test for each—often lifts accuracy noticeably without learning a single new formula.',
      },
      {
        type: 'h2',
        text: '1. Forgetting to Distribute a Negative Sign',
      },
      {
        type: 'p',
        text: 'When subtracting a bracketed expression, the minus sign belongs to every term inside the bracket, not just the first one. Treat a leading minus sign as multiplying every term inside by −1.',
      },
      {
        type: 'formula',
        title: 'Right vs. Wrong',
        lines: [
          'Wrong:   −(x − 4) = −x − 4',
          'Correct: −(x − 4) = −x + 4',
        ],
      },
      {
        type: 'h2',
        text: '2. Squaring a Binomial Term by Term',
      },
      {
        type: 'p',
        text: 'Perhaps the most famous mistake in all of school algebra is assuming (x + 3)² equals x² + 9. Exponents do not distribute across addition or subtraction. Test it with x = 2: (2 + 3)² = 25, whereas 2² + 9 = 13. Always write the bracket twice and expand all four products.',
      },
      {
        type: 'formula',
        title: 'Expand Both Brackets',
        lines: [
          '(x + 3)² = (x + 3)(x + 3) = x² + 3x + 3x + 9 = x² + 6x + 9',
        ],
      },
      {
        type: 'h2',
        text: '3. Dividing Only Part of a Numerator',
      },
      {
        type: 'p',
        text: 'You cannot cancel a single term in the top of a fraction when it is connected by a plus or minus sign. For instance, (x + 6) ÷ 2 is NOT x + 3; it splits into x/2 + 6/2 = x/2 + 3. Only common factors that multiply the entire numerator can cancel with the denominator.',
      },
      {
        type: 'h2',
        text: '4. Confusing −x² With (−x)²',
      },
      {
        type: 'p',
        text: 'When substituting x = −4 into −x², always put the substituted number inside brackets: −(−4)² = −(16) = −16. By contrast, (−4)² = +16. That tiny pair of brackets prevents countless sign errors inside the quadratic formula and polynomial evaluation.',
      },
      {
        type: 'h2',
        text: '5. Dropping Solutions When Dividing by a Variable',
      },
      {
        type: 'p',
        text: 'Suppose you see x² = 5x. Dividing both sides by x gives x = 5, which silently loses the valid solution x = 0 because you effectively divided by zero when x = 0. Instead, move everything to one side and factor: x² − 5x = 0 gives x(x − 5) = 0, yielding both x = 0 and x = 5.',
      },
      {
        type: 'h2',
        text: '6. Mixing Up Like Terms',
      },
      {
        type: 'p',
        text: 'Only terms with the exact same variable raised to the exact same exponent can be combined. So 3x + 2x = 5x, but 3x + 2x² cannot be combined into 5x³ or 5x². Treat x and x² like different units—you would not add metres and square metres directly.',
      },
      {
        type: 'h2',
        text: '7. Test Any Simplification With a Number',
      },
      {
        type: 'example',
        title: 'Catching Mistakes by Plugging in a Test Value',
        problem: 'Check whether 2(x − 3) − (x − 5) simplifies to x − 1 or x − 11.',
        steps: [
          'Pick a simple test value like x = 4 (avoid 0 or 1, which sometimes hide exponent errors).',
          'Original expression at x = 4: 2(4 − 3) − (4 − 5) = 2(1) − (−1) = 2 + 1 = 3.',
          'First candidate (x − 1) at x = 4: 4 − 1 = 3. Matches!',
          'Second candidate (x − 11) at x = 4: 4 − 11 = −7. Does not match.',
        ],
        answer: 'The correct simplification is x − 1.',
        tryExpr: '2(4-3)-(4-5)',
      },
      {
        type: 'callout',
        title: 'Slow Down at Sign Changes',
        text: 'Whenever you move a term across an equals sign or open a bracket with a minus in front, pause for one second and write the intermediate line instead of skipping steps in your head. Clean working saves more time than rushing and redoing a problem from scratch.',
      },
      {
        type: 'link',
        label: 'Double-check your algebra in Math Solver',
        to: '/',
        description: 'Enter linear or quadratic equations and compare every step against your written working.',
      },
      {
        type: 'link',
        label: 'Read next: Quadratic Formula Explained With Examples',
        to: '/blog/quadratic-formula-explained-with-examples',
        description: 'Apply clean sign handling to solve every type of quadratic equation accurately.',
      },
    ],
  },
];
