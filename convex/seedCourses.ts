import { mutation } from "./_generated/server";
import { validateSuperAdmin, requireSystemLock } from "./securityUtils";

// ============================================
// Seed Sproutly Courses with Python Challenges
// 🛡️ IRON VAULT PROTECTED - Admin only
// ============================================

export const seedCourses = mutation({
  args: {},
  async handler(ctx) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    // Check if already seeded
    const existingCourse = await ctx.db.query("courses").first();
    if (existingCourse) {
      return { message: "Courses already seeded", seeded: false };
    }

    // ============================================
    // JUNIOR TRACK COURSES (Ages 10-13)
    // ============================================

    // Course 1: Python Adventures - Intro
    const juniorCourse1 = await ctx.db.insert("courses", {
      ageTrack: "junior",
      name: {
        en: "Python Adventures: First Steps",
        vi: "Phiêu lưu Python: Bước đầu tiên",
        pl: "Przygody z Pythonem: Pierwsze kroki",
      },
      description: {
        en: "Help Robo the robot navigate through fun mazes! Learn print, variables, and basic commands.",
        vi: "Giúp Robo robot điều hướng qua các mê cung vui nhộn! Học print, biến và các lệnh cơ bản.",
        pl: "Pomóż robotowi Robo nawigować przez zabawne labirynty! Naucz się print, zmiennych i podstawowych poleceń.",
      },
      icon: "🤖",
      color: "emerald",
      order: 1,
      difficulty: "beginner",
      estimatedHours: 3,
      totalLessons: 5,
      concepts: ["print", "variables", "robot commands"],
      prerequisites: [],
      isPublished: true,
    });

    // Course 2: Python Adventures - Loops
    const juniorCourse2 = await ctx.db.insert("courses", {
      ageTrack: "junior",
      name: {
        en: "Python Adventures: Loop the Loop",
        vi: "Phiêu lưu Python: Vòng lặp",
        pl: "Przygody z Pythonem: Pętla za pętlą",
      },
      description: {
        en: "Master the power of loops! Make Robo repeat actions and collect all the stars efficiently.",
        vi: "Nắm vững sức mạnh của vòng lặp! Làm cho Robo lặp lại các hành động và thu thập tất cả các ngôi sao hiệu quả.",
        pl: "Opanuj moc pętli! Spraw, by Robo powtarzał akcje i zbierał wszystkie gwiazdki efektywnie.",
      },
      icon: "🔄",
      color: "blue",
      order: 2,
      difficulty: "beginner",
      estimatedHours: 4,
      totalLessons: 6,
      concepts: ["for loops", "range", "counting"],
      prerequisites: [juniorCourse1],
      isPublished: true,
    });

    // Course 3: Python Adventures - Decisions
    const juniorCourse3 = await ctx.db.insert("courses", {
      ageTrack: "junior",
      name: {
        en: "Python Adventures: Smart Decisions",
        vi: "Phiêu lưu Python: Quyết định thông minh",
        pl: "Przygody z Pythonem: Mądre decyzje",
      },
      description: {
        en: "Teach Robo to make decisions! Learn if/else to avoid obstacles and find the best path.",
        vi: "Dạy Robo đưa ra quyết định! Học if/else để tránh chướng ngại vật và tìm đường đi tốt nhất.",
        pl: "Naucz Robo podejmować decyzje! Poznaj if/else, aby omijać przeszkody i znajdować najlepszą drogę.",
      },
      icon: "🎯",
      color: "purple",
      order: 3,
      difficulty: "intermediate",
      estimatedHours: 4,
      totalLessons: 6,
      concepts: ["if statements", "else", "comparisons"],
      prerequisites: [juniorCourse2],
      isPublished: true,
    });

    // ============================================
    // SENIOR TRACK COURSES (Ages 14-18)
    // ============================================

    // Course 1: Python Foundations
    const seniorCourse1 = await ctx.db.insert("courses", {
      ageTrack: "senior",
      name: {
        en: "Python Foundations: Programming Basics",
        vi: "Nền tảng Python: Cơ bản lập trình",
        pl: "Podstawy Pythona: Podstawy programowania",
      },
      description: {
        en: "Build a solid foundation in Python programming. Learn syntax, data types, and essential operations.",
        vi: "Xây dựng nền tảng vững chắc trong lập trình Python. Học cú pháp, kiểu dữ liệu và các phép toán cơ bản.",
        pl: "Zbuduj solidne podstawy programowania w Pythonie. Naucz się składni, typów danych i podstawowych operacji.",
      },
      icon: "🐍",
      color: "emerald",
      order: 1,
      difficulty: "beginner",
      estimatedHours: 5,
      totalLessons: 8,
      concepts: ["syntax", "data types", "operators", "print", "input"],
      prerequisites: [],
      isPublished: true,
    });

    // Course 2: Control Flow
    const seniorCourse2 = await ctx.db.insert("courses", {
      ageTrack: "senior",
      name: {
        en: "Control Flow: Logic & Loops",
        vi: "Luồng điều khiển: Logic & Vòng lặp",
        pl: "Sterowanie przepływem: Logika i pętle",
      },
      description: {
        en: "Master conditional logic and iteration. Build programs that make decisions and process data efficiently.",
        vi: "Nắm vững logic điều kiện và lặp. Xây dựng các chương trình đưa ra quyết định và xử lý dữ liệu hiệu quả.",
        pl: "Opanuj logikę warunkową i iterację. Twórz programy, które podejmują decyzje i efektywnie przetwarzają dane.",
      },
      icon: "🔀",
      color: "blue",
      order: 2,
      difficulty: "beginner",
      estimatedHours: 6,
      totalLessons: 8,
      concepts: ["if/elif/else", "for loops", "while loops", "boolean logic"],
      prerequisites: [seniorCourse1],
      isPublished: true,
    });

    // Course 3: Functions & Modules
    const seniorCourse3 = await ctx.db.insert("courses", {
      ageTrack: "senior",
      name: {
        en: "Functions & Modules: Clean Code",
        vi: "Hàm & Module: Code sạch",
        pl: "Funkcje i moduły: Czysty kod",
      },
      description: {
        en: "Write reusable, organized code. Learn to create functions, handle parameters, and use modules.",
        vi: "Viết code có thể tái sử dụng, có tổ chức. Học cách tạo hàm, xử lý tham số và sử dụng module.",
        pl: "Pisz wielokrotnie używalny, zorganizowany kod. Naucz się tworzyć funkcje, obsługiwać parametry i używać modułów.",
      },
      icon: "📦",
      color: "purple",
      order: 3,
      difficulty: "intermediate",
      estimatedHours: 6,
      totalLessons: 8,
      concepts: ["functions", "parameters", "return values", "modules", "imports"],
      prerequisites: [seniorCourse2],
      isPublished: true,
    });

    // ============================================
    // JUNIOR COURSE 1 LESSONS
    // ============================================

    // Lesson 1: Meet Robo (Theory)
    await ctx.db.insert("lessons", {
      courseId: juniorCourse1,
      title: {
        en: "Meet Robo the Robot!",
        vi: "Gặp Robo - Robot!",
        pl: "Poznaj Robo - Robota!",
      },
      description: {
        en: "Learn about Robo and the commands you can give",
        vi: "Tìm hiểu về Robo và các lệnh bạn có thể đưa ra",
        pl: "Dowiedz się o Robo i poleceniach, które możesz wydawać",
      },
      type: "theory",
      order: 1,
      estimatedMinutes: 5,
      xpReward: 25,
      content: {
        en: `# Welcome to Python Adventures! 🚀

Meet **Robo** - your friendly robot helper! Robo loves to explore and needs your help to navigate through exciting challenges.

## How Robo Works

Robo understands these commands:
- \`robot.move_forward()\` - Move one step forward
- \`robot.turn_left()\` - Turn 90° to the left
- \`robot.turn_right()\` - Turn 90° to the right
- \`robot.pick_up()\` - Pick up items

## Your First Code

In Python, we write commands one per line. Robo will follow them in order!

\`\`\`python
robot.move_forward()
robot.turn_right()
robot.move_forward()
\`\`\`

Ready to start? Let's help Robo on its first adventure!`,
        vi: `# Chào mừng đến với Phiêu lưu Python! 🚀

Gặp **Robo** - robot trợ thủ thân thiện của bạn! Robo thích khám phá và cần sự giúp đỡ của bạn để điều hướng qua các thử thách thú vị.

## Cách Robo hoạt động

Robo hiểu các lệnh sau:
- \`robot.move_forward()\` - Di chuyển một bước về phía trước
- \`robot.turn_left()\` - Quay 90° sang trái
- \`robot.turn_right()\` - Quay 90° sang phải
- \`robot.pick_up()\` - Nhặt vật phẩm

## Code đầu tiên của bạn

Trong Python, chúng ta viết một lệnh trên mỗi dòng. Robo sẽ thực hiện theo thứ tự!

\`\`\`python
robot.move_forward()
robot.turn_right()
robot.move_forward()
\`\`\`

Sẵn sàng bắt đầu? Hãy giúp Robo trong cuộc phiêu lưu đầu tiên!`,
        pl: `# Witaj w Przygodach z Pythonem! 🚀

Poznaj **Robo** - twojego przyjaznego robota pomocnika! Robo uwielbia eksplorować i potrzebuje twojej pomocy, by nawigować przez ekscytujące wyzwania.

## Jak działa Robo

Robo rozumie te polecenia:
- \`robot.move_forward()\` - Rusz o jeden krok do przodu
- \`robot.turn_left()\` - Obróć się o 90° w lewo
- \`robot.turn_right()\` - Obróć się o 90° w prawo
- \`robot.pick_up()\` - Podnieś przedmioty

## Twój pierwszy kod

W Pythonie piszemy jedno polecenie na linię. Robo wykona je po kolei!

\`\`\`python
robot.move_forward()
robot.turn_right()
robot.move_forward()
\`\`\`

Gotowy do startu? Pomóżmy Robo w jego pierwszej przygodzie!`,
      },
    });

    // Lesson 2: First Challenge (Python Challenge)
    const challenge1 = await ctx.db.insert("pythonChallenges", {
      title: {
        en: "Reach the Star!",
        vi: "Đến ngôi sao!",
        pl: "Dotrzyj do gwiazdki!",
      },
      description: {
        en: "Help Robo reach the star by moving forward",
        vi: "Giúp Robo đến ngôi sao bằng cách di chuyển về phía trước",
        pl: "Pomóż Robo dotrzeć do gwiazdki, ruszając do przodu",
      },
      concepts: ["move_forward"],
      difficulty: "easy",
      grid: {
        width: 5,
        height: 5,
        robotStart: { x: 0, y: 2 },
        robotDirection: "right",
        goals: [{ x: 3, y: 2, type: "star" }],
        obstacles: [],
      },
      steps: [
        {
          order: 1,
          instruction: {
            en: "Write robot.move_forward() to move Robo one step towards the star",
            vi: "Viết robot.move_forward() để di chuyển Robo một bước về phía ngôi sao",
            pl: "Napisz robot.move_forward() aby ruszyć Robo o krok w stronę gwiazdki",
          },
          expectedPattern: "robot\\.move_forward\\(\\)",
          hints: [
            {
              en: "Type exactly: robot.move_forward()",
              vi: "Gõ chính xác: robot.move_forward()",
              pl: "Wpisz dokładnie: robot.move_forward()",
            },
          ],
        },
        {
          order: 2,
          instruction: {
            en: "Add two more move_forward() commands to reach the star!",
            vi: "Thêm hai lệnh move_forward() nữa để đến ngôi sao!",
            pl: "Dodaj jeszcze dwa polecenia move_forward() aby dotrzeć do gwiazdki!",
          },
          expectedPattern: "(robot\\.move_forward\\(\\).*){3}",
          hints: [
            {
              en: "You need 3 move_forward() commands total",
              vi: "Bạn cần tổng cộng 3 lệnh move_forward()",
              pl: "Potrzebujesz łącznie 3 poleceń move_forward()",
            },
          ],
          starterCode: "robot.move_forward()\n",
        },
      ],
      solution: "robot.move_forward()\nrobot.move_forward()\nrobot.move_forward()",
      availableCommands: ["robot.move_forward()"],
      successConditions: {
        reachGoal: true,
      },
      xpReward: 50,
    });

    await ctx.db.insert("lessons", {
      courseId: juniorCourse1,
      title: {
        en: "First Steps: Reach the Star!",
        vi: "Bước đầu tiên: Đến ngôi sao!",
        pl: "Pierwsze kroki: Dotrzyj do gwiazdki!",
      },
      description: {
        en: "Guide Robo to the star using move_forward",
        vi: "Dẫn Robo đến ngôi sao bằng move_forward",
        pl: "Poprowadź Robo do gwiazdki używając move_forward",
      },
      type: "python_challenge",
      order: 2,
      estimatedMinutes: 10,
      xpReward: 50,
      challengeId: challenge1,
    });

    // Lesson 3: Turning Challenge
    const challenge2 = await ctx.db.insert("pythonChallenges", {
      title: {
        en: "Turn and Move!",
        vi: "Quay và di chuyển!",
        pl: "Obróć się i ruszaj!",
      },
      description: {
        en: "Learn to turn Robo to navigate corners",
        vi: "Học cách quay Robo để điều hướng các góc",
        pl: "Naucz się obracać Robo, aby nawigować zakręty",
      },
      concepts: ["move_forward", "turn_left", "turn_right"],
      difficulty: "easy",
      grid: {
        width: 5,
        height: 5,
        robotStart: { x: 0, y: 0 },
        robotDirection: "right",
        goals: [{ x: 2, y: 2, type: "star" }],
        obstacles: [
          { x: 2, y: 0, type: "wall" },
          { x: 2, y: 1, type: "wall" },
        ],
      },
      steps: [
        {
          order: 1,
          instruction: {
            en: "Move Robo forward twice to get close to the wall",
            vi: "Di chuyển Robo về phía trước hai lần để đến gần bức tường",
            pl: "Rusz Robo do przodu dwa razy, aby zbliżyć się do ściany",
          },
          expectedPattern: "(robot\\.move_forward\\(\\).*){2}",
          hints: [
            {
              en: "Write robot.move_forward() twice",
              vi: "Viết robot.move_forward() hai lần",
              pl: "Napisz robot.move_forward() dwa razy",
            },
          ],
        },
        {
          order: 2,
          instruction: {
            en: "Turn right and move forward to go around the wall",
            vi: "Quay phải và di chuyển về phía trước để đi vòng qua bức tường",
            pl: "Obróć się w prawo i ruszaj do przodu, aby obejść ścianę",
          },
          expectedPattern: "robot\\.turn_right\\(\\)",
          hints: [
            {
              en: "Use robot.turn_right() to face down",
              vi: "Sử dụng robot.turn_right() để quay mặt xuống",
              pl: "Użyj robot.turn_right() aby obrócić się w dół",
            },
          ],
        },
        {
          order: 3,
          instruction: {
            en: "Move forward twice, then turn left and move to the star!",
            vi: "Di chuyển về phía trước hai lần, sau đó quay trái và di chuyển đến ngôi sao!",
            pl: "Ruszaj do przodu dwa razy, potem obróć się w lewo i ruszaj do gwiazdki!",
          },
          expectedPattern: "robot\\.turn_left\\(\\)",
          hints: [
            {
              en: "After moving down, use robot.turn_left() to face the star",
              vi: "Sau khi di chuyển xuống, sử dụng robot.turn_left() để hướng về ngôi sao",
              pl: "Po ruchu w dół, użyj robot.turn_left() aby zwrócić się ku gwiazdce",
            },
          ],
        },
      ],
      solution: "robot.move_forward()\nrobot.move_forward()\nrobot.turn_right()\nrobot.move_forward()\nrobot.move_forward()\nrobot.turn_left()\nrobot.move_forward()",
      availableCommands: ["robot.move_forward()", "robot.turn_left()", "robot.turn_right()"],
      successConditions: {
        reachGoal: true,
      },
      xpReward: 75,
    });

    await ctx.db.insert("lessons", {
      courseId: juniorCourse1,
      title: {
        en: "Turn and Move!",
        vi: "Quay và di chuyển!",
        pl: "Obróć się i ruszaj!",
      },
      description: {
        en: "Learn to navigate around obstacles",
        vi: "Học cách điều hướng quanh chướng ngại vật",
        pl: "Naucz się omijać przeszkody",
      },
      type: "python_challenge",
      order: 3,
      estimatedMinutes: 10,
      xpReward: 75,
      challengeId: challenge2,
    });

    // Lesson 4: Using Print (Theory + Challenge)
    await ctx.db.insert("lessons", {
      courseId: juniorCourse1,
      title: {
        en: "Say Hello with print()",
        vi: "Nói xin chào với print()",
        pl: "Przywitaj się z print()",
      },
      description: {
        en: "Learn to make your robot talk using print",
        vi: "Học cách làm robot của bạn nói chuyện bằng print",
        pl: "Naucz się sprawić, by twój robot mówił używając print",
      },
      type: "theory",
      order: 4,
      estimatedMinutes: 8,
      xpReward: 30,
      content: {
        en: `# Making Robo Talk! 🗣️

Robo can do more than just move - it can also talk! We use \`print()\` to make Robo say things.

## The print() Command

\`\`\`python
print("Hello, World!")
\`\`\`

Whatever you put inside the quotes will be displayed!

## Try These

\`\`\`python
print("I am Robo!")
print("I love coding!")
print("Python is fun!")
\`\`\`

## Important Rules

1. Text must be inside quotes: \`"like this"\` or \`'like this'\`
2. The text inside is called a **string**
3. You can print numbers without quotes: \`print(42)\`

Ready to make Robo talk?`,
        vi: `# Làm Robo nói chuyện! 🗣️

Robo có thể làm nhiều hơn là chỉ di chuyển - nó cũng có thể nói chuyện! Chúng ta sử dụng \`print()\` để làm Robo nói.

## Lệnh print()

\`\`\`python
print("Hello, World!")
\`\`\`

Bất cứ điều gì bạn đặt bên trong dấu ngoặc kép sẽ được hiển thị!

## Thử những điều này

\`\`\`python
print("I am Robo!")
print("I love coding!")
print("Python is fun!")
\`\`\`

## Quy tắc quan trọng

1. Văn bản phải nằm trong dấu ngoặc kép: \`"như thế này"\` hoặc \`'như thế này'\`
2. Văn bản bên trong được gọi là **chuỗi**
3. Bạn có thể in số mà không cần dấu ngoặc kép: \`print(42)\`

Sẵn sàng làm Robo nói chuyện?`,
        pl: `# Robo mówi! 🗣️

Robo potrafi więcej niż tylko się poruszać - może też mówić! Używamy \`print()\` aby Robo coś powiedział.

## Polecenie print()

\`\`\`python
print("Hello, World!")
\`\`\`

Wszystko, co umieścisz w cudzysłowie, zostanie wyświetlone!

## Spróbuj tych

\`\`\`python
print("I am Robo!")
print("I love coding!")
print("Python is fun!")
\`\`\`

## Ważne zasady

1. Tekst musi być w cudzysłowach: \`"tak jak tutaj"\` lub \`'tak jak tutaj'\`
2. Tekst wewnątrz nazywamy **stringiem**
3. Możesz drukować liczby bez cudzysłowów: \`print(42)\`

Gotowy sprawić, by Robo mówił?`,
      },
    });

    // Lesson 5: Quiz
    await ctx.db.insert("lessons", {
      courseId: juniorCourse1,
      title: {
        en: "Adventure Quiz!",
        vi: "Bài kiểm tra phiêu lưu!",
        pl: "Quiz przygodowy!",
      },
      description: {
        en: "Test what you've learned about Robo",
        vi: "Kiểm tra những gì bạn đã học về Robo",
        pl: "Sprawdź, czego nauczyłeś się o Robo",
      },
      type: "quiz",
      order: 5,
      estimatedMinutes: 5,
      xpReward: 50,
      questions: [
        {
          id: "q1",
          type: "multiple_choice",
          question: {
            en: "Which command makes Robo move forward?",
            vi: "Lệnh nào làm Robo di chuyển về phía trước?",
            pl: "Które polecenie sprawia, że Robo rusza do przodu?",
          },
          options: [
            { en: "robot.go()", vi: "robot.go()", pl: "robot.go()" },
            { en: "robot.move_forward()", vi: "robot.move_forward()", pl: "robot.move_forward()" },
            { en: "robot.forward()", vi: "robot.forward()", pl: "robot.forward()" },
            { en: "robot.step()", vi: "robot.step()", pl: "robot.step()" },
          ],
          correctAnswer: "1",
          explanation: {
            en: "robot.move_forward() is the correct command to move Robo one step forward!",
            vi: "robot.move_forward() là lệnh đúng để di chuyển Robo một bước về phía trước!",
            pl: "robot.move_forward() to poprawne polecenie, aby ruszyć Robo o krok do przodu!",
          },
          points: 20,
        },
        {
          id: "q2",
          type: "true_false",
          question: {
            en: "You need quotes around text in print()",
            vi: "Bạn cần dấu ngoặc kép xung quanh văn bản trong print()",
            pl: "Potrzebujesz cudzysłowów wokół tekstu w print()",
          },
          correctAnswer: "true",
          explanation: {
            en: "True! Text (strings) in print() must be wrapped in quotes.",
            vi: "Đúng! Văn bản (chuỗi) trong print() phải được bao bọc trong dấu ngoặc kép.",
            pl: "Prawda! Tekst (stringi) w print() musi być w cudzysłowach.",
          },
          points: 20,
        },
        {
          id: "q3",
          type: "code_completion",
          question: {
            en: "Fill in the blank to turn Robo to the right:",
            vi: "Điền vào chỗ trống để quay Robo sang phải:",
            pl: "Uzupełnij lukę, aby obrócić Robo w prawo:",
          },
          codeSnippet: "robot.turn_____",
          correctAnswer: "right()",
          explanation: {
            en: "robot.turn_right() makes Robo turn 90 degrees to the right!",
            vi: "robot.turn_right() làm Robo quay 90 độ sang phải!",
            pl: "robot.turn_right() sprawia, że Robo obraca się o 90 stopni w prawo!",
          },
          points: 30,
        },
        {
          id: "q4",
          type: "multiple_choice",
          question: {
            en: "What will print(\"Hello\") display?",
            vi: "print(\"Hello\") sẽ hiển thị gì?",
            pl: "Co wyświetli print(\"Hello\")?",
          },
          options: [
            { en: "\"Hello\"", vi: "\"Hello\"", pl: "\"Hello\"" },
            { en: "Hello", vi: "Hello", pl: "Hello" },
            { en: "print(Hello)", vi: "print(Hello)", pl: "print(Hello)" },
            { en: "Nothing", vi: "Không có gì", pl: "Nic" },
          ],
          correctAnswer: "1",
          explanation: {
            en: "print() displays the text without the quotes!",
            vi: "print() hiển thị văn bản mà không có dấu ngoặc kép!",
            pl: "print() wyświetla tekst bez cudzysłowów!",
          },
          points: 30,
        },
      ],
    });

    // ============================================
    // SENIOR COURSE 1 LESSONS (First 3)
    // ============================================

    // Lesson 1: What is Python?
    await ctx.db.insert("lessons", {
      courseId: seniorCourse1,
      title: {
        en: "What is Python?",
        vi: "Python là gì?",
        pl: "Czym jest Python?",
      },
      description: {
        en: "Introduction to Python and why it's popular",
        vi: "Giới thiệu về Python và tại sao nó phổ biến",
        pl: "Wprowadzenie do Pythona i dlaczego jest popularny",
      },
      type: "theory",
      order: 1,
      estimatedMinutes: 10,
      xpReward: 25,
      content: {
        en: `# Welcome to Python! 🐍

Python is one of the most popular programming languages in the world, and for good reason!

## Why Python?

1. **Easy to Read** - Python code looks almost like English
2. **Versatile** - Used in web development, AI, data science, automation
3. **In Demand** - Top companies like Google, Netflix, and Instagram use Python
4. **Great Community** - Tons of libraries and helpful resources

## Your First Python Code

\`\`\`python
print("Hello, World!")
\`\`\`

This simple line tells Python to display "Hello, World!" on the screen.

## Where Python is Used

- **Web Development**: Django, Flask
- **Data Science**: Pandas, NumPy
- **Machine Learning**: TensorFlow, PyTorch
- **Automation**: Scripts, bots
- **Game Development**: Pygame

## Career Opportunities

Python developers are among the highest-paid programmers. Learning Python opens doors to:
- Software Engineering
- Data Science
- Machine Learning Engineering
- DevOps
- Cybersecurity

Let's start your Python journey!`,
        vi: `# Chào mừng đến với Python! 🐍

Python là một trong những ngôn ngữ lập trình phổ biến nhất trên thế giới, và có lý do chính đáng!

## Tại sao Python?

1. **Dễ đọc** - Code Python gần như giống tiếng Anh
2. **Đa năng** - Được sử dụng trong phát triển web, AI, khoa học dữ liệu, tự động hóa
3. **Nhu cầu cao** - Các công ty hàng đầu như Google, Netflix và Instagram sử dụng Python
4. **Cộng đồng tuyệt vời** - Rất nhiều thư viện và tài nguyên hữu ích

## Code Python đầu tiên của bạn

\`\`\`python
print("Hello, World!")
\`\`\`

Dòng đơn giản này bảo Python hiển thị "Hello, World!" trên màn hình.

## Python được sử dụng ở đâu

- **Phát triển Web**: Django, Flask
- **Khoa học dữ liệu**: Pandas, NumPy
- **Machine Learning**: TensorFlow, PyTorch
- **Tự động hóa**: Scripts, bots
- **Phát triển Game**: Pygame

## Cơ hội nghề nghiệp

Các nhà phát triển Python là một trong những lập trình viên được trả lương cao nhất. Học Python mở ra cánh cửa đến:
- Kỹ sư phần mềm
- Khoa học dữ liệu
- Kỹ sư Machine Learning
- DevOps
- An ninh mạng

Hãy bắt đầu hành trình Python của bạn!`,
        pl: `# Witaj w Pythonie! 🐍

Python jest jednym z najpopularniejszych języków programowania na świecie, i nie bez powodu!

## Dlaczego Python?

1. **Łatwy do czytania** - Kod Pythona wygląda prawie jak angielski
2. **Wszechstronny** - Używany w web developmencie, AI, data science, automatyzacji
3. **Poszukiwany** - Topowe firmy jak Google, Netflix i Instagram używają Pythona
4. **Świetna społeczność** - Mnóstwo bibliotek i pomocnych zasobów

## Twój pierwszy kod w Pythonie

\`\`\`python
print("Hello, World!")
\`\`\`

Ta prosta linia mówi Pythonowi, aby wyświetlił "Hello, World!" na ekranie.

## Gdzie Python jest używany

- **Web Development**: Django, Flask
- **Data Science**: Pandas, NumPy
- **Machine Learning**: TensorFlow, PyTorch
- **Automatyzacja**: Skrypty, boty
- **Game Development**: Pygame

## Możliwości kariery

Programiści Pythona są jednymi z najlepiej opłacanych. Nauka Pythona otwiera drzwi do:
- Inżynierii oprogramowania
- Data Science
- Inżynierii Machine Learning
- DevOps
- Cyberbezpieczeństwa

Zacznijmy twoją przygodę z Pythonem!`,
      },
    });

    // Lesson 2: Variables
    await ctx.db.insert("lessons", {
      courseId: seniorCourse1,
      title: {
        en: "Variables: Storing Data",
        vi: "Biến: Lưu trữ dữ liệu",
        pl: "Zmienne: Przechowywanie danych",
      },
      description: {
        en: "Learn how to store and use data with variables",
        vi: "Học cách lưu trữ và sử dụng dữ liệu với biến",
        pl: "Naucz się przechowywać i używać danych ze zmiennymi",
      },
      type: "theory",
      order: 2,
      estimatedMinutes: 12,
      xpReward: 35,
      content: {
        en: `# Variables in Python 📦

Variables are containers that store data. Think of them as labeled boxes where you keep information.

## Creating Variables

\`\`\`python
name = "Alice"
age = 17
gpa = 3.85
is_student = True
\`\`\`

No need to declare types - Python figures it out!

## Naming Rules

1. Start with a letter or underscore
2. Can contain letters, numbers, underscores
3. Case-sensitive (\`name\` ≠ \`Name\`)
4. Use \`snake_case\` for multiple words

\`\`\`python
# Good names
user_name = "Bob"
total_score = 100
is_active = True

# Bad names
2fast = "error"  # Can't start with number
my-var = "error"  # No hyphens allowed
\`\`\`

## Using Variables

\`\`\`python
greeting = "Hello"
name = "World"
message = greeting + ", " + name + "!"
print(message)  # Hello, World!
\`\`\`

## Variable Reassignment

\`\`\`python
score = 0
score = score + 10  # score is now 10
score += 5  # shorthand: score is now 15
\`\`\`

Variables are fundamental - master them and everything else becomes easier!`,
        vi: `# Biến trong Python 📦

Biến là các container lưu trữ dữ liệu. Hãy nghĩ về chúng như những hộp có nhãn nơi bạn giữ thông tin.

## Tạo biến

\`\`\`python
name = "Alice"
age = 17
gpa = 3.85
is_student = True
\`\`\`

Không cần khai báo kiểu - Python tự xác định!

## Quy tắc đặt tên

1. Bắt đầu bằng chữ cái hoặc dấu gạch dưới
2. Có thể chứa chữ cái, số, dấu gạch dưới
3. Phân biệt chữ hoa chữ thường (\`name\` ≠ \`Name\`)
4. Sử dụng \`snake_case\` cho nhiều từ

\`\`\`python
# Tên tốt
user_name = "Bob"
total_score = 100
is_active = True

# Tên xấu
2fast = "error"  # Không thể bắt đầu bằng số
my-var = "error"  # Không cho phép dấu gạch ngang
\`\`\`

## Sử dụng biến

\`\`\`python
greeting = "Hello"
name = "World"
message = greeting + ", " + name + "!"
print(message)  # Hello, World!
\`\`\`

## Gán lại biến

\`\`\`python
score = 0
score = score + 10  # score bây giờ là 10
score += 5  # viết tắt: score bây giờ là 15
\`\`\`

Biến là nền tảng - thành thạo chúng và mọi thứ khác sẽ trở nên dễ dàng hơn!`,
        pl: `# Zmienne w Pythonie 📦

Zmienne to kontenery przechowujące dane. Pomyśl o nich jak o etykietowanych pudełkach, gdzie trzymasz informacje.

## Tworzenie zmiennych

\`\`\`python
name = "Alice"
age = 17
gpa = 3.85
is_student = True
\`\`\`

Nie trzeba deklarować typów - Python sam to rozpoznaje!

## Zasady nazewnictwa

1. Zaczynaj od litery lub podkreślenia
2. Może zawierać litery, cyfry, podkreślenia
3. Wielkość liter ma znaczenie (\`name\` ≠ \`Name\`)
4. Używaj \`snake_case\` dla wielu słów

\`\`\`python
# Dobre nazwy
user_name = "Bob"
total_score = 100
is_active = True

# Złe nazwy
2fast = "error"  # Nie można zaczynać od cyfry
my-var = "error"  # Myślniki niedozwolone
\`\`\`

## Używanie zmiennych

\`\`\`python
greeting = "Hello"
name = "World"
message = greeting + ", " + name + "!"
print(message)  # Hello, World!
\`\`\`

## Ponowne przypisanie

\`\`\`python
score = 0
score = score + 10  # score wynosi teraz 10
score += 5  # skrót: score wynosi teraz 15
\`\`\`

Zmienne są fundamentalne - opanuj je, a wszystko inne stanie się łatwiejsze!`,
      },
    });

    // Lesson 3: Data Types
    await ctx.db.insert("lessons", {
      courseId: seniorCourse1,
      title: {
        en: "Data Types",
        vi: "Kiểu dữ liệu",
        pl: "Typy danych",
      },
      description: {
        en: "Understand the different types of data in Python",
        vi: "Hiểu các loại dữ liệu khác nhau trong Python",
        pl: "Zrozum różne typy danych w Pythonie",
      },
      type: "theory",
      order: 3,
      estimatedMinutes: 15,
      xpReward: 40,
      content: {
        en: `# Data Types in Python 🔤

Python has several built-in data types. Understanding them is crucial!

## The Main Types

### Strings (str) - Text
\`\`\`python
name = "Alice"
message = 'Hello, World!'
multiline = """This is
a multiline string"""
\`\`\`

### Integers (int) - Whole Numbers
\`\`\`python
age = 17
year = 2024
negative = -42
\`\`\`

### Floats (float) - Decimal Numbers
\`\`\`python
price = 19.99
pi = 3.14159
temperature = -5.5
\`\`\`

### Booleans (bool) - True/False
\`\`\`python
is_student = True
is_adult = False
\`\`\`

## Checking Types

\`\`\`python
print(type("hello"))  # <class 'str'>
print(type(42))       # <class 'int'>
print(type(3.14))     # <class 'float'>
print(type(True))     # <class 'bool'>
\`\`\`

## Type Conversion

\`\`\`python
# String to int
age_str = "17"
age = int(age_str)  # 17

# Int to string
year = 2024
year_str = str(year)  # "2024"

# String to float
price = float("19.99")  # 19.99
\`\`\`

## Common Operations

\`\`\`python
# String concatenation
full_name = "John" + " " + "Doe"

# String repetition
line = "-" * 20  # "--------------------"

# Number operations
total = 10 + 5  # 15
product = 3 * 4  # 12
quotient = 10 / 3  # 3.333...
integer_div = 10 // 3  # 3
remainder = 10 % 3  # 1
power = 2 ** 3  # 8
\`\`\`

Knowing your data types helps you write better, bug-free code!`,
        vi: `# Kiểu dữ liệu trong Python 🔤

Python có nhiều kiểu dữ liệu tích hợp. Hiểu chúng là rất quan trọng!

## Các kiểu chính

### Chuỗi (str) - Văn bản
\`\`\`python
name = "Alice"
message = 'Hello, World!'
multiline = """Đây là
một chuỗi nhiều dòng"""
\`\`\`

### Số nguyên (int) - Số nguyên
\`\`\`python
age = 17
year = 2024
negative = -42
\`\`\`

### Số thực (float) - Số thập phân
\`\`\`python
price = 19.99
pi = 3.14159
temperature = -5.5
\`\`\`

### Boolean (bool) - True/False
\`\`\`python
is_student = True
is_adult = False
\`\`\`

## Kiểm tra kiểu

\`\`\`python
print(type("hello"))  # <class 'str'>
print(type(42))       # <class 'int'>
print(type(3.14))     # <class 'float'>
print(type(True))     # <class 'bool'>
\`\`\`

## Chuyển đổi kiểu

\`\`\`python
# Chuỗi sang int
age_str = "17"
age = int(age_str)  # 17

# Int sang chuỗi
year = 2024
year_str = str(year)  # "2024"

# Chuỗi sang float
price = float("19.99")  # 19.99
\`\`\`

## Các phép toán phổ biến

\`\`\`python
# Nối chuỗi
full_name = "John" + " " + "Doe"

# Lặp chuỗi
line = "-" * 20  # "--------------------"

# Phép toán số
total = 10 + 5  # 15
product = 3 * 4  # 12
quotient = 10 / 3  # 3.333...
integer_div = 10 // 3  # 3
remainder = 10 % 3  # 1
power = 2 ** 3  # 8
\`\`\`

Biết kiểu dữ liệu giúp bạn viết code tốt hơn, không có lỗi!`,
        pl: `# Typy danych w Pythonie 🔤

Python ma kilka wbudowanych typów danych. Zrozumienie ich jest kluczowe!

## Główne typy

### Stringi (str) - Tekst
\`\`\`python
name = "Alice"
message = 'Hello, World!'
multiline = """To jest
wieloliniowy string"""
\`\`\`

### Integers (int) - Liczby całkowite
\`\`\`python
age = 17
year = 2024
negative = -42
\`\`\`

### Floats (float) - Liczby dziesiętne
\`\`\`python
price = 19.99
pi = 3.14159
temperature = -5.5
\`\`\`

### Booleans (bool) - Prawda/Fałsz
\`\`\`python
is_student = True
is_adult = False
\`\`\`

## Sprawdzanie typów

\`\`\`python
print(type("hello"))  # <class 'str'>
print(type(42))       # <class 'int'>
print(type(3.14))     # <class 'float'>
print(type(True))     # <class 'bool'>
\`\`\`

## Konwersja typów

\`\`\`python
# String na int
age_str = "17"
age = int(age_str)  # 17

# Int na string
year = 2024
year_str = str(year)  # "2024"

# String na float
price = float("19.99")  # 19.99
\`\`\`

## Częste operacje

\`\`\`python
# Łączenie stringów
full_name = "John" + " " + "Doe"

# Powtarzanie stringów
line = "-" * 20  # "--------------------"

# Operacje na liczbach
total = 10 + 5  # 15
product = 3 * 4  # 12
quotient = 10 / 3  # 3.333...
integer_div = 10 // 3  # 3
remainder = 10 % 3  # 1
power = 2 ** 3  # 8
\`\`\`

Znajomość typów danych pomaga pisać lepszy, wolny od błędów kod!`,
      },
    });

    return {
      message: "Successfully seeded courses and lessons!",
      seeded: true,
      courses: {
        junior: 3,
        senior: 3,
      },
      lessons: {
        juniorCourse1: 5,
        seniorCourse1: 3,
      },
    };
  },
});
