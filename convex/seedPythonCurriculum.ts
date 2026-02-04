import { mutation } from "./_generated/server";
import { validateSuperAdmin, requireSystemLock } from "./securityUtils";

// ============================================
// Seed Python Curriculum (Units 1-4)
// 🛡️ IRON VAULT PROTECTED - Admin only
// ============================================

export const seedPythonCurriculum = mutation({
  args: {},
  async handler(ctx) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    // 1. Create or Get the "Python Developer" Course
    let course = await ctx.db
      .query("courses")
      .filter((q) => q.eq(q.field("ageTrack"), "senior")) // Or senior, but let's stick to valid tracks
      .first();

    // If no course exists, create a new one specifically for this
    if (!course) {
         // Search by name just in case
         const courses = await ctx.db.query("courses").collect();
         const pyCourse = courses.find(c => c.name.en.includes("Python"));
         if (pyCourse) {
             course = pyCourse;
         } else {
             // Create new one
             const courseId = await ctx.db.insert("courses", {
                ageTrack: "senior", // Let's put it in Senior for "Python Developer"
                name: {
                    en: "Python Developer: Zero to Hero",
                    vi: "Lập trình viên Python: Từ số 0 đến Anh hùng",
                    pl: "Programista Python: Od zera do bohatera"
                },
                description: {
                    en: "Master Python through 4 intense units of cyber-operations.",
                    vi: "Làm chủ Python qua 4 đơn vị hoạt động mạng dữ dội.",
                    pl: "Opanuj Pythona poprzez 4 intensywne jednostki cyber-operacji."
                },
                icon: "🐍",
                color: "emerald",
                order: 1,
                difficulty: "beginner",
                estimatedHours: 20,
                totalLessons: 16,
                concepts: ["variables", "loops", "logic", "structures"],
                prerequisites: [],
                isPublished: true,
             });
             course = await ctx.db.get(courseId);
         }
    }

    if (!course) throw new Error("Could not create or find course");

    // 2. Clean up existing lessons (BUT PRESERVE 'The Data Box')
    const existingLessons = await ctx.db.query("lessons")
        .filter(q => q.eq(q.field("courseId"), course._id))
        .collect();

    let dataBoxLesson = null;

    for (const l of existingLessons) {
        if (l.title.en === "The Data Box") {
            dataBoxLesson = l;
        } else {
            // Delete all other lessons to ensure a clean slate for the new curriculum
            await ctx.db.delete(l._id);
        }
    }

    // 3. Define the Curriculum Data
    // Note: 'content' field uses Markdown
    
    const unit1Lessons = [
        {
            title: {
                en: "Lesson 1.1: The Identity Protocol",
                vi: "Bài 1.1: Giao Thức Nhận Dạng",
                pl: "Lekcja 1.1: Protokół Tożsamości"
            },
            desc: {
                en: "Initialize your digital identity. Understand variables as labeled memory boxes.",
                vi: "Khởi tạo danh tính kỹ thuật số của bạn. Hiểu biến như các hộp bộ nhớ được gắn nhãn.",
                pl: "Zainicjuj swoją cyfrową tożsamość. Zrozum zmienne jako oznaczone pudełka pamięci."
            },
            type: "theory",
            content: `
# 🟢 Lesson 1.1: The Identity Protocol (What is a Variable?)

**The Hook:** You are a ghost in the machine. To interact with the physical world, you need a digital identity. But how does a computer "remember" who you are?

## The Core Concept: Programming is Instruction
Programming is just a recipe for a computer. 

### Variables as Memory
A variable is a labeled box in the computer's brain. You put a value inside, and give the box a name so you can find it later.

## The Syntax
\`\`\`python
name = "Value"
\`\`\`
- **name**: The label on the box.
- **=**: The act of putting the value into the box.
- **"Value"**: The actual data.

## The Mission
Initialize your agent profile by creating three variables: \`codename\`, \`clearance\`, and \`status\`.
            `
        },
        {
            title: {
                en: "Lesson 1.2: Data Flavors",
                vi: "Bài 1.2: Hương Vị Dữ Liệu",
                pl: "Lekcja 1.2: Smaki Danych"
            },
            desc: {
                en: "Sort data into correct types. Strings, Integers, and Booleans.",
                vi: "Phân loại dữ liệu vào các loại chính xác. Chuỗi, Số nguyên và Boolean.",
                pl: "Sortuj dane do prawidłowych typów. Stringi, Liczby całkowite i Booleany."
            },
            type: "block_puzzle", // Using block_puzzle as it fits "sorting incoming data"
            content: `
# 🟢 Lesson 1.2: Data Flavors (The Type System)

**The Hook:** Not all data is created equal. You can't perform math on a name, and you can't capitalize a number.

## The Core Concept
- **Strings (Text):** Must be wrapped in "quotes". Used for names, messages, and dialogue.
- **Integers (Numbers):** Raw numbers without quotes. Used for counting, health, and levels.
- **Booleans (Logic):** Only two values: \`True\` or \`False\`. Used for power switches and security toggles.

## The Mission
**Corrupted Memory Bank Detected.**
Sort incoming data into the correct "slots". If you try to put an Integer into a String slot, the system rejects it.
            `
        },
        {
            title: {
                en: "Lesson 1.3: Math Thrusters",
                vi: "Bài 1.3: Động Cơ Toán Học",
                pl: "Lekcja 1.3: Silniki Matematyczne"
            },
            desc: {
                en: "Calculate fuel consumption using Python math operators",
                vi: "Tính toán tiêu thụ nhiên liệu bằng toán tử Python",
                pl: "Oblicz zużycie paliwa za pomocą operatorów matematycznych Python"
            },
            type: "python_challenge",
            content: `
# 🚀 Lesson 1.3: Math Thrusters (Fuel Calculation)

**The Hook:** Your spaceship is running low on fuel. You must calculate the remaining fuel after each jump to avoid being stranded in deep space.

## Phase A: Theory - Python Math Operators

Variables can be used in mathematical calculations just like numbers.

### Basic Operators
- **+** (Addition): Combine values
- **-** (Subtraction): Find the difference  
- ***** (Multiplication): Scale values
- **/** (Division): Split into parts

### Example: Fuel Calculation
\`\`\`python
current_fuel = 100
consumption = 25
fuel_left = current_fuel - consumption
print(fuel_left)  # Output: 75
\`\`\`

## Phase B: Logic Lab - Block Challenge

**Mission:** Connect blocks to solve the fuel equation.

You must drag and drop blocks to create:
\`\`\`python
fuel_left = total_fuel - (distance * burn_rate)
\`\`\`

**Rules:**
- Use **Integer** type for fuel values
- The result must be a valid calculation
- Order matters: parentheses first!

## Phase C: The Compiler - Code Editor

**Task:** Write a complete fuel monitoring script.

Initialize three variables:
1. \`tank_capacity\` = 500
2. \`usage\` = 120  
3. \`remaining\` = tank_capacity - usage

Then use \`print(remaining)\` to display the result.

**Success Condition:** Terminal shows **380**

### Navigation Tips
- Use **Previous** and **Next** buttons to move between theory sections
- Click **Go Back to Theory** anytime to review concepts
- Your code progress is saved automatically

---

*Good luck, pilot! May your fuel calculations always be accurate.*
            `
        },
        {
            title: {
                en: "Unit 1 Project: The Agent Dashboard",
                vi: "Dự Án Đơn Vị 1: Bảng Điều Khiển Đặc Vụ",
                pl: "Projekt Jednostki 1: Panel Agenta"
            },
            desc: {
                en: "Build a System Diagnostic tool using variables, types, and math.",
                vi: "Xây dựng công cụ Chẩn đoán Hệ thống sử dụng biến, loại và toán học.",
                pl: "Zbuduj narzędzie diagnostyczne systemu przy użyciu zmiennych, typów i matematyki."
            },
            type: "project",
            content: `
# 🏁 Unit 1 Project: The Agent Dashboard

**The Goal:** Combine all three concepts into one functional "System Diagnostic."

## Project Requirements
1. **Variables:** Create an agent profile (\`name\`, \`level\`, \`is_elite\`).
2. **Types:** Use at least one String, one Integer, and one Boolean.
3. **Math:** Calculate a \`final_score\` based on \`base_xp\` multiplied by a multiplier.

## The Output
Use the \`print()\` function to display a complete "System Report" that looks like this:

\`\`\`text
[SYSTEM REPORT] AGENT: Spectre CLEARANCE: 5 ELITE STATUS: True REMAINING FUEL: 85%
\`\`\`
            `
        }
    ];

    const subsequentUnits = [
        {
            title: "Unit 2: The Logic Gate",
            lessons: [
                { title: "Mission 2.1: Security Check", desc: "if statements. If clearance < 5, print 'Access Denied'.", type: "theory" },
                { title: "Mission 2.2: The Breach", desc: "else and elif. Handle different threat levels.", type: "python_challenge" },
                { title: "Mission 2.3: System Override", desc: "Logical operators (and, or, not). Authenticate users.", type: "python_challenge" },
                { title: "Boss Project: The Gatekeeper", desc: "Create a text-based login system that rejects 3 wrong attempts.", type: "project" },
            ]
        },
        {
            title: "Unit 3: The Loop Cycle",
            lessons: [
                { title: "Mission 3.1: Drone Launch", desc: "for loops. Count down 10 to 1 for launch.", type: "theory" },
                { title: "Mission 3.2: Scanning Sector", desc: "Iterate through a list of sectors to find the 'Glitch'.", type: "python_challenge" },
                { title: "Mission 3.3: Infinite Power", desc: "while loops. Keep engine running while fuel > 0.", type: "python_challenge" },
                { title: "Boss Project: Fleet Commander", desc: "Write a loop that deploys 5 drones with unique IDs.", type: "project" },
            ]
        },
        {
            title: "Unit 4: The Data Archive",
            lessons: [
                { title: "Mission 4.1: The Inventory", desc: "Lists. Store items ['Keycard', 'Decoder']. Add/Remove.", type: "theory" },
                { title: "Mission 4.2: The Dossier", desc: "Dictionaries. Store agent details.", type: "python_challenge" },
                { title: "Mission 4.3: Decryption", desc: "Loop through a list of dictionaries.", type: "python_challenge" },
                { title: "Boss Project: The Black Box", desc: "Build a searchable database for mission logs.", type: "project" },
            ]
        }
    ];

    // 4. Insert Lessons in Order
    let globalOrder = 1;

    // Unit 1 (New Content)
    for (const l of unit1Lessons) {
        await ctx.db.insert("lessons", {
            courseId: course._id,
            title: typeof l.title === 'string' ? { en: l.title, vi: l.title, pl: l.title } : l.title,
            description: typeof l.desc === 'string' ? { en: l.desc, vi: l.desc, pl: l.desc } : l.desc,
            type: l.type as "theory" | "python_challenge" | "block_puzzle" | "project",
            order: globalOrder++,
            estimatedMinutes: 30,
            xpReward: l.type === "project" ? 500 : 100,
            content: { en: l.content, vi: l.content, pl: l.content }
        });
    }

    // Move "The Data Box" here (Lesson 1.X / 1.5)
    if (dataBoxLesson) {
        await ctx.db.patch(dataBoxLesson._id, {
            order: globalOrder++
        });
        console.log("Moved 'The Data Box' to position " + (globalOrder - 1));
    } else {
        // If it was missing/deleted, let's create it as a placeholder so user instruction is valid
        await ctx.db.insert("lessons", {
            courseId: course._id,
            title: { en: "The Data Box", vi: "Hộp Dữ Liệu", pl: "Skrzynia Danych" },
            description: { en: "Legacy Data Module (Moved)", vi: "Mô-đun dữ liệu cũ", pl: "Stary moduł danych" },
            type: "theory",
            order: globalOrder++,
            estimatedMinutes: 15,
            xpReward: 50,
            content: { en: "# The Data Box\nLegacy Module preserved for reference.", vi: "", pl: "" }
        });
        console.log("Created 'The Data Box' placeholder at position " + (globalOrder - 1));
    }

    // Remaining Units (2-4)
    for (const unit of subsequentUnits) {
        for (const lesson of unit.lessons) {
             await ctx.db.insert("lessons", {
                courseId: course._id,
                title: { en: lesson.title, vi: lesson.title, pl: lesson.title },
                description: { en: lesson.desc, vi: lesson.desc, pl: lesson.desc },
                type: lesson.type as "theory" | "python_challenge" | "block_puzzle" | "project",
                order: globalOrder++,
                estimatedMinutes: 30,
                xpReward: lesson.type === "project" ? 500 : 100,
             });
        }
    }

    return { success: true, message: "Python Curriculum (Unit 1 + Data Box + Units 2-4) Seeded!" };
  }
});
