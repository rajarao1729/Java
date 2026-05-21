import { Pillar, DaySchedule } from './types';

export const PILLARS: Pillar[] = [
  {
    id: 'java-basics',
    num: 1,
    name: 'Java Fundamentals',
    daysRange: 'Days 1-15',
    description: 'System setup, JDK/IDE, CLI basics, control structures, looping, validation-first modular coding, and dry-run execution flow tracing.',
    bgColor: 'bg-[#00FF94]/10',
    textColor: 'text-[#00FF94]'
  },
  {
    id: 'dsa',
    num: 2,
    name: 'Data Structures & Algorithms',
    daysRange: 'Days 16-40',
    description: 'Big-O notation, arrays & strings, two pointers, sliding window, binary search, recursion, stack, queue, hashing, custom comparators, and timers.',
    bgColor: 'bg-indigo-500/10',
    textColor: 'text-indigo-400'
  },
  {
    id: 'oop',
    num: 3,
    name: 'Object Oriented Programming',
    daysRange: 'Days 41-55',
    description: 'Encapsulation, inheritance, polymorphism, abstract classes & interfaces. Core projects: Banking Simulator v4.0 and advanced eligibility validators.',
    bgColor: 'bg-pink-500/10',
    textColor: 'text-pink-400'
  },
  {
    id: 'collections-files',
    num: 4,
    name: 'Collections & File I/O',
    daysRange: 'Days 56-65',
    description: 'ArrayList & HashMap CRUD operations, advanced string manipulation (anagram/palindrome), file IO persistent systems, and error handling.',
    bgColor: 'bg-cyan-500/10',
    textColor: 'text-cyan-400'
  },
  {
    id: 'databases-sql',
    num: 5,
    name: 'Databases & SQL Mastery',
    daysRange: 'Days 66-73',
    description: 'ER designs, normalizations, table schemas, JOINS, GROUP BY, aggregations, reporting, indexing performance, and query execution plans.',
    bgColor: 'bg-[#00FF94]/10',
    textColor: 'text-[#00FF94]'
  },
  {
    id: 'jdbc-backend',
    num: 6,
    name: 'JDBC & Data Access Layer',
    daysRange: 'Days 74-80',
    description: 'DAO and Service layer architectures, PreparedStatement security, SQL injection prevention, transaction commits/rollbacks, and performance tuning.',
    bgColor: 'bg-amber-500/10',
    textColor: 'text-amber-400'
  },
  {
    id: 'servlets-jsp',
    num: 7,
    name: 'Web Dev with Servlets & JSP',
    daysRange: 'Days 81-85',
    description: 'HTTP request-response context, Servlet life-cycle, MVC patterns, JSP & JSTL, state manipulation via sessions/cookies, and basic authentication.',
    bgColor: 'bg-purple-500/10',
    textColor: 'text-purple-400'
  },
  {
    id: 'spring-boot',
    num: 8,
    name: 'Spring Boot REST APIs',
    daysRange: 'Days 86-93',
    description: 'Inversion of Control (IoC), Dependency Injection, Spring Boot endpoints, DTOs, JPA Entities and Repositories, pagination, and global validations.',
    bgColor: 'bg-[#00FF94]/10',
    textColor: 'text-[#00FF94]'
  },
  {
    id: 'security-testing',
    num: 9,
    name: 'Spring Security & Unit Tests',
    daysRange: 'Days 94-96',
    description: 'Spring Security fundamentals, JWT payload tokens, route guards, API test suites with JUnit, and mock component validations utilizing MockMvc.',
    bgColor: 'bg-red-500/10',
    textColor: 'text-red-400'
  },
  {
    id: 'react-ai',
    num: 10,
    name: 'React UI & AI Development',
    daysRange: 'Days 97-100',
    description: 'Modern Tailwind client interfaces, React hooks, JWT auth storage, API fetching, AI-assisted test generation, resume optimizations, and employability drills.',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-400'
  }
];

