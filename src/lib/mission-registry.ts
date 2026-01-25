export interface MissionLevel {
  id: string;
  module: number;
  level: number;
  trackId: 'python' | 'sql';
  title: {
    en: string;
    pl: string;
    vi: string;
  };
  description: {
    en: string;
    pl: string;
    vi: string;
  };
  careerContext: {
    en: string;
    pl: string;
    vi: string;
  };
  objective: {
    en: string;
    pl: string;
    vi: string;
  };
  category: "core" | "flow" | "data" | "boss";
  isBoss?: boolean;
  xpReward: number;
  mastery?: {
    discovery: {
      metaphorTitle: { en: string; pl: string; vi: string };
      conceptDefinition: { en: string; pl: string; vi: string };
      careerIntel: { en: string; pl: string; vi: string };
      interactiveType?: "messy-brain" | "vacuum-tube";
      lessonPlan?: Record<string, {
        title: { en: string; pl: string; vi: string };
        text: { en: string; pl: string; vi: string };
        syntax?: string;
        codeSnippet?: string;
        explanation?: { en: string; pl: string; vi: string };
      }>;
    };
    quiz?: {
      challenge: { en: string; pl: string; vi: string };
      correctAnswer?: string;
      options?: string[];
      steps?: {
        id: string | number;
        type?: "choice" | "assembly";
        question: { en: string; pl: string; vi: string };
        options?: string[];
        correctAnswer?: string;
        parts?: string[];
        pool?: string[];
        hint?: { en: string; pl: string; vi: string };
        explanation?: { en: string; pl: string; vi: string };
      }[];
    };
    project?: {
      title: { en: string; pl: string; vi: string };
      instructions?: { en: string; pl: string; vi: string };
      missionId: string;
      outputTemplate?: string;
      requirement?: { en: string; pl: string; vi: string };
      template?: string;
      expectedCode?: string;
      successMessage?: { en: string; pl: string; vi: string };
      hints?: {
        en: string[];
        pl: string[];
        vi: string[];
      };
    };
  };
}

