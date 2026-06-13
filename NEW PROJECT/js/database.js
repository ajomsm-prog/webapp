export const COURSES = {
  ai: {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Learn neural networks, machine learning, and the power of Large Language Models.',
    icon: 'fa-brain',
    lessons: [
      {
        id: 'ai_1',
        title: 'Foundations of AI',
        tip: 'AI is inspired by how humans learn, but uses math instead of organic neurons!',
        icon: 'fa-graduation-cap',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is the primary difference between Artificial Intelligence (AI) and Machine Learning (ML)?',
            options: [
              'AI is the broad concept of smart machines; ML is a subset where machines learn from data.',
              'AI relies on robots; ML runs strictly on virtual cloud networks.',
              'ML learns from logic gates; AI learns from human cells.',
              'AI is outdated; ML is the modern term for all software.'
            ],
            answer: 0,
            hint: 'Think about which term represents the wider umbrella and which is the data-driven method.',
            explanation: 'AI is the umbrella term for machines performing intelligent tasks. ML is the specific method of training computers using data.'
          },
          {
            type: 'match-pairs',
            question: 'Match these AI subfields with their core descriptions:',
            pairs: [
              { term: 'Computer Vision', match: 'Understanding images and videos' },
              { term: 'NLP', match: 'Processing and analyzing text languages' },
              { term: 'Robotics', match: 'Physical interaction with environments' }
            ],
            hint: 'Visual deals with images, NLP deals with text and languages.'
          },
          {
            type: 'fill-blank',
            question: 'Complete the statement regarding learning paradigms:',
            sentence: 'In _ learning, algorithms learn from labeled samples, while in _ learning, they discover hidden patterns in unlabeled data.',
            blanks: ['supervised', 'unsupervised'],
            options: ['supervised', 'unsupervised', 'reinforcement', 'deep', 'recurrent'],
            hint: 'Think of "supervised" as having a teacher (labels) and "unsupervised" as working alone (no labels).'
          },
          {
            type: 'multiple-choice',
            question: 'Which of these is an example of Reinforcement Learning?',
            options: [
              'An algorithm sorting emails into spam and inbox classes.',
              'An agent learning to play chess by receiving rewards for winning moves.',
              'A system predicting housing prices based on average square feet.',
              'A recommendation engine showing movies based on your historical logs.'
            ],
            answer: 1,
            hint: 'Look for the option that involves an agent receiving feedback (rewards/penalties) through trial-and-error actions.',
            explanation: 'Reinforcement learning trains models through trial and error, rewarding success and penalizing failure.'
          }
        ]
      },
      {
        id: 'ai_2',
        title: 'Neural Networks & Deep Learning',
        tip: 'Neural nets stack layers of virtual neurons, tuning weights until they guess correctly!',
        icon: 'fa-network-wired',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is a "Weight" in an artificial neural network node?',
            options: [
              'The storage size of the neural model in megabytes.',
              'The importance or strength of an input signal passing through the node.',
              'The physical mass of the computer processing the calculation.',
              'The time it takes for a signal to traverse a layer.'
            ],
            answer: 1,
            hint: 'A weight adjusts the influence of a signal. Higher weights mean higher impact.',
            explanation: 'Weights scale input values, representing how much influence a specific signal has on the final outcome.'
          },
          {
            type: 'fill-blank',
            question: 'Complete this activation function definition:',
            sentence: 'To introduce non-linearity, neural networks apply an _ function, which decides if a neuron should _ its output signal.',
            blanks: ['activation', 'fire'],
            options: ['activation', 'fire', 'multiply', 'dampen', 'normalize'],
            hint: 'The function activates the node, causing it to send (or "fire") the signal forward.'
          },
          {
            type: 'match-pairs',
            question: 'Match the neural layers with their function:',
            pairs: [
              { term: 'Input Layer', match: 'Receives the raw features directly' },
              { term: 'Hidden Layer', match: 'Extracts features and finds weights' },
              { term: 'Output Layer', match: 'Produces the final prediction class' }
            ],
            hint: 'Input starts the network, Output finishes it, and Hidden is in between.'
          },
          {
            type: 'multiple-choice',
            question: 'What does the term "Overfitting" mean in deep learning models?',
            options: [
              'The model fits perfectly into low-end devices.',
              'The model memorizes the training data but fails to generalize to new data.',
              'The model uses too many graphics cards during calculation.',
              'The training process takes too much time to converge.'
            ],
            answer: 1,
            hint: 'This occurs when a model is too tailored to its study guides and fails on the actual test.',
            explanation: 'Overfitting occurs when a neural network learns the noise and details of the training set too well, hindering its performance on new, unseen test data.'
          }
        ]
      },
      {
        id: 'ai_3',
        title: 'Transformers & Large Language Models',
        tip: 'LLMs read millions of books to predict the single next word in a sentence!',
        icon: 'fa-robot',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What revolutionary mechanism allows Transformer models to process language efficiently?',
            options: [
              'Visual segmentation grids.',
              'Self-Attention (weighing the relationship between words).',
              'Running word-by-word reading.',
              'Random database query loops.'
            ],
            answer: 1,
            hint: 'It allows the model to "pay attention" to context words dynamically, no matter how far away.',
            explanation: 'The self-attention mechanism lets a model evaluate how words relate to other words in the same sentence, regardless of distance.'
          },
          {
            type: 'fill-blank',
            question: 'Complete the description of LLM training:',
            sentence: 'LLMs are trained in two stages: general _ on vast text corporas, followed by _ to align behavior with helpful instructions.',
            blanks: ['pre-training', 'fine-tuning'],
            options: ['pre-training', 'fine-tuning', 'compiling', 'scraping', 'testing'],
            hint: 'Initial training is general (pre-training); subsequent tuning aligns it with custom guides.'
          },
          {
            type: 'match-pairs',
            question: 'Match the prompt engineering concepts:',
            pairs: [
              { term: 'Zero-shot', match: 'Asking for a response without examples' },
              { term: 'Few-shot', match: 'Providing input-output demonstrations' },
              { term: 'CoT', match: 'Encouraging step-by-step thinking' }
            ],
            hint: 'Zero means none, Few means a couple, CoT stands for Chain-of-Thought (logical steps).'
          }
        ]
      }
    ]
  },
  
  finance: {
    id: 'finance',
    title: 'Finance & Wealth',
    description: 'Master budgeting rules, compound interest, stock markets, and smart investing.',
    icon: 'fa-coins',
    lessons: [
      {
        id: 'fin_1',
        title: 'Smart Budgeting & Savings',
        tip: 'A budget isn’t a restriction; it’s a blueprint that gives every dollar a job!',
        icon: 'fa-piggy-bank',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is the popular "50/30/20 rule" of budgeting?',
            options: [
              '50% Investing, 30% Spending, 20% Taxes.',
              '50% Needs, 30% Wants, 20% Savings & Debt payoff.',
              '50% Rent, 30% Groceries, 20% Entertainment.',
              '50% Savings, 30% Taxes, 20% Fun purchases.'
            ],
            answer: 1,
            hint: 'The largest category goes to essential needs, followed by lifestyle choices, then saving.',
            explanation: 'The 50/30/20 rule splits income: 50% on essential Needs, 30% on lifestyle Wants, and 20% on future Savings/Investments.'
          },
          {
            type: 'fill-blank',
            question: 'Complete the sentence explaining emergency funds:',
            sentence: 'Experts recommend setting aside _ to _ months of basic living expenses in an emergency fund.',
            blanks: ['3', '6'],
            options: ['3', '6', '12', '1', '24'],
            hint: 'It should cover a quarter to a half of a year.'
          },
          {
            type: 'match-pairs',
            question: 'Match the budgeting terms:',
            pairs: [
              { term: 'Fixed Expense', match: 'Rent or mortgage payments' },
              { term: 'Variable Expense', match: 'Dining out or shopping bills' },
              { term: 'Passive Income', match: 'Dividends or rental earnings' }
            ],
            hint: 'Fixed stays constant, Variable fluctuates, Passive is earned without active work.'
          }
        ]
      },
      {
        id: 'fin_2',
        title: 'The Magic of Compound Interest',
        tip: 'Albert Einstein called compound interest the eighth wonder of the world!',
        icon: 'fa-chart-line',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What does "Compound Interest" mean?',
            options: [
              'Interest calculated solely on your principal investment.',
              'Interest earned on your initial principal AND on accumulated interest.',
              'Fees charged by brokers for compounding assets.',
              'Tax interest deducted at the end of each fiscal year.'
            ],
            answer: 1,
            hint: 'It is interest earning more interest, snowballing your savings.',
            explanation: 'Compound interest generates interest on previous interest payments, accelerating growth exponentially over time.'
          },
          {
            type: 'fill-blank',
            question: 'Complete the Rule of 72 formula:',
            sentence: 'The Rule of 72 estimates how fast money doubles. Divide 72 by your _ to get the approximate number of _.',
            blanks: ['interest rate', 'years'],
            options: ['interest rate', 'years', 'savings rate', 'months', 'inflation'],
            hint: 'You divide 72 by the rate to find the time duration in years.'
          }
        ]
      },
      {
        id: 'fin_3',
        title: 'Introduction to Investing',
        tip: 'Diversifying across index funds helps shield your money from single-company crashes!',
        icon: 'fa-briefcase',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is an Index Fund?',
            options: [
              'A portfolio that tracks a segment of the financial market, like the S&P 500.',
              'A safe vault run by the federal reserve.',
              'A high-risk stock that trades in commodities.',
              'A directory of stock tickers listed on the exchange.'
            ],
            answer: 0,
            hint: 'It bundles many companies together to mirror a slice of the overall market.',
            explanation: 'An index fund automatically tracks a market index, providing broad diversification across many companies with low costs.'
          },
          {
            type: 'match-pairs',
            question: 'Match the asset classes with risk levels:',
            pairs: [
              { term: 'Government Bonds', match: 'Low Risk / Steady Returns' },
              { term: 'Individual Stocks', match: 'High Risk / Potential high return' },
              { term: 'Cryptocurrency', match: 'Extreme Volatility / Unregulated' }
            ],
            hint: 'Bonds are backed by governments (stable); crypto is highly unregulated and speculative.'
          }
        ]
      }
    ]
  },
  
  cooking: {
    id: 'cooking',
    title: 'Mastery in Cooking',
    description: 'Learn knife skills, pan controls, and balance salt, acid, fat, and heat.',
    icon: 'fa-utensils',
    lessons: [
      {
        id: 'cook_1',
        title: 'Knife Safety & Techniques',
        tip: 'Hold the ingredient with the claw grip to keep your fingertips safely tucked away!',
        icon: 'fa-shield-halved',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is the safest way to hold ingredients with your non-cutting hand?',
            options: [
              'Splayed flat across the cutting surface.',
              'The Claw Grip (curling fingertips inwards, guiding the blade with knuckles).',
              'Holding foods firmly at the ends with thumb and index fingers.',
              'Pinching food at the very tip to maximize surface visibility.'
            ],
            answer: 1,
            hint: 'Curve your fingers under like an animal paw so the knife slides along knuckles, not fingertips.',
            explanation: 'The Claw grip protects your fingers by curling them under, ensuring the side of the knife blade rests safely against your knuckles.'
          },
          {
            type: 'match-pairs',
            question: 'Match the classic culinary knife cuts:',
            pairs: [
              { term: 'Julienne', match: 'Thin matchstick strips' },
              { term: 'Dice', match: 'Square cube pieces' },
              { term: 'Chiffonade', match: 'Thin ribbons of leafy herbs' }
            ],
            hint: 'Julienne is matches, Chiffonade is for herbs, Dice is cubes.'
          },
          {
            type: 'fill-blank',
            question: 'Complete the rule on knife sharpness:',
            sentence: 'A _ knife is actually far more dangerous than a _ knife because it is prone to slipping off the food.',
            blanks: ['dull', 'sharp'],
            options: ['dull', 'sharp', 'heavy', 'serrated', 'honed'],
            hint: 'A blade with no edge slips off tomato skins and cuts fingers.'
          }
        ]
      },
      {
        id: 'cook_2',
        title: 'Heat Control & Sautéing',
        tip: 'Sauté translates to "jump" in French. Keep ingredients moving in hot oil!',
        icon: 'fa-fire',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is the "Maillard Reaction"?',
            options: [
              'The boiling point of water in high altitude zones.',
              'A chemical reaction between amino acids and reducing sugars that browns food and creates flavor.',
              'The rate at which vegetable cells break down under steam.',
              'The process of cooling hot soup using ice baths.'
            ],
            answer: 1,
            hint: 'It is what causes steaks to brown, toast to crisp, and onions to caramelize.',
            explanation: 'The Maillard reaction is responsible for the deep, complex flavors and brown crust on seared steaks, toasted bread, and roasted veggies.'
          },
          {
            type: 'fill-blank',
            question: 'Complete this rule on cooking fats:',
            sentence: 'Do not sear steaks in extra virgin olive oil because it has a low _ point and will burn, causing _ tastes.',
            blanks: ['smoke', 'bitter'],
            options: ['smoke', 'bitter', 'boiling', 'acidity', 'sweet'],
            hint: 'When oil burns, it releases smoke and creates acrid, burnt tastes.'
          }
        ]
      },
      {
        id: 'cook_3',
        title: 'The Art of Seasoning',
        tip: 'Umami translates to "savory deliciousness". Think soy sauce, mushrooms, or parmesan cheese!',
        icon: 'fa-pepper-hot',
        questions: [
          {
            type: 'multiple-choice',
            question: 'If a soup tastes flat but is already salty enough, what ingredient should you add first?',
            options: [
              'More table salt.',
              'An acid (like a squeeze of lemon juice or splash of vinegar).',
              'Granulated white sugar.',
              'Cold butter or cream.'
            ],
            answer: 1,
            hint: 'Adding brightness to a flat dish is best done using sour elements.',
            explanation: 'Acid brightens flat dishes, drawing out other flavors without adding saltiness.'
          },
          {
            type: 'match-pairs',
            question: 'Match the core flavors with ingredients:',
            pairs: [
              { term: 'Umami', match: 'Parmesan cheese / Soy sauce' },
              { term: 'Acid', match: 'Lime juice / Balsamic vinegar' },
              { term: 'Fat', match: 'Butter / Canola oil' }
            ],
            hint: 'Cheese/Soy provides savory umami; citrus/vinegar provides sour acid.'
          }
        ]
      }
    ]
  },
  
  french: {
    id: 'french',
    title: 'French for Beginners',
    description: 'Learn basic expressions, food terms, and simple daily conversation.',
    icon: 'fa-language',
    lessons: [
      {
        id: 'fr_1',
        title: 'Greetings & Basics',
        tip: 'Bonjour is suitable all day! Use Salut with close friends for a casual "Hi!"',
        icon: 'fa-handshake',
        questions: [
          {
            type: 'multiple-choice',
            question: 'How do you say "Good morning" or "Hello" formally in French?',
            options: [
              'Au revoir',
              'Bonjour',
              'Salut',
              'Merci'
            ],
            answer: 1,
            hint: 'Literally translates to "Good day". Used everywhere.',
            explanation: 'Bonjour is the standard, polite way to say Hello or Good morning.'
          },
          {
            type: 'fill-blank',
            question: 'Complete the simple greeting exchange:',
            sentence: '— Comment ça va?  — Ça va _, merci !',
            blanks: ['bien'],
            options: ['bien', 'mal', 'bonjour', 'eau', 'salle'],
            hint: 'To answer that you are doing good, say "bien".'
          },
          {
            type: 'match-pairs',
            question: 'Match the French expressions with their English meanings:',
            pairs: [
              { term: 'Merci beaucoup', match: 'Thank you very much' },
              { term: 'S’il vous plaît', match: 'Please (formal)' },
              { term: 'Au revoir', match: 'Goodbye' }
            ],
            hint: 'Merci means thank you, Au revoir means goodbye.'
          }
        ]
      },
      {
        id: 'fr_2',
        title: 'At the French Café',
        tip: 'Always say "S’il vous plaît" when ordering. It goes a long way in France!',
        icon: 'fa-mug-hot',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What does "du pain et du fromage" mean?',
            options: [
              'Some bread and some cheese.',
              'A coffee with milk.',
              'An apple and an orange.',
              'A chocolate croissant.'
            ],
            answer: 0,
            hint: 'Pain is the long loaf bread; fromage is what you put on it (cheese).',
            explanation: '"Pain" is bread and "fromage" is cheese.'
          },
          {
            type: 'fill-blank',
            question: 'Complete the coffee order:',
            sentence: 'Un _, s’il vous plaît.',
            blanks: ['café'],
            options: ['café', 'pain', 'fromage', 'salut', 'chapeau'],
            hint: 'Coffee in French is written similarly, with an accent at the end.'
          },
          {
            type: 'match-pairs',
            question: 'Match the food vocabularies:',
            pairs: [
              { term: 'L’eau', match: 'Water' },
              { term: 'Le vin', match: 'Wine' },
              { term: 'Le croissant', match: 'Flaky pastry' }
            ],
            hint: 'Eau is liquid hydration; vin is fermented grapes.'
          }
        ]
      },
      {
        id: 'fr_3',
        title: 'Making Friends',
        tip: 'In France, people kiss on both cheeks (la bise) to say hello in informal settings!',
        icon: 'fa-users',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is the correct response to "Enchanté(e)" (Nice to meet you)?',
            options: [
              'De même (Likewise)',
              'S’il vous plaît',
              'Non, merci',
              'Bonjour'
            ],
            answer: 0,
            hint: 'It means "The same" or "Likewise".',
            explanation: '"De même" translates to "Likewise" or "Same here" in response to nice to meet you.'
          }
        ]
      }
    ]
  },

  leadership: {
    id: 'leadership',
    title: 'Leadership & EQ',
    description: 'Learn active listening, constructive empathy, and situational management.',
    icon: 'fa-people-group',
    lessons: [
      {
        id: 'lead_1',
        title: 'Active Listening & Empathy',
        tip: 'Active listening is hearing what is NOT said as much as what is said!',
        icon: 'fa-ear-listen',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is a core action of Active Listening?',
            options: [
              'Reflecting back and paraphrasing what you heard to verify understanding.',
              'Mentally preparing your counter-argument while the other person speaks.',
              'Nodding repeatedly while checking notifications on your device.',
              'Interruping immediately when a speaker makes a factual error.'
            ],
            answer: 0,
            hint: 'Active listening involves confirming comprehension and validating the speaker.',
            explanation: 'Active listening is not passive hearing. It involves summarizing and reflecting key points back to show alignment.'
          },
          {
            type: 'match-pairs',
            question: 'Match these empathy types with their descriptions:',
            pairs: [
              { term: 'Cognitive Empathy', match: 'Intellectually taking another person\'s perspective' },
              { term: 'Emotional Empathy', match: 'Physically sharing the feeling of another\'s pain' },
              { term: 'Compassionate Empathy', match: 'Understanding pain and taking action to help' }
            ],
            hint: 'Cognitive is thought-based, Emotional is feeling-based, Compassionate is action-based.'
          },
          {
            type: 'fill-blank',
            question: 'Complete the sentence explaining social connections:',
            sentence: 'Empathy involves feeling _ someone, while sympathy involves feeling _ someone.',
            blanks: ['with', 'for'],
            options: ['with', 'for', 'against', 'above', 'beside'],
            hint: 'Empathy matches feelings (sharing with), sympathy feels from a distance (feeling for).'
          }
        ]
      },
      {
        id: 'lead_2',
        title: 'Conflict Resolution',
        tip: 'Address conflicts by focusing on core interests, not rigid positions!',
        icon: 'fa-comments',
        questions: [
          {
            type: 'multiple-choice',
            question: 'Under the Thomas-Kilmann model, what does a "Collaborating" style attempt to achieve?',
            options: [
              'An outcome where both sides compromise slightly and split differences.',
              'A win-win solution that fully satisfies the concerns of both parties.',
              'A swift decision where one authority enforces their will.',
              'Avoiding the issue entirely until tensions cool down.'
            ],
            answer: 1,
            hint: 'Collaborating searches for a creative expansion that satisfies everyone completely, rather than just splitting differences (which is compromising).',
            explanation: 'Collaborating works to find an integration where both parties reach 100% satisfaction (win-win).'
          }
        ]
      },
      {
        id: 'lead_3',
        title: 'Situational Leadership',
        tip: 'Adapt your leadership style to the competence and commitment of your team!',
        icon: 'fa-users-gear',
        questions: [
          {
            type: 'multiple-choice',
            question: 'If a team member is highly enthusiastic but has zero experience in a task, what style should you use?',
            options: [
              'Delegating (giving full autonomy).',
              'Directing / Telling (providing clear, step-by-step instructions).',
              'Supporting (leaving details to them, focusing on encouragement).',
              'Coaching (discussing ideas back and forth in equal balance).'
            ],
            answer: 1,
            hint: 'A beginner needs guidance and rules first to perform the task safely.',
            explanation: 'Enthusiastic beginners (D1 development level) require a Directing (S1) leadership style—highly directive but low supportive behavior—to build competence.'
          }
        ]
      }
    ]
  },

  data_science: {
    id: 'data_science',
    title: 'Data Science & SQL',
    description: 'Master SQL databases, Python data structures, and data auditing.',
    icon: 'fa-chart-pie',
    lessons: [
      {
        id: 'ds_1',
        title: 'Introduction to SQL',
        tip: 'SQL queries tables. Think of databases as collections of smart spreadsheets!',
        icon: 'fa-database',
        questions: [
          {
            type: 'multiple-choice',
            question: 'Which SQL keyword is used to filter query results based on conditions?',
            options: [
              'SELECT',
              'WHERE',
              'GROUP BY',
              'ORDER BY'
            ],
            answer: 1,
            hint: 'Think: "Select columns FROM table WHERE condition holds true".',
            explanation: 'The WHERE clause restricts rows returned, matching only those that satisfy specified filters.'
          },
          {
            type: 'fill-blank',
            question: 'Complete this SQL query structure:',
            sentence: 'To fetch only distinct cities, write: SELECT _ _ FROM users;',
            blanks: ['DISTINCT', 'city'],
            options: ['DISTINCT', 'city', 'WHERE', 'ALL', 'SELECT'],
            hint: 'The unique keyword comes first, followed by the column identifier.'
          },
          {
            type: 'match-pairs',
            question: 'Match the SQL clauses with their purposes:',
            pairs: [
              { term: 'SELECT', match: 'Specifies columns to display' },
              { term: 'FROM', match: 'Specifies source database tables' },
              { term: 'ORDER BY', match: 'Sorts output records chronologically' }
            ],
            hint: 'FROM sets source, SELECT sets columns, ORDER BY handles sorting.'
          }
        ]
      },
      {
        id: 'ds_2',
        title: 'Python & Pandas Analysis',
        tip: 'Pandas manages tabular data frames in Python. Import it as "pd"!',
        icon: 'fa-code',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is a "DataFrame" in Python\'s Pandas library?',
            options: [
              'A single list of numerical values.',
              'A two-dimensional, size-mutable, tabular data structure with labeled axes.',
              'A graphic chart window generated by Matplotlib.',
              'A background database container running in SQL.'
            ],
            answer: 1,
            hint: 'It resembles a spreadsheet or a SQL table within Python.',
            explanation: 'DataFrames are the primary Pandas structure, containing rows, columns, and indexes for structured analytical operations.'
          }
        ]
      },
      {
        id: 'ds_3',
        title: 'Data Quality & Auditing',
        tip: 'Data cleansing is the foundation of machine learning: garbage in, garbage out!',
        icon: 'fa-circle-check',
        questions: [
          {
            type: 'multiple-choice',
            question: 'What is the purpose of checking for "Null values" during data auditing?',
            options: [
              'To find missing or incomplete data entries that could skew statistical calculations.',
              'To identify values that are exactly equal to zero.',
              'To increase the processing speed of neural nets.',
              'To encrypt column data for storage.'
            ],
            answer: 0,
            hint: 'Nulls represent missing records, not numerical zeros.',
            explanation: 'Missing values (Nulls/NaNs) must be filled or dropped, otherwise they break calculations and training runs.'
          }
        ]
      }
    ]
  }
};