// Reusable detailed day-by-day generators that build 100 realistic, curriculum-aligned items
export function generate100Days(): DaySchedule[] {
  const schedules: DaySchedule[] = [];

  for (let d = 1; d <= 100; d++) {
    let pillarId = 'java-basics';
    let technicalTopic = '';
    let technicalDetails: string[] = [];
    let timedQuestionTitle = '';
    let timedQuestionDifficulty: 'Easy' | 'Medium' | 'Hard' = 'Easy';
    let timedQuestionDesc = '';
    let timedQuestionCase = '';
    let aptitudeTopic = '';
    let aptitudeChallenge = '';
    let softSkillTopic = '';
    let softSkillTask = '';
    let estimatedHours = 6;

    if (d <= 15) {
      pillarId = 'java-basics';
      aptitudeTopic = d <= 8 ? 'Quantitative Aptitude: Number System' : 'Quantitative Aptitude: Ratio & Proportion';
      softSkillTopic = d <= 8 ? 'Spoken English & Fluency' : 'Pronunciation & Vocabulary';

      if (d === 1) {
        technicalTopic = 'JDK, IDE, & CLI Developer Setup';
        technicalDetails = [
          'Install OpenJDK 21 LTS and configure JAVA_HOME environment path variables.',
          'Install IntelliJ IDEA Community Edition and configure default JDK rules.',
          'Execute first Java program compile & run using standard command-line tools (javac and java).'
        ];
        timedQuestionTitle = 'Classic Hello World Entry';
        timedQuestionDifficulty = 'Easy';
        timedQuestionDesc = 'Create a Java program that outputs exactly "Hello, World!" to the system. Create rigorous entry point rules.';
        timedQuestionCase = 'Input: empty -> Output: "Hello, World!"';
        aptitudeChallenge = 'What is the sum of the first 25 odd natural numbers?';
        softSkillTask = 'Perform a 2-minute raw baseline introduction speech in front of a mirror or record yourself with a voice recorder.';
      } else if (d === 2) {
        technicalTopic = 'Git & GitHub Version Control Fundamentals';
        technicalDetails = [
          'Initialize local git workspace using git init, configure user.name and user.email keys.',
          'Understand staged vs unstaged files, commit rules, and standard commit message formats.',
          'Create a remote repository on GitHub and link local workspace using upstream main branches.'
        ];
        timedQuestionTitle = 'Repository Initial State';
        timedQuestionDifficulty = 'Easy';
        timedQuestionDesc = 'Write custom terminal statements to stage, commit with dynamic tag "[FEAT]", and push contents safely.';
        timedQuestionCase = 'Input: git status -> Output: Modified list tracking ready';
        aptitudeChallenge = 'Find the greatest five-digit number which is exactly divisible by 15, 25, and 30.';
        softSkillTask = 'Draft your formal developer profile header and write a clear public README layout for your portfolio repositories.';
      } else if (d === 3) {
        technicalTopic = 'Java Program Structure & Basic I/O Management';
        technicalDetails = [
          'Deconstruct "public static void main(String[] args)" structural modifiers and compilation units.',
          'Handle interactive user scanner inputs using standard java.util.Scanner.',
          'Differentiate System.out.print, println, and high precision System.out.printf specifiers.'
        ];
        timedQuestionTitle = 'Dynamic User Welcome Input';
        timedQuestionDifficulty = 'Easy';
        timedQuestionDesc = 'Read a user\'s name, age, and preferred salary scale, then output a formatted high-intensity onboarding notification.';
        timedQuestionCase = 'Input: "Rex" 23 120000 -> Output: "Developer Rex (23) registered with Target Scale: $120,000."';
        aptitudeChallenge = 'Reduce the fraction 513/783 to its lowest terms using the Highest Common Factor (HCF).';
        softSkillTask = 'Practice pronunciation of soft consonants and dental plosives frequently encountered in behavioral panels.';
      } else if (d <= 7) {
        technicalTopic = `Java Control Flow, Operators & Expressions (Day ${d})`;
        technicalDetails = [
          'Master bitwise, arithmetic, relational, and high-efficiency ternary operators.',
          'Solve complex evaluation hierarchies and operator precedence models.',
          'Implement conditional branches (nested if-else structure, switch statements with modern yield features).'
        ];
        timedQuestionTitle = `Control Flow Validation - Step ${d}`;
        timedQuestionDifficulty = 'Easy';
        timedQuestionDesc = 'Write an optimized tax calculation system that uses conditional brackets to process complex corporate salaries.';
        timedQuestionCase = 'Input: 85000 -> Output: Tax Deduction calculation based on 22% rate.';
        aptitudeChallenge = 'Three numbers are in the ratio 3:4:5 and its Least Common Multiple (LCM) is 2400. Find their HCF.';
        softSkillTask = 'Review and eliminate placeholder words ("like", "ah", "um") from speech patterns while explaining logic.';
      } else if (d <= 11) {
        technicalTopic = `Looping Constructs & Logic Tracing (Day ${d})`;
        technicalDetails = [
          'Construct optimized for, while, and do-while loops with correct boundaries to prevent memory overflows.',
          'Practice nested loop loops to output complex display matrices and geometric graphs.',
          'Apply the "Dry-Run" methodology: execute code line-by-line using structured tables tracking variables.'
        ];
        timedQuestionTitle = `Optimal Loop Explorer: Part ${d - 7}`;
        timedQuestionDifficulty = d % 2 === 0 ? 'Easy' : 'Medium';
        timedQuestionDesc = 'Generate the prime factorization of any positive integer above 1000 in dynamic descending sequence.';
        timedQuestionCase = 'Input: 1024 -> Output: "2^10" or "2 2 2 2 2 2 2 2 2 2"';
        aptitudeChallenge = 'Find the total number of positive integers between 100 and 400 that are divisible by both 4 and 6.';
        softSkillTask = 'Record a video of yourself explaining the dry-run execution trace of a nested loop, focusing on steady posture.';
      } else {
        technicalTopic = `Modular Programming & Reusable Methods (Day ${d})`;
        technicalDetails = [
          'Inculcate the single-responsibility principle: writing static and member methods targeting atomic actions.',
          'Understand parameter pass-by-value architectures and stack frames.',
          'Adopt validation-first practices: validate inputs at start of functions, throwing clean assertions.'
        ];
        timedQuestionTitle = `Validation-Armed Calculator: Module ${d - 11}`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Create a secure math division library checks division-by-zero, overflows, and prints results in exact 4-decimal layouts.';
        timedQuestionCase = 'Input: 17 3 -> Output: "5.6667"';
        aptitudeChallenge = 'If 2A = 3B = 4C, find the ratio expression A:B:C.';
        softSkillTask = 'Prepare a 3-minute presentation focusing on standard code modularity and present it mock-style.';
      }

    } else if (d <= 40) {
      pillarId = 'dsa';
      aptitudeTopic = d <= 28 ? 'Quantitative Aptitude: Percentages' : 'Quantitative Aptitude: Profit & Loss';
      softSkillTopic = d <= 28 ? 'Public Speaking & Presentation Skills' : 'Group Discussion Masterclass';

      if (d === 16) {
        technicalTopic = 'Time & Space Complexity (Big-O notation)';
        technicalDetails = [
          'Formulate mathematical representations of algorithms of logarithmic, linear, quasi-linear, quadratic spaces.',
          'Identify bottleneck operations, count loops, and calculate memory offsets at runtime.',
          'Analyze worst-case, average-case, and best-case performance vectors.'
        ];
        timedQuestionTitle = 'Bottleneck Explorer';
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Given three nested arrays, find the unique overlapping triples. Optimize your solution to avoid cubic O(N^3) time.';
        timedQuestionCase = 'Input: Triple arrays -> Output: Unique intersects in O(N log N) or better.';
        aptitudeChallenge = 'A positive integer is increased by 20% and then decreased by 20%. Express the net change as a percentage.';
        softSkillTask = 'Construct a 5-minute technical pitch slide deck explaining how choosing an O(N) over O(N^2) scales cloud computing invoices.';
      } else if (d <= 21) {
        technicalTopic = `Array & String Processing: Day ${d - 16}`;
        technicalDetails = [
          'Manipulate contiguous memory sequences and perform standard linear subsegment checks.',
          'Solve search transformations: reverse elements, rotate arrays in-place with O(1) auxiliary bounds.',
          'Process strings as char arrays avoiding expensive immutable reallocations and garbage collection cycles.'
        ];
        timedQuestionTitle = `Optimal Subsequence Trace ${d - 15}`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Find the maximum contiguous subarray product of a given floats array. Be mindful of double negative sign indicators.';
        timedQuestionCase = 'Input: [2, 3, -2, 4] -> Output: 6';
        aptitudeChallenge = 'If A\'s income is 25% more than B\'s income, by what percentage is B\'s income less than A\'s?';
        softSkillTask = 'Practice speaking under compression: articulate the logic of the subarray product in exactly 60 seconds.';
      } else if (d <= 25) {
        technicalTopic = `Two Pointers & Sliding Window techniques (Day ${d - 21})`;
        technicalDetails = [
          'Optimize linear arrays by utilizing left-right converging pointers to process comparisons in linear O(N).',
          'Deploy sliding dynamic window boundaries to calculate cumulative factors of continuous slices.',
          'Solve typical interview arrays tasks matching distinct sum aggregates.'
        ];
        timedQuestionTitle = `Dynamic Sum Converge: Index ${d - 21}`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Given a sorted array of ints, find all unique triplets that sum up to exactly zero. Ensure O(N^2) time.';
        timedQuestionCase = 'Input: [-1, 0, 1, 2, -1, -4] -> Output: [[-1, -1, 2], [-1, 0, 1]]';
        aptitudeChallenge = 'The population of a town increases by 10% annually. If current strength is 121000, calculate its state 2 years ago.';
        softSkillTask = 'Participate in a online/offline Group Discussion mock, and focus specifically on entering arguments after brief pauses.';
      } else if (d <= 30) {
        technicalTopic = `Binary Search & Recursion Fundamentals (Day ${d - 25})`;
        technicalDetails = [
          'Apply divide-and-conquer divisions to sorted arrays to lower search domains to O(log N).',
          'Avoid integer overflows when computing middle indices: use "low + (high - low) / 2".',
          'Understand recursion call stack parameters, base termination checks, and stack frames.'
        ];
        timedQuestionTitle = `Fallen Peak Element Finder: Index ${d - 25}`;
        timedQuestionDifficulty = 'Hard';
        timedQuestionDesc = 'Find an element in a rotated sorted array. Support duplicates safely in O(log N) operations.';
        timedQuestionCase = 'Input: [2,5,6,0,0,1,2] target = 0 -> Output: true';
        aptitudeChallenge = 'A sells an article to B at a profit of 15%. B sells it to C at a loss of 10%. If C pays $1035, find standard initial cost of A.';
        softSkillTask = 'Articulate technical concepts simply: explain the binary search algorithm to a non-technical family member.';
      } else {
        technicalTopic = `Advanced Data Structures: Stack, Queue, HashMaps (Day ${d - 30})`;
        technicalDetails = [
          'Implement queues, stack utilities using array lists and linked nodes structures.',
          'Understand hashing collision handling mechanisms: open addressing, chaining, load factor rules.',
          'Master custom comparators to perform intricate, multi-level object sorting workflows.'
        ];
        timedQuestionTitle = `Valid Bracket String Optimizer: Ver ${d - 30}`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Check structure string balances having brackets \'\', \'{}\', \'[]\'. Solve neatly using LIFO linear checks.';
        timedQuestionCase = 'Input: "([{}])" -> Output: true';
        aptitudeChallenge = 'A merchant sells rice at 10% profit but uses a weight scale listing 20% less than actual. Find total profit percent.';
        softSkillTask = 'Learn back-and-forth negotiation rules. Handle tough interruptions gracefully during technical group sessions.';
      }

    } else if (d <= 55) {
      pillarId = 'oop';
      aptitudeTopic = d <= 48 ? 'Quantitative Aptitude: Time & Work' : 'Quantitative Aptitude: Time, Speed & Distance';
      softSkillTopic = d <= 48 ? 'HR & Behavioral Interview Prep' : 'Resume Building & Crafting Guidelines';

      if (d === 41) {
        technicalTopic = 'Core OOP Fundamentals: Classes, Objects, Lifecycle';
        technicalDetails = [
          'Create blueprints (classes) and explore memory allocation mechanics on JVM stack vs heap.',
          'Inculcate constructors chainings (default, parameterized, copy mechanisms).',
          'Analyze garbage collector garbage pickups, finalize directives, and object scope lifetimes.'
        ];
        timedQuestionTitle = 'Blueprint Space Instantiation';
        timedQuestionDifficulty = 'Easy';
        timedQuestionDesc = 'Create a custom JVM Class tracker that outputs instances created, active references, and validates dynamic boundaries.';
        timedQuestionCase = 'Input: 5 objects created -> Output: Static counter matches 5.';
        aptitudeChallenge = 'A can complete a piece of work in 12 days. B is 60% more efficient than A. How many days will B take alone?';
        softSkillTask = 'Review standard resume templates. Choose a high-contrast mono layout that places impact metrics first.';
      } else if (d <= 45) {
        technicalTopic = `Encapsulation & Validation Logic (Day ${d - 41})`;
        technicalDetails = [
          'Protect internal class fields utilizing private scope modifiers and custom safe getters/setters.',
          'Incorporate boundary validations inside setter logic to keep object state valid.',
          'Understand the critical concept of immutability and create safe immutable Java classes.'
        ];
        timedQuestionTitle = `Secure Bank Account Entity v1`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Create an immutable AccountHolder entity equipped with strict deep validations checking overdraft bounds.';
        timedQuestionCase = 'Input: Withdraw $500 on $100 balance -> Output: Error thrown.';
        aptitudeChallenge = 'A and B working together can complete a project in 6 days. A alone takes 10 days. How long does B take alone?';
        softSkillTask = 'Prepare your elevator pitch (your background, core focus, and 2028 goals) and practice it to absolute perfection.';
      } else if (d <= 50) {
        technicalTopic = `Inheritance, Polymorphism & Interfaces (Day ${d - 45})`;
        technicalDetails = [
          'Apply single, multilevel, and hierarchical inheritance structures correctly.',
          'Leverage abstract classes to standardise contract behavior for downstream elements.',
          'Build interface contracts to write decoupleable program logic compliant with clean code standards.'
        ];
        timedQuestionTitle = `Enterprise Payment Processing`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Design an interface-driven engine handling CreditCard, PayPal, and Crypto transactions with specific routing overrides.';
        timedQuestionCase = 'Input: Class PayPal validation -> Output: "PayPal interface processed successfully."';
        aptitudeChallenge = 'A car covers a distance of 450 km at a constant speed in 6 hours. Find speed in meters per second.';
        softSkillTask = 'Formulate your answers to standard behavioral questions (like "Tell me about a time you resolved a conflict") using STAR format.';
      } else {
        technicalTopic = `Real-World OOP Project: Banking Simulator (Day ${d - 50})`;
        technicalDetails = [
          'Consolidate all OOP principles (inheritance, interfaces, validations) into a fully functional local simulator.',
          'Incorporate multi-customer accounts tracking, secure routing, and transaction histories.',
          'Refactor messy legacy methods into clear validation-first pathways.'
        ];
        timedQuestionTitle = `Core Banking Thread Safe Ledger`;
        timedQuestionDifficulty = 'Hard';
        timedQuestionDesc = 'Finalize the simulator with support for concurrent deposit queues, checking accounts, and audit log generation hooks.';
        timedQuestionCase = 'Input: Deposit list -> Output: Final total ledger with perfect precision audit logs.';
        aptitudeChallenge = 'A train 150m long passes a pole in 15 seconds. How long will it take to pass a bridge of length 250m?';
        softSkillTask = 'Optimize your LinkedIn profile: write a keyword-rich bio focusing on Java, DSA, Spring, and your 2028 readiness.';
      }

    } else if (d <= 65) {
      pillarId = 'collections-files';
      aptitudeTopic = d <= 60 ? 'Quantitative Aptitude: Permutations & Combinations' : 'Quantitative Aptitude: Probability';
      softSkillTopic = d <= 60 ? 'LinkedIn Presence & Branding' : 'Mock Placement Interviews & Feedback';

      if (d === 56) {
        technicalTopic = 'Java Collections Framework: ArrayList & List Lifecycle';
        technicalDetails = [
          'Examine underlying resizable-array structures, initial capacity constants, and growth factors (1.5x amplification).',
          'Execute list mutations smoothly: custom sorting, search arrays, sub-list slicing.',
          'Optimize iteration loops avoiding ConcurrentModificationExceptions.'
        ];
        timedQuestionTitle = 'Memory Growth Predictor';
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Create a custom index wrapper that measures exact array list capacity growths during high throughput loads.';
        timedQuestionCase = 'Input: 100 insertions -> Output: Trace 10, 15, 22, 33 capacity changes.';
        aptitudeChallenge = 'How many ways can 5 letters be arranged into 5 distinct mail slots?';
        softSkillTask = 'Post a technical summary of your 100-day Java journey on LinkedIn, tagging peers to drive technical community engagement.';
      } else if (d <= 60) {
        technicalTopic = `Map, Set, & ArrayList CRUD Foundations (Day ${d - 56})`;
        technicalDetails = [
          'Understand HashMap structures: tables of buckets, hash functions, and trees amplification for long lists.',
          'Write deduplicated collection elements leveraging HashSet hashcode/equals overlays.',
          'Build optimized workflows to count occurrences, map dependencies in linear O(N) constraints.'
        ];
        timedQuestionTitle = `Frequency Metric Analyzer`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Using standard Map libraries, parse user records to group identical names and calculate descending frequency metrics.';
        timedQuestionCase = 'Input: ["John", "Mary", "John"] -> Output: {"John":2, "Mary":1}';
        aptitudeChallenge = 'In how many ways can a committee of 4 members be selected from a group of 8 candidate engineers?';
        softSkillTask = 'Ask a developer colleague or senior mentor to review your resume and record constructive feedback points.';
      } else {
        technicalTopic = `Java File I/O & Persistent Storage Systems (Day ${d - 60})`;
        technicalDetails = [
          'Master Java input-output streams: java.io and java.nio non-blocking frameworks.',
          'Create persistent storage files on local disk partitions, write structured data bytes.',
          'Build a self-contained local To-Do program featuring state loading/saving mechanisms.'
        ];
        timedQuestionTitle = `Disaster Recovery Logger`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Write an optimized logging registry that stores transaction lines onto local TXT logs and recovers from format crashes.';
        timedQuestionCase = 'Input: Write lines -> Output: Read, verify hashes, and recover correct structured fields.';
        aptitudeChallenge = 'Two dice are rolled concurrently. What is the mathematical probability that the sum of the face values is prime?';
        softSkillTask = 'Conduct a 30-minute mock interview focusing on technical Java Collections framework questions under timed pressure.';
      }

    } else if (d <= 73) {
      pillarId = 'databases-sql';
      aptitudeTopic = 'Logical Reasoning & Data Interpretation';
      softSkillTopic = 'Professional Email & Written Communication';

      if (d === 66) {
        technicalTopic = 'ER Modeling & Relational Schema Design';
        technicalDetails = [
          'Deconstruct business requirements into clear entity-relationship diagrams (ERD).',
          'Formulate mapping standards: primary keys, foreign key constraints, nullable records.',
          'Understand normalization guidelines: 1NF, 2NF, and 3NF to eliminate duplicate data pools.'
        ];
        timedQuestionTitle = 'Database Schema Architect';
        timedQuestionDifficulty = 'Easy';
        timedQuestionDesc = 'Design complete relationship schema rules mapping Customers to Orders having 1-to-Many bounds. Outline integrity constraints.';
        timedQuestionCase = 'Input: ER specifications -> Output: Valid SQL schema script capturing foreign keys.';
        aptitudeChallenge = 'Construct a tabular representation of a company\'s annual billing to track quarterly growth metrics.';
        softSkillTask = 'Draft a formal, high-impact cold outreach message to an Engineering Manager on LinkedIn requesting a short informational chat.';
      } else if (d <= 70) {
        technicalTopic = `SQL Masterclass: Filtering, Aggregations & Joins (Day ${d - 66})`;
        technicalDetails = [
          'Write high accuracy SELECT queries with complex WHERE, ORDER BY, and patterns filters.',
          'Combine records across database spaces utilizing INNER, LEFT, RIGHT, and FULL OUTER joins.',
          'Group records using GROUP BY and apply post-group filtering checks with HAVING constraints.'
        ];
        timedQuestionTitle = `Aggregated Sales Tracker`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Write a SQL query that retrieves monthly order totals, filter countries with totals above $50k, sorted descending.';
        timedQuestionCase = 'Input: Orders schema -> Output: Valid aggregated SELECT queries with HAVING specs.';
        aptitudeChallenge = 'In a bar chart, if category A represents 40% of standard output and holds $80k, find the scale of category B which holds 15%.';
        softSkillTask = 'Practice professional review: draft standard progress reports describing project blockers to senior stakeholders.';
      } else {
        technicalTopic = `Query Performance & Database Indexing (Day ${d - 70})`;
        technicalDetails = [
          'Explain why sequential scans cause overheads in massive tables, formulate indexed searches.',
          'Create high efficiency indexes (B-Tree, Hash, and compound indexes) for heavy columns.',
          'Interpret query execution paths (EXPLAIN logs) to isolate bottlenecks.'
        ];
        timedQuestionTitle = `Query Execution Analyzer`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Write a compound query to optimize nested selections. Compare indexed vs sequential fetch execution timelines.';
        timedQuestionCase = 'Input: Huge join constraints -> Output: EXPLAIN optimized statement outputs.';
        aptitudeChallenge = 'A pie chart divides sales into tech (150 degrees), finance (120 degrees), and retail. Find retail percentage representation.';
        softSkillTask = 'Compose a formal resignation letter draft, focusing on standard professional transition boundaries and etiquette.';
      }

    } else if (d <= 80) {
      pillarId = 'jdbc-backend';
      aptitudeTopic = 'Non-Verbal Reasoning & Logical Associations';
      softSkillTopic = 'Workplace Etiquette & Professional Conduct';

      if (d === 74) {
        technicalTopic = 'JDBC Architecture & Native Database Connectivity';
        technicalDetails = [
          'Learn the fundamental roles of DriverManager, Connection, Statement, and ResultSet classes.',
          'Formulate JDBC driver load workflows and configure secure environment profiles.',
          'Inculcate proper try-with-resources syntax to automatically close connections and prevent pool leaks.'
        ];
        timedQuestionTitle = 'Leaking Connection Auditor';
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Write a diagnostics utility block checking active connection pools and raising flags if resources remain open above 5s.';
        timedQuestionCase = 'Input: 3 connections -> Output: Connection pool integrity validation statements.';
        aptitudeChallenge = 'Complete the sequence pattern: 4, 9, 19, 39, ___, 159.';
        softSkillTask = 'Review critical corporate workplace conduct rules. Practice effective active listening techniques during team calls.';
      } else {
        technicalTopic = `PreparedStatement, Transactions & DAO Patterns (Day ${d - 74})`;
        technicalDetails = [
          'Prevent catastrophic SQL Injections by executing parameterized queries with PreparedStatement.',
          'Implement Data Access Object (DAO) and Service Layer design patterns to isolate SQL scripts.',
          'Manage database transaction bounds manually using commit and rollback methods for multi-step edits.'
        ];
        timedQuestionTitle = `Safe Banking Transfer Transaction`;
        timedQuestionDifficulty = 'Hard';
        timedQuestionDesc = 'Write a robust DAO transaction sequence transferring $1000 from account A to B. Execute rollbacks if B fails mid-way.';
        timedQuestionCase = 'Input: Transfer, fail mid-way -> Output: Ledger safely rolled back to starting balances.';
        aptitudeChallenge = 'Spot the odd visual association element output: circle-in-square, square-in-triangle, line-in-circle.';
        softSkillTask = 'Refine presentation communication. Explain structural code changes during a formal "Standup" mock.';
      }

    } else if (d <= 85) {
      pillarId = 'servlets-jsp';
      aptitudeTopic = 'Logical Deductions & Syllogisms';
      softSkillTopic = 'Confidence Building & Presentation Mastery';

      if (d === 81) {
        technicalTopic = 'HTTP Protocol Basics & Servlet Lifecycle';
        technicalDetails = [
          'Analyze HTTP Request header formats, response payloads, status codes (2xx, 3xx, 4xx, 5xx).',
          'Explore Servlets lifecycle: init(), service(), and destroy() container bindings.',
          'Implement fundamental HttpServlet handlers mapping GET and POST payloads.'
        ];
        timedQuestionTitle = 'HTTP Route Controller';
        timedQuestionDifficulty = 'Easy';
        timedQuestionDesc = 'Build a custom Servlet class mapping endpoints to render structured profile logs from dynamic query strings.';
        timedQuestionCase = 'Input: GET /user?id=101 -> Output: JSON body representation.';
        aptitudeChallenge = 'All coders are builders. Some builders are designers. Deduce: Are some coders designers?';
        softSkillTask = 'Write down ten professional achievements you\'ve made in this blueprint, read them aloud to build authentic confidence.';
      } else {
        technicalTopic = `MVC Architecture, Cookies & Web Sessions (Day ${d - 81})`;
        technicalDetails = [
          'Structure applications using Model-View-Controller design guidelines in web modules.',
          'Manage client-side properties using secure cookies, configure max-age and HTTP-only configurations.',
          'Inject server sessions using HttpSession to maintain shopping carts and login states.'
        ];
        timedQuestionTitle = `Secure Session Authenticator`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Develop a custom filter checking active login sessions. Route non-authenticated visitors to login pages.';
        timedQuestionCase = 'Input: Access /admin without session -> Output: Redirect to /login.';
        aptitudeChallenge = 'Some Java arrays are empty. All empty arrays trigger alerts. Deduce: Do some Java arrays trigger alerts?';
        softSkillTask = 'Practice active, clear public speaking. Pitch your full MVC project architecture details to mock teammates.';
      }

    } else if (d <= 93) {
      pillarId = 'spring-boot';
      aptitudeTopic = 'Company Placement Focus: Coding & Speed Rounds';
      softSkillTopic = 'Technical Interview Masterclasses';

      if (d === 86) {
        technicalTopic = 'Spring Core, Inversion of Control & Dependency Injection';
        technicalDetails = [
          'Deconstruct Spring ApplicationContext context containers, understand what metadata drives beans.',
          'Configure beans using @Component, metadata declarations, and @Autowired constructor injections.',
          'Solve circular dependencies neatly using interfaces and lazy initializations.'
        ];
        timedQuestionTitle = 'BeanFactory Tracker';
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Output Spring bean lifecycles. Trace initialization, constructor calls, and pre-destroy closures programmatically.';
        timedQuestionCase = 'Input: Bean load -> Output: Trace "@PostConstruct" and "@PreDestroy" calls.';
        aptitudeChallenge = 'Solve under 40s: A sum of money triples itself in 10 years under simple interest. Find interest rate.';
        softSkillTask = 'Improve professional storytelling. Describe tough programming blockers using structured templates to impress tech leads.';
      } else {
        technicalTopic = `Spring Boot REST Endpoints, JPA, DTOs & Validations (Day ${d - 86})`;
        technicalDetails = [
          'Build RESTful endpoints using Controller annotations @RestController, @GetMapping, @PostMapping.',
          'Map entity tables using JPA standard mappings (@Entity, @Table, @Id, @OneToMany, @JoinColumn).',
          'Optimize endpoint requests by leveraging DTO projection models matched to validation checks.'
        ];
        timedQuestionTitle = `Valid Student Registration API`;
        timedQuestionDifficulty = 'Hard';
        timedQuestionDesc = 'Create a secure registration POST endpoint. Use @Valid checks to enforce name characters, email structures, and ages.';
        timedQuestionCase = 'Input: POST {"email":"bad"} -> Output: 400 Bad Request with custom validation messages.';
        aptitudeChallenge = 'A boat travel 14 km upstream and 20 km downstream in exactly 5 hours. Find the speed of current stream.';
        softSkillTask = 'Practice writing clean, high-impact responses to behavioral questions: "Why do you want to join our organization?"';
      }

    } else if (d <= 96) {
      pillarId = 'security-testing';
      aptitudeTopic = 'Placement Speed Challenge: Advanced Mock Rounds';
      softSkillTopic = 'Salary Negotiation & Advanced Career Navigation';

      if (d === 94) {
        technicalTopic = 'Spring Security Architecture & Filter Chains';
        technicalDetails = [
          'Deconstruct SecurityFilterChain filter pipelines, custom user authentication providers.',
          'Implement stateless JSON Web Token (JWT) payload structures: creation, parsing of claims.',
          'Protect endpoints based on user roles (e.g., ADMIN, DEVELOPER) using @PreAuthorize directives.'
        ];
        timedQuestionTitle = 'JWT Token Issuer';
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Create a secure token issuer that encodes "subject", "roles", "expiresAt", and validates secret keys.';
        timedQuestionCase = 'Input: Encode payload -> Output: Return valid signed HS256 JWT tokens.';
        aptitudeChallenge = 'In how many ways can 4 boys and 3 girls be seated alternate in a row of 7 seats?';
        softSkillTask = 'Research base salaries for Junior Java Developers in your region, write down appropriate negotiation scripts.';
      } else {
        technicalTopic = `JUnit 5 Testing & MockMvc Controller Validations (Day ${d - 94})`;
        technicalDetails = [
          'Deconstruct Mocking mechanics utilizing Mockito: mock responses, verifying executions.',
          'Build controller slice unit test frameworks utilizing spring-boot-test MockMvc engines.',
          'Incorporate assertions checking response payloads, content formats, status indicators.'
        ];
        timedQuestionTitle = `Mock API Route Testing Suite`;
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Write JUnit assertions verifying student registration controllers. Intercept HTTP responses with MockMvc.';
        timedQuestionCase = 'Input: MockMvc perform POST -> Output: Enforce status.isOk() and JSON path matches.';
        aptitudeChallenge = 'Find probability of picking 2 aces sequentially from standard decks of 52 cards without replacements.';
        softSkillTask = 'Practice roleplaying salary negotiations. Frame counter-proposals professionally using your technical credentials.';
      }

    } else {
      pillarId = 'react-ai';
      aptitudeTopic = d === 97 ? 'Logical Reasoning: Seating Arrangements' : d === 98 ? 'Analytical Puzzles & Charts' : 'Full Syllabus Speed Run';
      softSkillTopic = d === 97 ? 'Speech Clarity & Behavior Mock' : d === 98 ? 'Creative Technical Writing' : 'Direct Outreach Strategy & Etiquette';

      if (d === 97) {
        technicalTopic = 'Frontend Web, ES6 JavaScript & CSS Flexbox Grid';
        technicalDetails = [
          'Build user-responsive grid layouts utilizing modern Tailwind columns and flex alignments.',
          'Solve asynchronous callback loops by using Promises and modern JavaScript async/await keywords.',
          'Practice DOM manipulations, dynamic component loads, and media query breakpoint setups.'
        ];
        timedQuestionTitle = 'Async User Fetcher';
        timedQuestionDifficulty = 'Easy';
        timedQuestionDesc = 'Write an async module retrieving employee card lists from REST links, check HTTP exceptions, and sort alphabetically.';
        timedQuestionCase = 'Input: Trigger fetch -> Output: Clean dynamic layout showing active users.';
        aptitudeChallenge = 'Six friends A, B, C, D, E, F are seated in circle facing center. B is between F and D. Find who sits opposite.';
        softSkillTask = 'Construct clean technical blog posts. Draft a 500-word piece explaining JWT-based authorization mechanisms in React.';
      } else if (d === 98) {
        technicalTopic = 'React Architecture: Elements, Props, Hooks & State';
        technicalDetails = [
          'Organize custom functional components, enforce props schema validation rules.',
          'Track active element views utilizing standard useState, useEffect, and useRef hooks.',
          'Configure client routing paths, protect administrator pages using secure session guards.'
        ];
        timedQuestionTitle = 'Protected Route Interceptor';
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Build react components that evaluate session keys. Redirect guests to signup pages if keys look empty.';
        timedQuestionCase = 'Input: Visit /dashboard without tokens -> Output: Renders error or login state.';
        aptitudeChallenge = 'Solve logic puzzle: Five books are stacked. Math is above History, Science is below English. Find center book.';
        softSkillTask = 'Optimize resume copy. Use AI keyword scanners to double check match factors against target corporate job listings.';
      } else if (d === 99) {
        technicalTopic = 'AI-Assisted Development: testing and Prompt Workflows';
        technicalDetails = [
          'Generate robust JUnit testing structures leveraging modern prompt guidelines.',
          'Refactor inefficient procedural algorithms using conversational AI recommendations.',
          'Implement AI integrations to summarize technical notes, generate resume bullets.'
        ];
        timedQuestionTitle = 'AI Summarizer Test Case Creator';
        timedQuestionDifficulty = 'Medium';
        timedQuestionDesc = 'Create a system prompt that models complex requirements and generates comprehensive unit test blueprints.';
        timedQuestionCase = 'Input: Source files -> Output: Valid ready-to-use testing matrices.';
        aptitudeChallenge = 'Express 12.5% as a fraction and solve: If standard base rate is $80/hr, what is the net payment for 40 hours?';
        softSkillTask = 'Review workplace boundaries: draft standard professional reports to lead engineers summarizing project milestones.';
      } else {
        technicalTopic = 'Full Stack Portfolio Deployment & Ready Review';
        technicalDetails = [
          'Audit system files to ensure all tests execute correctly, fix unresolved console bugs.',
          'Deploy application outputs safely across active server containers.',
          'Finalize standard portfolio presentations, publish active GitHub repositories.'
        ];
        timedQuestionTitle = 'Continuous Blueprint Audit';
        timedQuestionDifficulty = 'Hard';
        timedQuestionDesc = 'Analyze application execution. Optimize code files to limit token footprint and reduce latency.';
        timedQuestionCase = 'Input: Build suite -> Output: Zero errors, pristine logs, full green checks.';
        aptitudeChallenge = 'All mock syllabus review completed. Answer sample placement questions under timed pressure constraints.';
        softSkillTask = 'Submit 3 applications matching your curriculum achievements. Send personalized outreach notes to recruiters.';
      }
    }

    schedules.push({
      day: d,
      title: `Day ${d}: ${technicalTopic}`,
      pillarId,
      technicalTopic,
      technicalDetails,
      timedPracticeQuestion: {
        title: timedQuestionTitle,
        difficulty: timedQuestionDifficulty,
        description: timedQuestionDesc,
        sampleTestCase: timedQuestionCase
      },
      aptitudeTopic,
      aptitudeChallenge,
      softSkillTopic,
      softSkillTask,
      estimatedHours
    });
  }

  return schedules;
}