export const MISSION_REGISTRY: MissionLevel[] = [
  // --- MODULE 1: IGNITION (Basics) ---
  {
    id: "py-01-01",
    module: 1,
    level: 1,
    trackId: "python",
    category: "core",
    xpReward: 250,
    title: {
      en: "The Architect's Awakening",
      pl: "Przebudzenie Architekta",
      vi: "Sự Thức Tỉnh của Kiến Trúc Sư"
    },
    description: {
      en: "Initialize your core systems and master the art of digital creation.",
      pl: "Zainicjuj swoje systemy podstawowe i opanuj sztukę cyfrowego tworzenia.",
      vi: "Khởi tạo hệ thống cốt lõi của bạn và làm chủ nghệ thuật sáng tạo kỹ thuật số."
    },
    careerContext: {
      en: "Engineers at companies like SpaceX use these fundamentals to command rockets.",
      pl: "Inżynierowie w firmach takich jak SpaceX używają tych podstaw do sterowania rakietami.",
      vi: "Các kỹ sư tại các công ty như SpaceX sử dụng những kiến thức cơ bản này để điều khiển tên lửa."
    },
    objective: {
      en: "Initialize Core Memory.",
      pl: "Zainicjuj pamięć podstawową.",
      vi: "Khởi tạo Bộ Nhớ Cốt Lõi."
    },
    mastery: {
      discovery: {
        metaphorTitle: {
          en: "THE ARCHITECTURE OF REALITY",
          pl: "ARCHITEKTURA RZECZYWISTOŚCI",
          vi: "KIẾN TRÚC CỦA THỰC TẾ"
        },
        conceptDefinition: {
          en: "Code is the invisible thread that weaves our modern world together.",
          pl: "Kod to niewidzialna nić, która splata nasz nowoczesny świat.",
          vi: "Mã là sợi chỉ vô hình kết nối thế giới hiện đại của chúng ta."
        },
        careerIntel: {
          en: "NASA uses these protocols to prevent amnesia in deep space probes.",
          pl: "NASA używa tych protokołów, aby zapobiec amnezji w sondach kosmicznych.",
          vi: "NASA sử dụng các giao thức này để ngăn chặn mất trí nhớ trong các tàu thăm dò không gian sâu."
        },
        lessonPlan: {
          introduction: {
            title: { en: "01. The Digital Locker", pl: "01. Cyfrowy Schowek", vi: "01. Ngăn Chứa Kỹ Thuật Số" },
            text: { en: "A Variable is a named locker in the computer's memory. To keep data from vanishing, you must store it inside one. Think of 'ship_id' as a physical box where we put our data.", pl: "Zmienna to nazwany schowek w pamięci komputera. Aby dane nie zniknęły, musisz je w nim przechowywać.", vi: "Một Biến là một ngăn chứa được đặt tên trong bộ nhớ máy tính. Để dữ liệu không bị biến mất, bạn phải lưu trữ nó bên trong một ngăn chứa." }
          },
          naming: {
            title: { en: "02. The Naming Protocol", pl: "02. Protokół Nazewnictwa", vi: "02. Giao Thức Đặt Tên" },
            text: { en: "We use 'snake_case': all lowercase with underscores for spaces. Rule 1: Never start with a number. Rule 2: No actual spaces allowed.", pl: "Używamy 'snake_case': małe litery z podkreślnikami zamiast spacji. Zasada 1: Nigdy nie zaczynaj od cyfry. Zasada 2: Brak spacji.", vi: "Chúng tôi sử dụng 'snake_case': tất cả viết thường với dấu gạch dưới cho khoảng trắng. Quy tắc 1: Không bao giờ bắt đầu bằng số. Quy tắc 2: Không cho phép khoảng trắng thực tế." },
            codeSnippet: "pilot_name = 'Sprout' # Valid Protocol\n1_pilot = 'Sprout' # CRASH: Rule 1 broken\npilot name = 'Sprout' # CRASH: Rule 2 broken"
          },
          assignment: {
            title: { en: "03. The Assignment Bridge", pl: "03. Most Przypisania", vi: "03. Cầu Nối Phép Gán" },
            text: { en: "The '=' symbol is not 'equals'—it's an arrow. It takes the value on the RIGHT and injects it into the name on the LEFT.", pl: "Symbol '=' to nie 'równość' — to strzałka. Pobiera wartość z PRAWEJ i wstrzykuje ją do nazwy po LEWEJ.", vi: "Ký hiệu '=' không phải là 'bằng'—nó là một mũi tên. Nó lấy giá trị bên PHẢI và đưa nó vào tên bên TRÁI." }
          },
          strings: {
            title: { en: "04. String Shielding", pl: "04. Ekranowanie Tekstu", vi: "04. Giáp Chuỗi" },
            text: { en: "Text data (Strings) must be wrapped in 'quotes'. Without quotes, the computer thinks the text is a command or another variable, leading to a system error.", pl: "Dane tekstowe (Stringi) muszą być ujęte w cudzysłowy ' '. Bez nich komputer myśli, że tekst to komenda, co prowadzi do błędu.", vi: "Dữ liệu văn bản (Chuỗi) phải được bọc trong 'dấu ngoặc đơn'. Không có dấu ngoặc đơn, máy tính nghĩ rằng văn bản đó là một lệnh hoặc một biến khác, dẫn đến lỗi hệ thống." },
            codeSnippet: "status = 'Active' # Shielded & Safe\nstatus = Active # ERROR: Unknown Identity"
          }
        }
      },
      quiz: {
        challenge: { en: "Neural Interface Calibration", pl: "Kalibracja Interfejsu", vi: "Hiệu Chỉnh Giao Diện" },
        steps: [
          { 
            id: "g1", 
            type: "choice", 
            question: { en: "Which name follows the Snake Case protocol?", pl: "Która nazwa jest zgodna z protokołem Snake Case?", vi: "Tên nào tuân theo giao thức Snake Case?" }, 
            options: ["ship name", "ship_name", "Ship-Name", "1ship"], 
            correctAnswer: "ship_name",
            explanation: { en: "Snake case uses underscores and no starting numbers.", pl: "Snake case używa podkreślników i nie zaczyna się od cyfr.", vi: "Snake case sử dụng dấu gạch dưới và không bắt đầu bằng số." }
          },
          { 
            id: "g2", 
            type: "choice", 
            question: { en: "What does the '=' symbol represent in Python?", pl: "Co symbolizuje '=' w Pythonie?", vi: "Biểu tượng '=' đại diện cho điều gì trong Python?" }, 
            options: ["Checks equality", "Deletes data", "Assigns right to left", "Starts a loop"], 
            correctAnswer: "Assigns right to left",
            explanation: { en: "It's an assignment operator, moving data from right to left.", pl: "To operator przypisania, przenoszący dane z prawej do lewej.", vi: "Đó là một toán tử gán, di chuyển dữ liệu từ phải sang trái." }
          },
          { 
            id: "g3", 
            type: "assembly", 
            question: { en: "Assemble: Assign the number 100 to the variable 'fuel'", pl: "Złóż: Przypisz liczbę 100 do zmiennej 'fuel'", vi: "Lắp ráp: Gán số 100 cho biến 'fuel'" }, 
            parts: ["fuel", "=", "100"], 
            pool: ["fuel", "100", "=", "==", "'100'"] 
          },
          { 
            id: "g4", 
            type: "assembly", 
            question: { en: "Assemble: Store text 'Online' in the variable 'status'", pl: "Złóż: Zapisz tekst 'Online' w zmiennej 'status'", vi: "Lắp ráp: Lưu văn bản 'Online' vào biến 'status'" }, 
            parts: ["status", "=", "'Online'"], 
            pool: ["'Online'", "status", "=", "Online", "=="] 
          },
          { 
            id: "g5", 
            type: "assembly", 
            question: { en: "Assemble: Shield the ship name 'Voyager' correctly", pl: "Złóż: Poprawnie osłoń nazwę statku 'Voyager'", vi: "Lắp ráp: Bảo vệ tên tàu 'Voyager' một cách chính xác" }, 
            parts: ["ship_id", "=", "'Voyager'"], 
            pool: ["'Voyager'", "ship_id", "=", "Voyager", "id"] 
          }
        ]
      },
      project: {
        missionId: "PY-01-01-DEPLOY",
        title: { en: "System Ignition", pl: "Zapłon Systemu", vi: "Kích Hoạt Hệ Thống" },
        requirement: { 
          en: "Initialize the Tri-Core System: You must define three separate sectors: Identity (ship_name), Authority (pilot_handle), and Purpose (system_motto). Remember: Quotes act as a 'Data Shield'!",
          pl: "Zainicjuj system Tri-Core: Musisz zdefiniować trzy oddzielne sektory: Tożsamość (ship_name), Autorytet (pilot_handle) oraz Cel (system_motto). Pamiętaj: Cudzysłów działa jak 'Tarcza Danych'!",
          vi: "Khởi tạo hệ thống Tri-Core: Bạn phải xác định ba lĩnh vực riêng biệt: Danh tính (ship_name), Thẩm quyền (pilot_handle) và Mục đích (system_motto). Hãy nhớ: Dấu ngoặc đơn hoạt động như một 'Lá chắn dữ liệu'!"
        },
        expectedCode: "ship_name = '...'\npilot_handle = '...'\nsystem_motto = '...'",
        successMessage: { 
          en: "Kernel Synchronized. Mission Identity Confirmed.",
          pl: "Jądro zsynchronizowane. Tożsamość misji potwierdzona.",
          vi: "Nhân hệ thống đã được đồng bộ hóa. Danh tính nhiệm vụ đã được xác nhận."
        },
        hints: {
          en: [
            "Check your assignment: variable = 'value'",
            "Strings require ' ' to be recognized by the Kernel",
            "Moral code is active: keep names professional"
          ],
          pl: [
            "Sprawdź przypisanie: zmienna = 'wartość'",
            "Stringi wymagają ' ', aby zostały rozpoznane przez Jądro",
            "Kodeks moralny jest aktywny: zachowaj profesjonalizm"
          ],
          vi: [
            "Kiểm tra phép gán của bạn: biến = 'giá trị'",
            "Chuỗi yêu cầu ' ' để được Nhân hệ thống công nhận",
            "Quy tắc đạo đức đang hoạt động: hãy giữ tên chuyên nghiệp"
          ]
        }
      }
    }
  },
  {
    id: "py-01-02",
    module: 1,
    level: 2,
    trackId: "python",
    category: "core",
    xpReward: 120,
    title: { en: "Math Thrusters", pl: "Silniki Matematyczne", vi: "Động Cơ Toán Học" },
    description: {
      en: "Computers are fast calculators. We use Operators (+, -, *, /) to process data and calculate fuel.",
      pl: "Komputery to szybkie kalkulatory. Używamy operatorów (+, -, *, /) do obliczania paliwa.",
      vi: "Máy tính tính toán rất nhanh. Dùng (+, -, *, /) để tính nhiên liệu."
    },
    careerContext: {
      en: "Game Physicists use math to calculate gravity and jump height.",
      pl: "Fizycy gier używają matematyki do obliczania grawitacji i skoków.",
      vi: "Nhà vật lý game dùng toán để tính trọng lực và độ cao nhảy."
    },
    objective: {
      en: "Calculate fuel * distance.",
      pl: "Oblicz paliwo * dystans.",
      vi: "Tính nhiên liệu * khoảng cách."
    },
    mastery: {
      discovery: {
        metaphorTitle: { 
          en: "The Calculator Brain", 
          pl: "Mózg Kalkulatora", 
          vi: "Bộ Não Máy Tính" 
        },
        conceptDefinition: {
          en: "Computers excel at math. Operators (+, -, *, /) are their tools.",
          pl: "Komputery są świetne w matematyce. Operatory (+, -, *, /) to ich narzędzia.",
          vi: "Máy tính giỏi toán. Các toán tử (+, -, *, /) là công cụ của chúng."
        },
        careerIntel: {
          en: "Game developers use math to simulate physics in games.",
          pl: "Twórcy gier używają matematyki do symulacji fizyki w grach.",
          vi: "Nhà phát triển game dùng toán để mô phỏng vật lý trong game."
        }
      },
      quiz: {
        challenge: { en: "Computation Calibration", pl: "Kalibracja Obliczeń", vi: "Hiệu chuẩn Tính toán" },
        steps: [
          {
            id: "m1",
            question: { en: "Which operator is used for Multiplication?", pl: "Który operator służy do mnożenia?", vi: "Toán tử nào được dùng để Nhân?" },
            options: ["x", "*", "^", "&"],
            correctAnswer: "*",
            hint: { en: "In programming, we use the asterisk symbol.", pl: "W programowaniu używamy symbolu gwiazdki.", vi: "Trong lập trình, chúng ta sử dụng ký hiệu dấu sao." }
          },
          {
            id: "m2",
            question: { en: "What is the result of 15 / 3?", pl: "Jaki jest wynik 15 / 3?", vi: "Kết quả của 15 / 3 là gì?" },
            options: ["3", "5", "45", "12"],
            correctAnswer: "5",
            hint: { en: "How many times does 3 fit into 15?", pl: "Ile razy 3 mieści się w 15?", vi: "Số 3 nằm trong số 15 bao nhiêu lần?" }
          }
        ]
      },
      project: {
        missionId: "PY-01-02-DEPLOY",
        title: { en: "Fuel Calculation", pl: "Obliczanie Paliwa", vi: "Tính Toán Nhiên Liệu" },
        requirement: { 
          en: "Calculate total energy needed: multiply 100 by 5.",
          pl: "Oblicz całkowitą potrzebną energię: pomnóż 100 przez 5.",
          vi: "Tính tổng năng lượng cần thiết: nhân 100 với 5."
        },
        template: "total_energy = ________",
        expectedCode: "total_energy = 100 * 5"
      }
    }
  },
  {
    id: "py-01-03",
    module: 1,
    level: 3,
    trackId: "python",
    category: "core",
    xpReward: 130,
    title: { 
      en: "Math Engine: Operators", 
      pl: "Silniki Matematyczne: Operatory", 
      vi: "Động Cơ Toán Học: Các Toán Tử" 
    },
    description: {
      en: "Master addition (+) and subtraction (-) to calculate fuel and resources for deep space travel.",
      pl: "Opanuj dodawanie (+) i odejmowanie (-), aby obliczyć paliwo i zasoby do podróży w głębokiej przestrzeni.",
      vi: "Làm chủ phép cộng (+) và trừ (-) để tính nhiên liệu và tài nguyên cho du hành vũ trụ sâu."
    },
    careerContext: {
      en: "Game Engines use these operators to calculate physics, movement speed, and resource depletion in real-time.",
      pl: "Silniki gier używają tych operatorów do obliczania fizyki, prędkości ruchu i zużycia zasobów w czasie rzeczywistym.",
      vi: "Game Engine sử dụng các toán tử này để tính toán vật lý, tốc độ di chuyển và sự cạn kiệt tài nguyên theo thời gian thực."
    },
    objective: {
      en: "Calculate if ship can reach Sector B before running out of fuel.",
      pl: "Oblicz, czy statek może dotrzeć do Sektora B przed wyczerpaniem paliwa.",
      vi: "Tính xem tàu có thể đến Khu vực B trước khi hết nhiên liệu không."
    },
    mastery: {
      discovery: {
        metaphorTitle: { 
          en: "The Fuel Computer", 
          pl: "Komputer Paliwowy", 
          vi: "Máy Tính Nhiên Liệu" 
        },
        conceptDefinition: { 
          en: "Every spaceship has a Fuel Computer that constantly calculates: 'Can we reach the next sector?' This requires math operators.\n\nAddition (+): Combine resources. If you have 200 fuel + 150 backup = 350 total.\n\nSubtraction (-): Calculate consumption. If you start with 500 fuel and burn 120 per sector, you have 500 - 120 = 380 left.\n\nThese simple operations power everything from banking apps to rocket launches!", 
          pl: "Każdy statek kosmiczny ma Komputer Paliwowy, który ciągle oblicza: 'Czy dojedziemy do następnego sektora?' To wymaga operatorów matematycznych.\n\nDodawanie (+): Łączenie zasobów. Jeśli masz 200 paliwa + 150 zapasu = 350 łącznie.\n\nOdejmowanie (-): Obliczanie zużycia. Jeśli zaczynasz z 500 paliwa i palisz 120 na sektor, zostaje ci 500 - 120 = 380.\n\nTe proste operacje napędzają wszystko, od aplikacji bankowych po start rakiet!", 
          vi: "Mỗi tàu vũ trụ có Máy Tính Nhiên Liệu liên tục tính toán: 'Chúng ta có thể đến khu vực tiếp theo không?' Điều này đòi hỏi các toán tử.\n\nPhép cộng (+): Kết hợp tài nguyên. Nếu bạn có 200 nhiên liệu + 150 dự phòng = 350 tổng cộng.\n\nPhép trừ (-): Tính tiêu thụ. Nếu bạn bắt đầu với 500 nhiên liệu và đốt 120 mỗi khu vực, bạn còn 500 - 120 = 380.\n\nNhững phép toán đơn giản này vận hành mọi thứ từ ứng dụng ngân hàng đến phóng tên lửa!" 
        },
        careerIntel: {
          en: "SpaceX engineers use Python math operators to calculate Falcon 9's fuel consumption during landing burns.",
          pl: "Inżynierowie SpaceX używają operatorów matematycznych Pythona do obliczania zużycia paliwa Falcon 9 podczas spalania lądowania.",
          vi: "Kỹ sư SpaceX sử dụng toán tử Python để tính tiêu thụ nhiên liệu của Falcon 9 trong quá trình đốt hạ cánh."
        },
        lessonPlan: {
          concept: { 
            title: { en: "Basic Arithmetic", pl: "Arytmetyka Podstawowa", vi: "Số học Cơ bản" },
            text: { 
              en: "Python can perform math instantly:\n\nADDITION (+): total = 200 + 150 → 350\nSUBTRACTION (-): left = 500 - 120 → 380\nMULTIPLICATION (*): damage = 10 * 3 → 30\nDIVISION (/): share = 100 / 4 → 25\n\nFor this mission, focus on + and -. You'll use them to track fuel before each sector jump.",
              pl: "Python może wykonywać matematykę natychmiast:\n\nDODAWANIE (+): calkowite = 200 + 150 → 350\nODEJMOWANIE (-): pozostale = 500 - 120 → 380\nMNOŻENIE (*): obrazenia = 10 * 3 → 30\nDZIELENIE (/): udzial = 100 / 4 → 25\n\nDla tej misji skup się na + i -. Użyjesz ich do śledzenia paliwa przed każdym skokiem sektorowym.",
              vi: "Python có thể thực hiện toán ngay lập tức:\n\nCỘNG (+): tong = 200 + 150 → 350\nTRỪ (-): con_lai = 500 - 120 → 380\nNHÂN (*): sat_thuong = 10 * 3 → 30\nCHIA (/): chia_se = 100 / 4 → 25\n\nĐối với nhiệm vụ này, tập trung vào + và -. Bạn sẽ dùng chúng để theo dõi nhiên liệu trước mỗi lần nhảy khu vực."
            }
          },
          anatomy: {
             title: { en: "Math Operators", pl: "Operatory Matematyczne", vi: "Toán Tử Toán Học" },
             text: { 
               en: "The core of the Fuel Computer works by evaluating expressions. You provide the name, and Python provides the calculation.",
               pl: "Rdzeń komputera paliwowego działa poprzez ocenę wyrażeń. Ty podajesz nazwę, a Python zapewnia obliczenia.",
               vi: "Lõi của Máy tính Nhiên liệu hoạt động bằng cách đánh giá các biểu thức. Bạn cung cấp tên và Python cung cấp tính toán."
             },
             syntax: 'result = 500 - 50',
             explanation: {
                en: "The computer reads math from left to right, just like you. First it sees 500, then the - sign, then 50. It calculates 450 and stores it in 'result'.\n\nOrder matters! 10 - 5 is NOT the same as 5 - 10.",
                pl: "Komputer czyta matematykę od lewej do prawej, tak jak ty. Najpierw widzi 500, potem znak -, potem 50. Oblicza 450 i zapisuje w 'wynik'.\n\nKolejność ma znaczenie! 10 - 5 to NIE to samo co 5 - 10.",
                vi: "Máy tính đọc toán từ trái sang phải, giống như bạn. Đầu tiên nó thấy 500, sau đó dấu -, rồi 50. Nó tính 450 và lưu vào 'ket_qua'.\n\nThứ tự quan trọng! 10 - 5 KHÔNG giống 5 - 10."
             }
          },
          trap: {
             title: { en: "Division by Zero", pl: "Dzielenie przez Zero", vi: "Chia cho Không" },
             text: {
                en: "NEVER divide by zero! It crashes programs instantly.\n\nWhy? Because mathematically, dividing by zero is undefined. If you try 10 / 0, Python will throw a 'ZeroDivisionError' and your program stops.\n\nAlways check if the divisor is zero before dividing!",
                pl: "NIGDY nie dziel przez zero! Natychmiast zawiesza programy.\n\nDlaczego? Ponieważ matematycznie dzielenie przez zero jest niezdefiniowane. Jeśli spróbujesz 10 / 0, Python zgłosi 'ZeroDivisionError' i twój program się zatrzyma.\n\nZawsze sprawdzaj, czy dzielnik wynosi zero przed dzieleniem!",
                vi: "KHÔNG BAO GIỜ chia cho không! Nó làm crash chương trình ngay lập tức.\n\nTại sao? Vì về mặt toán học, chia cho không là không xác định. Nếu bạn thử 10 / 0, Python sẽ báo lỗi 'ZeroDivisionError' và chương trình dừng.\n\nLuôn kiểm tra nếu số chia bằng không trước khi chia!"
             }
          },
          rules: {
            title: { en: "The PEMDAS Rule", pl: "Zasada PEMDAS", vi: "Quy tắc PEMDAS" },
            text: {
              en: "Python follows the same math rules you learned in school: PEMDAS (Parentheses, Exponents, Multiplication, Division, Addition, Subtraction).\n\n2 + 3 * 4 = 14 (NOT 20!)\n\nUse parentheses () to control order: (2 + 3) * 4 = 20",
              pl: "Python przestrzega tych samych zasad matematycznych, których uczyłeś się w szkole: PEMDAS (Nawiasy, Potęgi, Mnożenie, Dzielenie, Dodawanie, Odejmowanie).\n\n2 + 3 * 4 = 14 (NIE 20!)\n\nUżyj nawiasów () by kontrolować kolejność: (2 + 3) * 4 = 20",
              vi: "Python tuân theo các quy tắc toán bạn học ở trường: PEMDAS (Ngoặc, Mũ, Nhân, Chia, Cộng, Trừ).\n\n2 + 3 * 4 = 14 (KHÔNG phải 20!)\n\nDùng ngoặc () để kiểm soát thứ tự: (2 + 3) * 4 = 20"
            },
            codeSnippet: 'total = (initial_fuel - burn_rate) * 2'
          },
          guide: {
            title: { en: "Logic Lab Briefing", pl: "Odprawa Laboratorium Logicznego", vi: "Tóm tắt Phòng thí nghiệm Logic" },
            text: {
              en: "In the next screen, you will calculate fuel consumption. You'll need to subtract the burn rate from the initial fuel to find out how much fuel remains for Sector B.",
              pl: "Na następnym ekranie obliczysz zużycie paliwa. Będziesz musiał odjąć współczynnik spalania od początkowego paliwa, aby znaleźć, ile paliwa pozostaje na Sektor B.",
              vi: "Ở màn hình tiếp theo, bạn sẽ tính toán mức tiêu thụ nhiên liệu. Bạn sẽ cần trừ tỷ lệ đốt từ nhiên liệu ban đầu để tìm ra còn bao nhiêu nhiên liệu cho Khu vực B."
            }
          }
        }
      },
    },
  },
  {
    id: "py-01-boss",
    module: 1,
    level: 4,
    trackId: "python",
    category: "boss",
    isBoss: true,
    xpReward: 500,
    title: { en: "The Security Gate", pl: "Brama Bezpieczeństwa", vi: "Cổng An Ninh" },
    description: {
      en: "CAPSTONE MISSION. Combine Variables and Math to build a security scanner.",
      pl: "MISJA KOŃCOWA. Połącz zmienne i matematykę, by zbudować skaner.",
      vi: "NHIỆM VỤ CẤP CAO. Kết hợp Biến và Toán để xây máy quét."
    },
    careerContext: {
      en: "Cybersecurity Analysts build logic gates to protect servers.",
      pl: "Analitycy Cyberbezpieczeństwa budują bramki logiczne chroniące serwery.",
      vi: "Chuyên gia an ninh mạng xây cổng logic bảo vệ máy chủ."
    },
    objective: {
        en: "Pass validation logic.",
        pl: "Przejdź walidację logiczną.",
        vi: "Vượt qua logic xác thực."
    },
    mastery: {
      discovery: {
        metaphorTitle: { en: "The Final Gate", pl: "Ostateczna Brama", vi: "Cổng Cuối Cùng" },
        conceptDefinition: { en: "Combine everything.", pl: "Połącz wszystko.", vi: "Kết hợp tất cả." },
        careerIntel: { en: "...", pl: "...", vi: "..." }
      },
      quiz: {
        challenge: { en: "Verify system integrity.", pl: "Zweryfikuj spójność.", vi: "Xác minh hệ thống." },
        correctAnswer: 'system.integrityCheck()',
        options: [
          'system.integrityCheck()',
          'integrityCheck.system()',
          'check.systemIntegrity()',
          'system.checkIntegrity()'
        ]
      },
      project: {
        missionId: "PY-01-01-DEPLOY",
        title: { en: "Master Override", pl: "Nadrzędne Nadpisanie", vi: "Ghi đè Bậc thầy" },
        instructions: { en: "Complete the sequence.", pl: "Uzupełnij sekwencję.", vi: "Hoàn thành trình tự." }
      }
    },
  },

  // --- MODULE 2: NAVIGATION (Logic) ---
  {
    id: "py-02-01",
    module: 2,
    level: 1,
    trackId: "python",
    category: "flow",
    xpReward: 150,
    title: { en: "The Choice Gate", pl: "Brama Wyboru", vi: "Cổng Lựa Chọn" },
    description: {
      en: "Code needs to make decisions. 'If' fuel is low, land immediately.",
      pl: "Kod musi podejmować decyzje. 'Jeśli' paliwo jest niskie, ląduj.",
      vi: "Mã cần ra quyết định. 'Nếu' nhiên liệu thấp, hạ cánh ngay."
    },
    careerContext: {
      en: "Game Devs use IF statements to check if player HP > 0.",
      pl: "Twórcy Gier używają IF, by sprawdzić czy HP gracza > 0.",
      vi: "Dev Game dùng IF để kiểm tra máu người chơi > 0."
    },
    objective: {
        en: "Route the ship correctly.",
        pl: "Skieruj statek poprawnie.",
        vi: "Điều hướng tàu đúng cách."
    }
  },
  {
    id: "py-02-02",
    module: 2,
    level: 2,
    trackId: "python",
    category: "flow",
    xpReward: 180,
    title: { en: "Truth Scanners", pl: "Skanery Prawdy", vi: "Máy Quét Sự Thật" },
    description: {
      en: "Booleans are simple: True or False. Like a light switch.",
      pl: "Wartości logiczne są proste: Prawda lub Fałsz. Jak włącznik światła.",
      vi: "Boolean rất đơn giản: Đúng hoặc Sai. Như công tắc đèn."
    },
    careerContext: {
      en: "AI Engineers use booleans to flag trustworthy data.",
      pl: "Inżynierowie AI używają wartości logicznych do oznaczania wiarygodnych danych.",
      vi: "Kỹ sư AI dùng boolean để đánh dấu dữ liệu tin cậy."
    },
    objective: {
        en: "Set flags to True/False.",
        pl: "Ustaw flagi na True/False.",
        vi: "Đặt cờ thành True/False."
    }
  },

  // --- MODULE 3: OPTIMIZATION (Loops) ---
  {
    id: "py-03-01",
    module: 3,
    level: 1,
    trackId: "python",
    category: "flow",
    xpReward: 250,
    title: { en: "The Repeat Machine", pl: "Maszyna Powtórzeń", vi: "Máy Lặp Lại" },
    description: {
      en: "Automation engine. Repeat a task 100 times without writing code 100 times.",
      pl: "Silnik automatyzacji. Powtórz zadanie 100 razy bez pisania kodu 100 razy.",
      vi: "Động cơ tự động hóa. Lặp lại 100 lần mà không cần viết mã 100 lần."
    },
    careerContext: {
      en: "DevOps Engineers use loops to update thousands of servers at once.",
      pl: "Inżynierowie DevOps używają pętli do aktualizacji tysięcy serwerów naraz.",
      vi: "Kỹ sư DevOps dùng vòng lặp cập nhật hàng nghìn máy chủ cùng lúc."
    },
    objective: {
        en: "Loop 5 times.",
        pl: "Pętla 5 razy.",
        vi: "Lặp 5 lần."
    }
  },
  {
    id: "py-03-02",
    module: 3,
    level: 2,
    trackId: "python",
    category: "flow",
    xpReward: 280,
    title: { en: "Sentinel Loops", pl: "Pętle Strażnicze", vi: "Vòng Lặp Lính Canh" },
    description: {
      en: "A While Loop keeps running UNTIL a condition changes. Watch out for infinite loops!",
      pl: "Pętla While działa DOPÓKI warunek się nie zmieni. Uważaj na pętle nieskończone!",
      vi: "Vòng lặp While chạy CHO ĐẾN KHI điều kiện thay đổi. Cẩn thận lặp vô hạn!"
    },
    careerContext: {
      en: "Backend Developers use While loops to keep servers listening for requests.",
      pl: "Backend Developerzy używają pętli While, by serwer nasłuchiwał żądań.",
      vi: "Backend Dev dùng While để máy chủ luôn lắng nghe yêu cầu."
    },
    objective: {
        en: "Run until condition met.",
        pl: "Uruchom do spełnienia warunku.",
        vi: "Chạy đến khi đạt điều kiện."
    }
  },

  // --- MODULE 4: DATA STORAGE ---
  {
    id: "py-04-01",
    module: 4,
    level: 1,
    trackId: "python",
    category: "data",
    xpReward: 300,
    title: { en: "The Cargo Bay", pl: "Ładownia", vi: "Kho Hàng" },
    description: {
      en: "Lists organize data in order. Access items by their index number.",
      pl: "Listy porządkują dane. Dostęp do elementów uzyskujesz przez ich indeks.",
      vi: "Danh sách sắp xếp dữ liệu. Truy cập mục bằng chỉ số."
    },
    careerContext: {
      en: "E-commerce Devs use lists to manage shopping carts.",
      pl: "Programiści E-commerce używają list do zarządzania koszykami zakupowymi.",
      vi: "Dev E-commerce dùng danh sách quản lý giỏ hàng."
    },
    objective: {
        en: "Create a list.",
        pl: "Stwórz listę.",
        vi: "Tạo danh sách."
    }
  },
  {
    id: "py-04-02",
    module: 4,
    level: 2,
    trackId: "python",
    category: "data",
    xpReward: 320,
    title: { en: "The Unbreakable Box", pl: "Niezniszczalne Pudełko", vi: "Chiếc Hộp Bất Hoại" },
    description: {
      en: "Tuples are immutable lists. Once sealed, they cannot be changed.",
      pl: "Krotki (Tuples) to listy niezmienne. Raz zamknięte, nie mogą być zmienione.",
      vi: "Tuples là danh sách bất biến. Đã đóng là không thể đổi."
    },
    careerContext: {
      en: "Security Engineers use tuples to store coordinates or cryptographic keys.",
      pl: "Inżynierowie Bezpieczeństwa używają krotek do zapisu kluczy kryptograficznych.",
      vi: "Kỹ sư bảo mật dùng tuples để lưu tọa độ hoặc khóa mật mã."
    },
    objective: {
        en: "Identify the tuple.",
        pl: "Zidentyfikuj krotkę.",
        vi: "Xác định tuple."
    }
  },
  {
    id: "py-04-03",
    module: 4,
    level: 3,
    trackId: "python",
    category: "data",
    xpReward: 350,
    title: { en: "The Database Vault", pl: "Skarbiec Danych", vi: "Hầm Dữ Liệu" },
    description: {
      en: "Dictionaries store data in Key-Value pairs. Like a real dictionary.",
      pl: "Słowniki przechowują dane w parach Klucz-Wartość. Jak prawdziwy słownik.",
      vi: "Từ điển lưu dữ liệu dạng Khóa-Giá trị. Như từ điển thật."
    },
    careerContext: {
      en: "Data Scientists use dictionaries to map user IDs to profiles.",
      pl: "Data Scientists używają słowników do mapowania ID użytkowników na profile.",
      vi: "Nhà khoa học dữ liệu dùng từ điển để ánh xạ ID người dùng với hồ sơ."
    },
    objective: {
        en: "Map keys to values.",
        pl: "Mapuj klucze do wartości.",
        vi: "Ánh xạ khóa và giá trị."
    }
  }
];

export const getMission = (id: string, lang: 'en' | 'pl' | 'vi' = 'en') => {
    const mission = MISSION_REGISTRY.find(m => m.id === id);
    if (!mission) return null;
    return {
        ...mission,
        title: mission.title[lang],
        description: mission.description[lang],
        careerContext: mission.careerContext[lang],
        objective: mission.objective[lang],
        // Ensure mastery is passed through if it exists
        mastery: mission.mastery ? {
            ...mission.mastery,
            // You can add further language mapping for nested titles here if needed
        } : undefined
    };
};
