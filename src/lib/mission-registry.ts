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
            question: { 
              en: "Assemble: Assign the Raw Integer 100 to 'fuel' (No quotes allowed!)", 
              pl: "Złóż: Przypisz liczbę całkowitą 100 do 'fuel' (Bez cudzysłowów!)", 
              vi: "Lắp ráp: Gán số nguyên 100 cho 'fuel' (Không dùng dấu ngoặc!)" 
            }, 
            parts: ["fuel", "=", "100"], 
            pool: ["fuel", "100", "=", "==", "'100'"],
            explanation: {
              en: "Numbers without quotes are Integers. Use these for fuel and power calculations.",
              pl: "Liczby bez cudzysłowów to Integers. Używaj ich do obliczeń paliwa i mocy.",
              vi: "Số không có dấu ngoặc đơn là Số nguyên. Sử dụng chúng để tính toán nhiên liệu và năng lượng."
            }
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
          pl: "Kernel zsynchronizowany. Tożsamość misji potwierdzona.",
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
            "Stringi wymagają ' ', aby zostały rozpoznane przez Kernel",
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
          en: "ENERGY VS. LABELS", 
          pl: "ENERGIA VS. ETYKIETY", 
          vi: "NĂNG LƯỢNG VS. NHÃN DÁN" 
        },
        conceptDefinition: {
          en: "Integers (10, 20, 30) are 'Raw Energy' for the ship. Strings ('10', '20') are just 'Labels' on cargo boxes. You can calculate fuel with Energy, but you cannot perform math on Labels.",
          pl: "Liczby całkowite (10, 20, 30) to 'Surowa Energia'. Stringi ('10', '20') to tylko 'Etykiety' na skrzyniach. Możesz obliczyć paliwo za pomocą Energii, ale nie możesz liczyć Etykiet.",
          vi: "Số nguyên (10, 20, 30) là 'Năng lượng thô' cho tàu. Chuỗi ('10', '20') chỉ là 'Nhãn dán' trên thùng hàng. Bạn có thể tính toán nhiên liệu bằng Năng lượng, nhưng không thể làm toán trên Nhãn dán."
        },
        careerIntel: {
          en: "Power Grid Engineers use Integers to balance load across city sectors.",
          pl: "Inżynierowie sieci energetycznych używają liczb całkowitych do równoważenia obciążenia miast.",
          vi: "Kỹ sư lưới điện sử dụng số nguyên để cân bằng phụ tải giữa các khu vực trong thành phố."
        },
        lessonPlan: {
          integers: {
            title: { en: "01. Raw Energy", pl: "01. Surowa Energia", vi: "01. Năng Lượng Thô" },
            text: { en: "Unlike Strings, Integers are pure numbers. No quotes allowed! They represent measurable quantities like speed, fuel, or health.", pl: "W przeciwieństwie do Stringów, Integers to czyste liczby. Bez cudzysłowów! Reprezentują one mierzalne ilości, takie jak prędkość czy paliwo.", vi: "Khác với Chuỗi, Số nguyên là những con số thuần túy. Không dùng dấu ngoặc đơn! Chúng đại diện cho các đại lượng có thể đo lường như tốc độ, nhiên liệu hoặc sức khỏe." },
            codeSnippet: "fuel_level = 100 # Pure Integer\nlabel = '100' # Encased String"
          },
          math_operators: {
            title: { en: "02. Flow Control (+ / -)", pl: "02. Kontrola Przepływu (+ / -)", vi: "02. Kiểm Soát Dòng Chảy (+ / -)" },
            text: { en: "The '+' and '-' operators combine or reduce numerical values. They are the essential tools for energy management in the Kernel.", pl: "Operatory '+' i '-' łączą lub zmniejszają wartości liczbowe. Są niezbędnymi narzędziami do zarządzania energią.", vi: "Toán tử '+' và '-' kết hợp hoặc giảm các giá trị số. Chúng là những công cụ thiết yếu để quản lý năng lượng." },
            codeSnippet: "reserve = 50 + 20 # Result: 70\nusage = 100 - 10 # Result: 90"
          },
          multiplication: {
            title: { en: "03. Compound Power (*)", pl: "03. Moc Złożona (*)", vi: "03. Cường Độ Phức Hợp (*)" },
            text: { en: "The '*' symbol (asterisk) is used for multiplication. In the Kernel, it compounds power outputs and calculates distance multipliers.", pl: "Symbol '*' służy do mnożenia. W Jądrze zwielokrotnia moc wyjściową i oblicza mnożniki odległości.", vi: "Ký hiệu '*' (dấu hoa thị) được dùng cho phép nhân. Trong Hệ thống, nó nhân các sản lượng điện và tính toán các hệ số khoảng cách." },
            codeSnippet: "total_output = 10 * 8 # Result: 80"
          },
          variables_math: {
            title: { en: "04. Neural Synergy", pl: "04. Synergia Neuronowa", vi: "04. Hiệp Lực Thần Kinh" },
            text: { en: "You can perform math using variable names! The computer looks up the number stored inside and uses it for the calculation automatically.", pl: "Możesz wykonywać obliczenia używając nazw zmiennych! Komputer sprawdza liczbę zapisaną w środku i automatycznie używa jej do obliczeń.", vi: "Bạn có thể làm toán bằng tên biến! Máy tính sẽ tìm số được lưu trữ bên trong và tự động sử dụng nó để tính toán." },
            codeSnippet: "base = 10\nboost = 5\ntotal = base + boost # Result: 15"
          }
        }
      },
      quiz: {
        challenge: { en: "Power Grid Calibration", pl: "Kalibracja Sieci Mocy", vi: "Hiệu Chuẩn Lưới Điện" },
        steps: [
          {
            id: "m1",
            type: "choice",
            question: { en: "Identify the Raw Integer (Pure Energy) for the thrusters:", pl: "Zidentyfikuj liczbę całkowitą (Czystą Energię) dla silników:", vi: "Xác định Số nguyên thô (Năng lượng thuần túy) cho động cơ đẩy:" },
            options: ["'70'", "70", "(70)", "Seventy"],
            correctAnswer: "70",
            explanation: {
                en: "Integers like 70 have no quotes. They represent numerical energy that the ship can process.",
                pl: "Liczby całkowite takie jak 70 nie mają cudzysłowów. Reprezentują energię numeryczną.",
                vi: "Số nguyên như 70 không có dấu ngoặc kép. Chúng đại diện cho năng lượng số mà tàu có thể xử lý."
            }
          },
          {
            id: "m2",
            type: "choice",
            question: { en: "Why does 50 + '20' cause a TypeError in the Kernel?", pl: "Dlaczego 50 + '20' powoduje TypeError w Jądrze?", vi: "Tại sao 50 + '20' gây ra TypeError trong Hệ thống?" },
            options: ["Incorrect variable name", "Adding Energy to a Label", "Missing semicolon", "Too much power"],
            correctAnswer: "Adding Energy to a Label",
            explanation: {
                en: "You cannot perform math on Strings (Labels), even if they look like numbers. '20' is a label, not energy.",
                pl: "Nie można wykonywać obliczeń na Stringach (Etykietach). '20' to etykieta, a nie energia.",
                vi: "Bạn không thể thực hiện phép toán trên Chuỗi. '20' là một nhãn dán, không phải năng lượng."
            }
          },
          {
            id: "m3",
            type: "assembly",
            question: { en: "Assemble: Calculate 'total' as 35 times 2", pl: "Złóż: Oblicz 'total' jako 35 razy 2", vi: "Lắp ráp: Tính 'total' bằng 35 nhân 2" },
            parts: ["total", "=", "35", "*", "2"],
            pool: ["total", "=", "35", "*", "2", "==", "70"]
          },
          {
            id: "m4",
            type: "assembly",
            question: { en: "Assemble: Calculate 'fuel' as 100 minus 30", pl: "Złóż: Oblicz 'fuel' jako 100 minus 30", vi: "Lắp ráp: Tính 'fuel' bằng 100 trừ 30" },
            parts: ["fuel", "=", "100", "-", "30"],
            pool: ["fuel", "=", "100", "-", "30", "70", "=="]
          },
          {
            id: "m5",
            type: "assembly",
            question: { en: "Assemble: Store 70 in 'power' without quotes", pl: "Złóż: Zapamiętaj 70 w 'power' bez cudzysłowów", vi: "Lắp ráp: Lưu 70 vào 'power' không dùng dấu ngoặc đơn" },
            parts: ["power", "=", "70"],
            pool: ["power", "=", "70", "'70'", "=="]
          }
        ]
      },
      project: {
        missionId: "PY-01-02-DEPLOY",
        title: { en: "Barrier Lockdown", pl: "Blokada Bariery", vi: "Khoá Chặn Rào Cản" },
        requirement: { 
          en: "Reach exactly 70 Energy to lock the barrier. Use the provided variables: base_power = 35 and multiplier = 2. Create total_energy.",
          pl: "Osiągnij dokładnie 70 Energii, aby zablokować barierę. Użyj zmiennych: base_power = 35 i multiplier = 2. Stwórz total_energy.",
          vi: "Đạt chính xác 70 Năng lượng để khóa rào chắn. Sử dụng các biến được cung cấp: base_power = 35 và hệ số nhân = 2. Tạo total_energy."
        },
        expectedCode: "base_power = 35\nmultiplier = 2\ntotal_energy = ...",
        successMessage: {
            en: "Phase-Claymore Charged. Barrier Locked.",
            pl: "Miecz Fazy Naładowany. Bariera Zablokowana.",
            vi: "Phase-Claymore đã nạp điện. Rào chắn đã khóa."
        },
        hints: {
          en: [
            "base_power * multiplier will give you the energy.",
            "Variables act as data containers—use their names!",
            "Ensure total_energy correctly calculates to 70."
          ],
          pl: [
            "base_power * multiplier da ci energię.",
            "Zmienne działają jak kontenery danych — używaj ich nazw!",
            "Upewnij się, że total_energy poprawnie oblicza się na 70."
          ],
          vi: [
            "base_power * multiplier sẽ cung cấp cho bạn năng lượng.",
            "Biến hoạt động như các thùng chứa dữ liệu—hãy sử dụng tên của chúng!",
            "Đảm bảo total_energy tính toán chính xác thành 70."
          ]
        }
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
      en: "Scanner Link: Data Input", 
      pl: "Łącze Skanera: Wejście danych", 
      vi: "Liên Kết Máy Quét: Nhập Dữ Liệu" 
    },
    description: {
      en: "Master the input() command to capture data from the outside world and store it in Memory Cells.",
      pl: "Opanuj polecenie input(), aby przechwytywać dane ze świata zewnętrznego i zapisywać je w Komórkach Pamięci.",
      vi: "Làm chủ lệnh input() để lấy dữ liệu từ thế giới bên ngoài và lưu trữ vào Ô Nhớ."
    },
    careerContext: {
      en: "Software engineers use input systems to receive user names, passwords, and search queries in every app.",
      pl: "Inżynierowie oprogramowania używają systemów wejściowych do odbierania nazw użytkowników, haseł i zapytań w każdej aplikacji.",
      vi: "Kỹ sư phần mềm sử dụng hệ thống đầu vào để nhận tên người dùng, mật khẩu và truy vấn tìm kiếm trong mọi ứng dụng."
    },
    objective: {
      en: "Synchronize memory cells with external sensor data using the input() scanner.",
      pl: "Zsynchronizuj komórki pamięci z danymi z czujników zewnętrznych za pomocą skanera input().",
      vi: "Đồng bộ hóa các ô nhớ với dữ liệu cảm biến bên ngoài bằng máy quét input()."
    },
    mastery: {
      discovery: {
        metaphorTitle: { 
          en: "THE SCANNER CLAW", 
          pl: "CHWYTAK SKANERA", 
          vi: "CÀNG QUÉT DỮ LIỆU" 
        },
        conceptDefinition: { 
          en: "Variables are like empty storage boxes (Memory Cells). The input() command is like a robotic scanner claw. It stops the program, waits for the user to provide data, then 'captures' that data and drops it into the variable box.", 
          pl: "Zmienne są jak puste pudełka (Komórki Pamięci). Polecenie input() jest jak robotyczny chwytak skanera. Zatrzymuje program, czeka na dane od użytkownika, a następnie 'przechwytuje' je i wrzuca do pudełka ze zmienną.", 
          vi: "Biến giống như những chiếc hộp rỗng (Ô Nhớ). Lệnh input() giống như một càng quét robot. Nó dừng chương trình, đợi người dùng cung cấp dữ liệu, sau đó 'bắt' lấy dữ liệu và thả vào hộp biến." 
        },
        careerIntel: {
          en: "UX Designers focus on how clear the input string is to help users provide the correct information.",
          pl: "Projektanci UX skupiają się na tym, jak jasny jest komunikat wejściowy, aby pomóc użytkownikom podać poprawne informacje.",
          vi: "Nhà thiết kế UX tập trung vào mức độ rõ ràng của chuỗi đầu vào để giúp người dùng cung cấp thông tin chính xác."
        },
        lessonPlan: {
          scanning: { 
            title: { en: "01. Initializing Link", pl: "01. Inicjalizacja Łącza", vi: "01. Khởi Tạo Liên Kết" },
            text: { 
              en: "To listen to the outside world, we use the input() command. It pauses the Kernel until the user hits 'Enter'.",
              pl: "Aby słuchać świata zewnętrznego, używamy polecenia input(). Zatrzymuje ono Kernel, dopó pair użytkownik naciśnie 'Enter'.",
              vi: "Để lắng nghe thế giới bên ngoài, chúng ta sử dụng lệnh input(). Nó tạm dừng Hệ thống cho đến khi người dùng nhấn 'Enter'."
            },
            codeSnippet: "user_name = input() # Waits for input"
          },
          prompts: {
             title: { en: "02. The Pulse Message", pl: "02. Komunikat Pulsu", vi: "02. Thông Điệp Xung" },
             text: { 
               en: "You can put a string inside the parentheses to tell the user what to scan. This is called a 'prompt'.",
               pl: "Możesz umieścić stringa w nawiasach, aby powiedzieć użytkownikowi, co ma zeskanować. To się nazywa 'prompt'.",
               vi: "Bạn có thể đặt một chuỗi vào trong dấu ngoặc đơn để cho người dùng biết cần quét gì. Đây gọi là 'lời nhắc'."
             },
             codeSnippet: "code = input('Enter access code: ')"
          },
          storage: {
             title: { en: "03. Memory Capture", pl: "03. Przechwytywanie Pamięci", vi: "03. Thu Thập Bộ Nhớ" },
             text: {
                en: "Whatever the user types is ALWAYS treated as a String by the Kernel. If they type 100, the scanner captures '100'.",
                pl: "Cokolwiek wpisze użytkownik, Kernel ZAWSZE traktuje to jako String. Jeśli wpiszą 100, skaner przechwyci '100'.",
                vi: "Bất cứ điều gì người dùng nhập vào LUÔN được Hệ thống coi là Chuỗi. Nếu họ nhập 100, máy quét sẽ thu được '100'."
             }
          }
        }
      },
      quiz: {
        challenge: { en: "Scanner Link Calibration", pl: "Kalibracja Łącza Skanera", vi: "Hiệu Chuẩn Liên Kết Máy Quét" },
        steps: [
          {
            id: "m1",
            type: "choice",
            question: { en: "Which command captures live data from the outside world?", pl: "Które polecenie przechwytuje dane na żywo ze świata zewnętrznego?", vi: "Lệnh nào thu thập dữ liệu trực tiếp từ thế giới bên ngoài?" },
            options: ["print()", "input()", "label", "scan()"],
            correctAnswer: "input()",
            explanation: {
                en: "The input() function pauses the program and waits for the user to provide data.",
                pl: "Funkcja input() zatrzymuje program i czeka, aż użytkownik poda dane.",
                vi: "Hàm input() tạm dừng chương trình và đợi người dùng cung cấp dữ liệu."
            }
          },
          {
            id: "m2",
            type: "choice",
            question: { en: "Observe: power = input(). What is 'power' in this sequence?", pl: "Spójrz: power = input(). Czym jest 'power' w tej sekwencji?", vi: "Quan sát: power = input(). 'power' là gì trong trình tự này?" },
            options: ["The Scanner", "The Memory Cell (Variable)", "The Prompt", "The Value"],
            correctAnswer: "The Memory Cell (Variable)",
            explanation: {
                en: "'power' is the variable name where the scanned data will be stored.",
                pl: "'power' to nazwa zmiennej, w której zostaną zapisane zeskanowane dane.",
                vi: "'power' là tên biến nơi dữ liệu đã quét sẽ được lưu trữ."
            }
          },
          {
            id: "m3",
            type: "assembly",
            question: { en: "Assemble: Capture user name into variable 'user_name'", pl: "Złóż: Przechwyć imię użytkownika do zmiennej 'user_name'", vi: "Lắp ráp: Thu thập tên người dùng vào biến 'user_name'" },
            parts: ["user_name", "=", "input", "(", "'Enter Name'", ")"],
            pool: ["user_name", "=", "input", "(", ")", "'Enter Name'", "print"]
          },
          {
            id: "m4",
            type: "assembly",
            question: { en: "Assemble: Scan threat level into variable 'threat'", pl: "Złóż: Zeskanuj poziom zagrożenia do zmiennej 'threat'", vi: "Lắp ráp: Quét mức độ đe dọa vào biến 'threat'" },
            parts: ["threat", "=", "input", "(", "'Scan Level'", ")"],
            pool: ["threat", "=", "input", "(", ")", "'Scan Level'", "sensor"]
          },
          {
            id: "m5",
            type: "choice",
            question: { en: "Why do we assign input() to a variable?", pl: "Dlaczego przypisujemy input() do zmiennej?", vi: "Tại sao chúng ta gán input() cho một biến?" },
            options: ["To slow down the program", "To store data for later use", "To make it pretty", "To delete the data"],
            correctAnswer: "To store data for later use",
            explanation: {
                en: "Without a variable, the scanned data is lost immediately after it is captured.",
                pl: "Bez zmiennej zeskanowane dane przepadają natychmiast po ich przechwyceniu.",
                vi: "Nếu không có biến, dữ liệu đã quét sẽ bị mất ngay sau khi thu thập."
            }
          }
        ]
      },
      project: {
        missionId: "PY-01-03-DEPLOY",
        title: { en: "Neural Data Capture", pl: "Przechwytywanie Danych Neuronowych", vi: "Thu Thập Dữ Liệu Thần Kinh" },
        requirement: { 
          en: "The external sensors are sending a code. Use input() to capture it and store it in the variable 'access_code'.",
          pl: "Czuły zewnętrzne wysyłają kod. Użyj input(), aby go przechwycić i zapisać w zmiennej 'access_code'.",
          vi: "Các cảm biến bên ngoài đang gửi một mã. Sử dụng input() để thu thập và lưu trữ nó vào biến 'access_code'."
        },
        expectedCode: "access_code = input()",
        successMessage: {
            en: "Neural Link Established. Access Code Captured.",
            pl: "Łącze neuronowe nawiązane. Kod dostępu przechwycony.",
            vi: "Liên kết thần kinh đã được thiết lập. Mã truy cập đã được ghi lại."
        },
        hints: {
          en: [
            "You only need one line for this protocol.",
            "variable_name = input() is the standard capture sequence.",
            "Make sure to use the exact variable name: access_code."
          ],
          pl: [
            "Potrzebujesz tylko jednej linii dla tego protokołu.",
            "nazwa_zmiennej = input() to standardowa sekwencja przechwytywania.",
            "Upewnij się, że używasz dokładnej nazwy zmiennej: access_code."
          ],
          vi: [
            "Bạn chỉ cần một dòng cho giao thức này.",
            "tên_biến = input() là trình tự thu thập tiêu chuẩn.",
            "Đảm bảo sử dụng chính xác tên biến: access_code."
          ]
        }
      }
    }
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
