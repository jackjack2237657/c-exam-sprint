window.C_EXAM_CONTENT = {
  examDate: "2027-01-18T09:00:00+08:00",
  lessons: [
    {
      id: "basics",
      order: "01",
      title: "C 程序长什么样",
      kicker: "零基础先懂程序结构",
      minutes: 8,
      level: "必拿分",
      goal: "能看懂一个 C 程序从哪里开始、怎样变成可执行文件，并会做进制转换。",
      concept: "C 程序像一份按步骤执行的说明书：先准备数据，再计算，最后输出。每个程序都从 main 函数开始执行。",
      points: [
        "源文件扩展名是 .c；经过编译生成目标文件 .obj（Windows）或 .o，再链接成 .exe。",
        "main 是程序入口；函数体用一对花括号包住，普通语句通常以分号结束。",
        "标识符只能由字母、数字、下划线组成，不能以数字开头，也不能使用关键字。",
        "二、八、十六进制互转：先抓 2 的幂；八进制每 3 位一组，十六进制每 4 位一组。"
      ],
      code: `#include <stdio.h>\n\nint main(void) {\n    int a = 3, b = 5;\n    printf("%d + %d = %d\\n", a, b, a + b);\n    return 0;\n}`,
      traps: [
        "C 语言区分大小写：Main、MAIN 与 main 不是同一个名字。",
        "预处理命令以 # 开头，末尾通常不加分号；花括号后面也不加分号。",
        "表达式语句和 return 语句末尾要有分号。"
      ],
      memory: "编译负责“翻译”，链接负责“拼装”。看到 .c → 编译 → .obj/.o → 链接 → .exe。",
      practiceTopic: "basics"
    },
    {
      id: "data",
      order: "02",
      title: "变量、类型与输入输出",
      kicker: "scanf / printf 是送分题",
      minutes: 12,
      level: "必拿分",
      goal: "会选数据类型，会读格式控制符，能看懂最常见的输入输出题。",
      concept: "变量就是一块有名字的存储空间；类型决定它占多大空间、能存什么、用什么格式读写。",
      points: [
        "int 存整数，float 存单精度小数，double 存双精度小数，char 存一个字符。",
        "printf 用 %d、%f、%c、%s 输出；scanf 读取变量时必须加 &（字符数组名除外）。",
        "float 输入用 %f；double 输入用 %lf，输出通常可用 %f。",
        "%5d 表示至少占 5 格并右对齐；%-5d 表示左对齐；%+d 会强制显示正负号。",
        "字符 'A' 存的是 ASCII 值 65，字符参与算术运算时使用它的编码值。"
      ],
      code: `#include <stdio.h>\n\nint main(void) {\n    int age;\n    double score;\n    char grade;\n    scanf("%d %lf %c", &age, &score, &grade);\n    printf("age=%d, score=%.1f, grade=%c\\n", age, score, grade);\n    return 0;\n}`,
      traps: [
        "scanf(\"%d\", age) 少了 &，会写错地址。",
        "%c 会读取空格或回车，连续输入字符时尤其要小心。",
        "float 一般约 4 字节，double 约 8 字节，char 占 1 字节；别把“有效位数”与“字节数”混淆。"
      ],
      memory: "读变量加 &，读字符串不加 &；整数 %d，小数 %f，单字符 %c，字符串 %s。",
      practiceTopic: "data"
    },
    {
      id: "operators",
      order: "03",
      title: "运算符与表达式",
      kicker: "优先级 + 自增 + 短路",
      minutes: 11,
      level: "高频",
      goal: "能按正确顺序拆开表达式，判断 ++、赋值、逻辑运算和类型转换的结果。",
      concept: "表达式题就是按优先级和结合性分步算；有 &&、|| 时还要先看会不会“短路”。",
      points: [
        "常见优先级从高到低：括号 / 下标 / 函数调用 → 单目 ! ~ ++ -- 强制转换 → 算术 → 关系 → 逻辑 → 条件 → 赋值 → 逗号。",
        "a++ 先用旧值再自增；++a 先自增再参与运算。",
        "&& 左边为假时，右边不再执行；|| 左边为真时，右边不再执行，这叫短路。",
        "关系表达式的结果只有 0 或 1；非零表示真，0 表示假。",
        "不同类型混合运算会转换；赋值时以左边类型为准，例如 int x = 3.8 最终存 3。"
      ],
      code: `int a = 3, b = 2, c;\nc = a++ * b;\n// 先算 3 * 2，c=6，然后 a 变成 4\n\nint x = 0;\nif (x != 0 && 10 / x > 1) { /* 右侧不会执行 */ }`,
      traps: [
        "不要写 0 <= x <= 9；它等价于 (0 <= x) <= 9，结果几乎总为真。应写 x >= 0 && x <= 9。",
        "a+++b 按最贪心规则拆成 a++ + b。",
        "赋值运算是右结合：a = b = 5 先做 b = 5，再做 a = b。"
      ],
      memory: "先找括号，再看单目，再算乘加减；遇到逻辑运算，先判断是否短路。",
      practiceTopic: "operators"
    },
    {
      id: "branch",
      order: "04",
      title: "选择结构：if 与 switch",
      kicker: "条件对了，路径才会走对",
      minutes: 10,
      level: "必拿分",
      goal: "会根据条件走分支，特别留意 switch 的穿透和 break。",
      concept: "if 负责判断一个条件；switch 适合拿离散整数或字符做多路选择。",
      points: [
        "if 的条件为 0 时走 else；任何非零值都按“真”处理。",
        "else 总是与离它最近的、尚未配对的 if 配对。",
        "switch(表达式) 的 case 后面必须是整型或字符型常量，不能是普通变量或浮点数。",
        "没有 break 时会继续执行下一个 case，叫 case 穿透。",
        "最后一个 default 可以没有，也无需一定放在末尾。"
      ],
      code: `int score;\nscanf("%d", &score);\nif (score >= 90) {\n    printf("A\\n");\n} else if (score >= 60) {\n    printf("Pass\\n");\n} else {\n    printf("Fail\\n");\n}`,
      traps: [
        "if (x = 0) 把 0 赋给 x，不是比较；比较应写 x == 0。",
        "case 1: case 2: 共用一个语句块时，只有最后才需要 break。",
        "不要用逗号把多个条件写成 if(a>0, b>0)，应使用 &&。"
      ],
      memory: "switch 找入口，break 踩刹车；没有刹车就一直往下穿透。",
      practiceTopic: "branch"
    },
    {
      id: "loop",
      order: "05",
      title: "循环结构",
      kicker: "会追踪每一轮变量",
      minutes: 12,
      level: "高频",
      goal: "能读懂 for / while / do-while 的执行次数、循环嵌套和 break / continue。",
      concept: "循环就是让同一段代码重复执行。做结果题时，别心算，画一张“轮次—变量”表。",
      points: [
        "for(初始化; 条件; 更新)：先初始化一次，再判断条件；条件为真执行循环体，最后更新。",
        "while 先判断再执行，可能一次都不执行。",
        "do-while 先执行一次再判断，至少执行一次。",
        "break 结束整个当前循环；continue 只跳过本轮剩余语句，直接进入下一轮更新与判断。",
        "嵌套循环中，内层循环每一轮都要完整走完。"
      ],
      code: `int i, sum = 0;\nfor (i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    sum += i;\n}\n// i=3 被跳过，sum = 1 + 2 + 4 + 5 = 12`,
      traps: [
        "for 循环体后面的分号会让循环体变空：for(i=0;i<3;i++);",
        "continue 不会结束循环，也不会跳过 for 的“更新”部分。",
        "while 中忘记改变条件变量可能死循环；考试题通常不会死循环，应检查是否算错。"
      ],
      memory: "for 三件套：起点、终点、步长；continue 只跳过本轮，break 直接下班。",
      practiceTopic: "loop"
    },
    {
      id: "array",
      order: "06",
      title: "数组与字符串",
      kicker: "下标、初始化和 \\0",
      minutes: 12,
      level: "高频",
      goal: "会算二维数组元素位置，会区分 strlen 与 sizeof，不踩越界和字符串结尾的坑。",
      concept: "数组是一排连续的同类型格子，下标从 0 开始。二维数组可以想成按行摆开的表格。",
      points: [
        "int a[5] 有 5 个元素：a[0] 到 a[4]，a[5] 已经越界。",
        "初始化 int a[5] = {1, 2}; 时，其余元素自动补 0；省略长度时由初始值个数决定长度。",
        "二维数组按行优先存放；int a[2][3] 的顺序是 a[0][0]…a[0][2]、a[1][0]…a[1][2]。",
        "字符串以 '\\0' 结束。char s[5] = \"abc\" 占 5 格，其中 4 格用于 a、b、c、\\0，另 1 格空着。",
        "sizeof 算整个对象占的字节数；strlen 从首字符数到第一个 '\\0'，不含 '\\0'。"
      ],
      code: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[] = "hello";\n    printf("sizeof=%zu, strlen=%zu\\n", sizeof(s), strlen(s));\n    // sizeof=6, strlen=5\n    return 0;\n}`,
      traps: [
        "字符数组初始化 char s[] = {'a','b'}; 不含字符串结束符，不能直接当字符串输出。",
        "赋值时字符串不能写 s = \"abc\"；初始化可以，之后修改要用 strcpy。",
        "数组名作为函数实参时传入的是首元素地址，函数里改元素会影响原数组。"
      ],
      memory: "下标从 0 数，长度看格子；字符串多带一个隐形结尾 \\0，sizeof 算它，strlen 不算它。",
      practiceTopic: "array"
    },
    {
      id: "function",
      order: "07",
      title: "函数、递归与变量作用域",
      kicker: "值传递是考试重点",
      minutes: 11,
      level: "高频",
      goal: "会写函数定义与调用，理解普通值传递为什么不能交换实参，会手算简单递归。",
      concept: "函数把一段功能封装起来，输入参数，经过计算，再返回结果。main 也可以调用其他函数。",
      points: [
        "函数必须先声明或定义，再调用；返回值类型、函数名、参数列表共同决定调用方式。",
        "普通变量做参数是值传递：函数拿到的是副本，修改形参不影响实参。",
        "数组做参数时，实际传递的是首元素地址；形参 int a[] 与 int *a 在函数参数中等价。",
        "函数只能返回一个值；想带回多个结果，可用指针参数。",
        "局部变量只在所在代码块内有效；static 局部变量只初始化一次，函数返回后值仍保留。"
      ],
      code: `void swap_wrong(int a, int b) {\n    int t = a; a = b; b = t; // 只交换副本\n}\nvoid swap_right(int *a, int *b) {\n    int t = *a; *a = *b; *b = t;\n}\n// 调用：swap_right(&x, &y);`,
      traps: [
        "写 swap(x, y) 不会交换 main 中的 x、y；必须传地址。",
        "函数声明末尾有分号，函数定义末尾没有分号。",
        "递归一定要有终止条件，否则会无限调用。"
      ],
      memory: "普通参数各玩各的，传指针才会改到原变量；递归抓“出口 + 缩小规模”。",
      practiceTopic: "function"
    },
    {
      id: "pointer",
      order: "08",
      title: "指针：地址就是门牌号",
      kicker: "最拉分，也最有套路",
      minutes: 14,
      level: "拉分",
      goal: "分清 p、*p、&p，会做指针偏移，知道数组名与指针的关系，会通过指针改值。",
      concept: "指针变量存的是地址。把变量想成房间，&x 是房间门牌号，指针 p 负责记门牌号，*p 是按门牌号找到房间里的值。",
      points: [
        "int *p = &x; 中 p 存 x 的地址，*p 就是 x 本身。",
        "p + 1 不是地址数值简单加 1，而是向后移动一个“p 所指向类型”的大小；int 指针通常移动 4 字节。",
        "若 p 指向 a[0]，则 *(p+i) 等价于 a[i]，p[i] 也等价于 a[i]。",
        "*p++ 等价于 *(p++)：先取 *p，再让 p 后移；(*p)++ 是把 p 指向的内容加 1。",
        "动态内存由 malloc / calloc 申请，用完 free；free 后不要再访问原空间。"
      ],
      code: `int a[3] = {10, 20, 30};\nint *p = a;       // a 相当于 &a[0]\nprintf("%d\\n", *p);       // 10\nprintf("%d\\n", *(p + 2)); // 30\n*p = 99;           // a[0] 变成 99`,
      traps: [
        "定义 int *p; 后还没指向有效空间，就写 *p=5 是危险的野指针访问。",
        "二维数组名 a 与 a[0] 数值相同但类型不同；a+1 跨过一整行，a[0]+1 只跨一个元素。",
        "字符串指针 char *s = \"abc\"; 不能随意改内容，字符数组 char s[] = \"abc\"; 才可以修改。"
      ],
      memory: "p 是门牌号，*p 是房间里的人；& 取地址，* 解地址；偏移 p+i 按元素跳。",
      practiceTopic: "pointer"
    },
    {
      id: "custom",
      order: "09",
      title: "结构体、共用体与枚举",
      kicker: "把不同数据装进一个整体",
      minutes: 10,
      level: "高频",
      goal: "会用 . 和 -> 访问成员，理解结构体与共用体的内存区别及枚举默认值。",
      concept: "结构体把多个相关变量打包；每个成员各有自己的空间。共用体让多个成员共用同一段空间。",
      points: [
        "结构体变量用成员运算符 s.name；结构体指针用箭头 p->name，等价于 (*p).name。",
        "结构体大小至少是各成员大小之和，还会受内存对齐影响。",
        "共用体所有成员从同一地址开始，大小通常等于最大成员的大小；同一时刻只有一个成员有意义。",
        "枚举值默认从 0 开始依次加 1；可手动指定某个值，后续未指定的继续加 1。",
        "typedef 可以给已有类型起别名，让 struct 类型名写起来更短。"
      ],
      code: `struct Student {\n    char name[20];\n    int age;\n};\nstruct Student s = {"Xiao Ming", 18};\nstruct Student *p = &s;\nprintf("%s %d\\n", p->name, p->age);`,
      traps: [
        "结构体指针访问成员要用 p->age 或 (*p).age，不能写 *p.age。",
        "共用体修改一个成员可能改变另一个成员看到的字节，不能当作同时保存所有成员。",
        "枚举常量是整数，不是字符串；它们不是变量，不能自增赋值。"
      ],
      memory: "结构体是“并排各有房间”，共用体是“同一房间轮流用”；点号配变量，箭头配指针。",
      practiceTopic: "custom"
    },
    {
      id: "bit",
      order: "10",
      title: "位运算",
      kicker: "按二进制每一位来算",
      minutes: 9,
      level: "高频",
      goal: "掌握 &、|、^、~ 和左右移，会做清零、置 1、翻转、取位四类题。",
      concept: "位运算先把整数展开成二进制，再对对应位逐位操作，不涉及进位。",
      points: [
        "& 按位与：两位都为 1 才得 1，常用于清零或取某一位。",
        "| 按位或：有一个为 1 就为 1，常用于把某位置 1。",
        "^ 按位异或：相同为 0、不同为 1；x ^ x = 0，x ^ 0 = x。",
        "~ 按位取反；左移 x << n 通常相当于乘 2^n，右移相当于除 2^n 并取整。",
        "有符号负数右移通常补符号位；无符号数右移补 0。题目若强调 unsigned，先按无符号分析。"
      ],
      code: `unsigned char x = 0b01011010;\nx & 0x0F;   // 取低 4 位\nx | 0x01;   // 最低位置 1\nx ^ 0xFF;   // 低 8 位全部翻转\n(x >> 2) & 1; // 取从右往左第 3 位`,
      traps: [
        "别把逻辑运算 && / || 与按位运算 & / | 混用。",
        "位运算优先级低于算术运算，不确定就加括号。",
        "short、char 可能是带符号类型，右移时最高位为 1 会补 1。"
      ],
      memory: "与：有 0 就 0；或：有 1 就 1；异或：不同才 1；左移补 0，右移看符号。",
      practiceTopic: "bit"
    },
    {
      id: "macro",
      order: "11",
      title: "预处理与宏",
      kicker: "原样替换，不先算参数",
      minutes: 8,
      level: "高频",
      goal: "会展开无参/带参宏，知道 #include 与条件编译的作用。",
      concept: "预处理发生在编译之前。#define 不是计算函数，而是文本替换；替换完成后再按 C 的优先级计算。",
      points: [
        "#define N 10 是宏常量，N 不是变量，不能写 N++。",
        "带参宏 #define SQR(x) ((x)*(x)) 在调用处直接替换文本，没有参数求值和类型检查。",
        "写带参宏时，参数和整个表达式都应加括号，避免优先级陷阱。",
        "#include <stdio.h> 将头文件内容插入当前位置；尖括号通常查系统目录，双引号先查当前项目。",
        "#ifdef / #ifndef / #endif 用于条件编译，常用于防止头文件重复包含。"
      ],
      code: `#define N 2\n#define Y(n) ((N + 1) * n)\n\n// 2 * (N + Y(N))\n// = 2 * (2 + ((2 + 1) * 2))\n// = 2 * (2 + 6) = 16\n\n#define BAD(x) x * x\n// BAD(2 + 3) => 2 + 3 * 2 + 3 = 11`,
      traps: [
        "宏替换只换文本，不会先算出参数的值。",
        "#define 行末不要随便加分号，否则分号会被一起替换。",
        "宏名通常用大写字母；宏没有地址，也不能递归调用。"
      ],
      memory: "宏就是查找替换；先替换，后计算；想安全就把每个参数和整体都括起来。",
      practiceTopic: "macro"
    },
    {
      id: "file",
      order: "12",
      title: "文件操作",
      kicker: "打开、读写、关闭三步走",
      minutes: 8,
      level: "必拿分",
      goal: "认识 FILE 指针，分清文本/二进制模式，会看 fopen 返回值和 EOF。",
      concept: "C 程序通过 FILE * 指针操作文件。标准流程是 fopen 打开、读写函数处理、fclose 关闭。",
      points: [
        "FILE *fp = fopen(\"data.txt\", \"r\"); 打开失败返回 NULL，使用前应检查。",
        "\"r\" 只读文本，\"w\" 写文本并清空原内容，\"a\" 追加，\"r+\" 可读可写。",
        "加上 b 表示二进制模式，如 \"rb\"、\"wb\"；读写函数仍按字节/记录处理。",
        "fgetc/fputc 读写单个字符；fgets/fputs 读写字符串；fscanf/fprintf 格式化读写。",
        "fread/fwrite 适合二进制数据块；fclose(fp) 关闭文件并把缓冲区内容写回。"
      ],
      code: `#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen("data.txt", "w");\n    if (fp == NULL) return 1;\n    fprintf(fp, "%d\\n", 42);\n    fclose(fp);\n    return 0;\n}`,
      traps: [
        "fopen(\"x\", \"w\") 会清空已有文件，考试常问“原内容是否保留”。",
        "读到文件末尾时 fgetc 返回 EOF；EOF 是一个负的整数常量，不是文件里的字符。",
        "文件用完必须 fclose；对 NULL 指针进行读写会导致运行错误。"
      ],
      memory: "文件三步：fopen 拿指针 → 读/写 → fclose 收尾；失败认准 NULL，读到头认准 EOF。",
      practiceTopic: "file"
    }
  ],

  questionTypes: [
    {
      id: "mcq",
      badge: "50 分",
      title: "选择题 · 25 题",
      time: "建议 25–30 分钟",
      summary: "覆盖最广，但每题只有 2 分。先拿稳进制、类型、输入输出、优先级、数组和指针，再处理复杂代码题。",
      steps: [
        "先看问“正确”还是“不正确”，圈出否定词。",
        "代码题从入口 main 开始，按语句顺序写下变量值。",
        "选项里有“总是、必须、任何”等绝对词时提高警惕。",
        "不会的题先标记跳过，绝不在单选题上卡超过 2 分钟。"
      ],
      sample: "int a = 3, b = 2; printf(\"%d\", a++ * b); 输出 6，而不是 8。"
    },
    {
      id: "output",
      badge: "24 分",
      title: "运行结果分析 · 8 题",
      time: "建议 25–30 分钟",
      summary: "每题 3 分，关键是过程正确。先确定初始值，再逐轮更新，最后严格按 printf 的格式写结果。",
      steps: [
        "先抄下所有变量初值，别把变量留在脑子里。",
        "遇到循环画“轮次 / i / j / x / 条件”表。",
        "注意 ++、短路、continue、break、switch 穿透。",
        "输出题连空格、逗号、大小写和前缀都必须一致。"
      ],
      sample: "for(i=0;i<2;i++) 执行 2 轮；i 的值依次为 0、1，退出时为 2。"
    },
    {
      id: "complete",
      badge: "16 分",
      title: "程序分析补全 · 4 题 8 空",
      time: "建议 15–20 分钟",
      summary: "每空 2 分。先读题目功能，再看变量声明、循环边界、函数参数和返回类型，空格通常填一行核心表达式、参数或初始化。",
      steps: [
        "先读题目功能，再通读代码，最后看空。",
        "空在变量声明处：补类型和变量名，确保后文已在使用。",
        "空在循环体：优先想累加、比较、更新下标。",
        "空在函数参数或调用处：对照声明和 return 语句反推。"
      ],
      sample: "求最大值：max = b[0]; 循环中 if (b[i] > max) max = b[i];"
    },
    {
      id: "coding",
      badge: "10 分",
      title: "程序设计 · 1 题",
      time: "建议 15–20 分钟",
      summary: "基础难度，重在完整。先写对框架、输入、核心循环、输出和 return 0，哪怕核心逻辑有瑕疵也能拿到结构分。",
      steps: [
        "用注释列出：输入什么 → 怎么判断/计算 → 输出什么。",
        "先保证程序框架正确：#include、main、变量、scanf、printf、return。",
        "核心逻辑优先用 for + if，写完检查边界和分号。",
        "最后核对输出文字、大小写、空格与换行，别漏变量初始化。"
      ],
      sample: "素数判断：m < 2 不是素数；从 i=2 试到 i*i <= m，找到因子即可 break。"
    }
  ],

  papers: [
    {
      id: "new-mock",
      badge: "最新结构",
      title: "2027 期末全真模考",
      subtitle: "严格按老师最新通知：25 道选择 + 8 道结果分析 + 4 道补全（8 空）+ 1 道程序设计。",
      duration: 120,
      sections: [
        {
          id: "mcq",
          title: "一、选择题",
          rule: "共 25 题，每题 2 分，共 50 分。",
          kind: "mcq",
          points: 2,
          questions: [
            {
              id: "m1",
              stem: "十进制数 10 转换成八进制数是（ ）。",
              options: ["11", "12", "13", "14"],
              answer: "B",
              explanation: "10 = 1×8 + 2，所以十进制 10 对应八进制 12。"
            },
            {
              id: "m2",
              stem: "有以下定义：int a,b; float x; 则正确的赋值语句是（ ）。",
              options: ["a=1,b=2", "b++;", "a=b=5;", "b=int(x);"],
              answer: "C",
              explanation: "a=b=5; 是合法赋值表达式语句；A 缺少分号，B 中 b 未初始化，D 的强制转换写法错误。"
            },
            {
              id: "m3",
              stem: "以下哪种类型的变量适合存储较大的非负整数？（ ）",
              options: ["int", "long", "unsigned long", "short"],
              answer: "C",
              explanation: "unsigned long 是无符号长整型，可表示的非负整数范围最大。"
            },
            {
              id: "m4",
              stem: "输入数据 12345M678 后，执行 scanf(\"%3d%f\",&x,&y);，x 的值是（ ）。",
              options: ["12345", "123", "45", "345"],
              answer: "B",
              explanation: "%3d 限制最多读取 3 位十进制数字，所以只把 123 写入 x。"
            },
            {
              id: "m5",
              stem: "输入 2 后，switch 中从 case 2 执行 b-=2; 并立即 break，最终输出是（ ）。",
              options: ["a=2,b=1", "a=2,b=-2", "a=2,b=-4", "a=2,b=-10"],
              answer: "B",
              explanation: "b 初值为 0，case 2 执行 b=b-2 后遇到 break，直接结束 switch。"
            },
            {
              id: "m6",
              stem: "判断 char 型变量 ch 是否为数字的正确表达式是（ ）。",
              options: ["'0'<=ch<='9'", "(ch>'0')&&(ch<'9')", "(ch>='0')&&(ch<='9')", "(ch>='0')||(ch<='9')"],
              answer: "C",
              explanation: "必须同时满足 ch 不小于 '0' 且不大于 '9'；A 是连续关系运算，B 漏掉边界，D 恒为真。"
            },
            {
              id: "m7",
              stem: "i=1,sum=0；do { i=i+2; sum=sum+i; } while(i!=n); 若最后输出 8，则输入的 n 为（ ）。",
              options: ["1", "3", "5", "7"],
              answer: "C",
              explanation: "i 依次变为 3、5。i=3 时 sum=3，i=5 时 sum=8，此时 i==n 退出，所以 n=5。"
            },
            {
              id: "m8",
              stem: "执行 for(a=10,b=1;a>b;b++){ b+=2; a-=2; } 后 a 和 b 的值是（ ）。",
              options: ["10,1", "10,11", "8,4", "6,7"],
              answer: "D",
              explanation: "每轮 b 先加 3（循环体内 +2、更新 +1），a 减 2。两轮后 a=6、b=7，条件 6>7 不成立。"
            },
            {
              id: "m9",
              stem: "以下哪个运算符的优先级最高？（ ）",
              options: ["=", ",", "? :", "!"],
              answer: "D",
              explanation: "单目逻辑非 ! 的优先级高于条件运算符、赋值运算符和逗号运算符。"
            },
            {
              id: "m10",
              stem: "unsigned char a=5,b; a=a&3; b=a|8; 输出 a,b 的结果是（ ）。",
              options: ["5,8", "3,11", "1,9", "0,8"],
              answer: "C",
              explanation: "5 的二进制是 0101，与 0011 按位与得 0001；再与 1000 按位或得 1001，即 1,9。"
            },
            {
              id: "m11",
              stem: "int x[3][3]={1,2,3,4,5,6,7,8,9}; 执行 for(i=0;i<3;i++) printf(\"%d\",x[i][2-i]); 输出（ ）。",
              options: ["159", "147", "357", "369"],
              answer: "C",
              explanation: "依次取 x[0][2]、x[1][1]、x[2][0]，即 3、5、7。"
            },
            {
              id: "m12",
              stem: "下面关于数组名的描述不正确的是（ ）。",
              options: ["一维数组名是该数组的首地址", "一维数组名是首元素的地址", "二维数组名是该二维数组的首地址", "二维数组名是首个元素的地址，而不是首行地址"],
              answer: "D",
              explanation: "二维数组名 a 的类型是“含若干元素的一维数组指针”，a+1 跨过一整行，不是普通首元素指针。"
            },
            {
              id: "m13",
              stem: "函数定义为 double av(int a[],int b)，要对数组 x 的 10 个元素求平均值，正确调用是（ ）。",
              options: ["double av(int a[2],int b);", "av(int x[10],10);", "av(x[10],10);", "av(x,10);"],
              answer: "D",
              explanation: "数组名 x 作为实参时传递首地址，长度 10 作为第二个实参。"
            },
            {
              id: "m14",
              stem: "以下变量定义及赋值语句中，不正确的是（ ）。",
              options: ["int a,b;", "double a=2.3,b=0.5;", "long 8aa=2;", "float abc;"],
              answer: "C",
              explanation: "标识符不能以数字开头，因此 8aa 不是合法变量名。"
            },
            {
              id: "m15",
              stem: "已有 #define N 5，以下语句不正确的是（ ）。",
              options: ["int a[N];", "int a[N+2];", "N++;", "int a=N;"],
              answer: "C",
              explanation: "N 是宏替换文本，不是变量，不能执行自增。"
            },
            {
              id: "m16",
              stem: "int a[2][3]={1,2,3,4,5,6}; int *ptr=&a[0][0]; 则 (*ptr)*(*(ptr+2))*(*(ptr+4)) 的值为（ ）。",
              options: ["15", "48", "24", "60"],
              answer: "A",
              explanation: "二维数组元素连续存放，对应取到 a[0][0]=1、a[0][2]=3、a[1][1]=5，乘积为 15。"
            },
            {
              id: "m17",
              stem: "int a=3; double b=2; char c[5]={'1'}; 对 int fun(int *x); 的正确调用语句是（ ）。",
              options: ["fun(&a);", "fun(&b);", "fun(&c);", "fun(c);"],
              answer: "A",
              explanation: "形参是 int *，应传 int 变量的地址 &a。"
            },
            {
              id: "m18",
              stem: "以下关于枚举类型定义说法错误的是（ ）。",
              options: ["共用体定义或声明的关键字是 union", "枚举常量的值是字符串", "枚举常量排列顺序与其整数值大小相关", "枚举常量的值可在定义时指定"],
              answer: "B",
              explanation: "枚举常量本质上是有名字的整数常量，不是字符串。"
            },
            {
              id: "m19",
              stem: "以下关于共用体的说法不正确的是（ ）。",
              options: ["定义关键字是 union", "所有成员共用同一段内存", "变量大小通常等于最大成员的大小", "共用体成员与结构体成员的存储特性和用法完全相同"],
              answer: "D",
              explanation: "结构体成员各有独立空间；共用体成员共享空间，同一时刻通常只使用其中一个。"
            },
            {
              id: "m20",
              stem: "以下关于文件的说法不正确的是（ ）。",
              options: ["文本文件与二进制文件使用相同的打开关闭函数，读写都以字节为基本单位", "文本文件以字符的 ASCII 码形式存储", "二进制文件存储格式与内存格式对应", "C 程序通过文件指针间接操作文件"],
              answer: "A",
              explanation: "打开关闭函数确实相同，但文本模式与二进制模式的数据表示和读写处理并不完全等同，不能说所有读写都只是同一种字节处理。"
            },
            {
              id: "m21",
              stem: "执行 char ch='A'; printf(\"%c\", ch+2); 后输出（ ）。",
              options: ["A2", "65", "C", "67"],
              answer: "C",
              explanation: "'A' 的 ASCII 值为 65，加 2 得 67；用 %c 按字符输出得到 'C'。"
            },
            {
              id: "m22",
              stem: "int a[5]={1,2,3}; 则 sizeof(a)/sizeof(a[0]) 的值是（ ）。",
              options: ["2", "3", "5", "20"],
              answer: "C",
              explanation: "显式长度是 5，未给出的 a[3]、a[4] 自动补 0；数组总大小除以单个 int 大小等于元素个数 5。"
            },
            {
              id: "m23",
              stem: "int x=5; int *p=&x; *p=8; 则 x 的值是（ ）。",
              options: ["0", "5", "8", "地址值"],
              answer: "C",
              explanation: "p 指向 x，*p=8 等价于把 8 写入 x。"
            },
            {
              id: "m24",
              stem: "若有 #define SQR(x) x*x，则 SQR(2+3) 展开后的计算结果为（ ）。",
              options: ["11", "13", "25", "表达式无意义"],
              answer: "A",
              explanation: "宏只做文本替换：2+3*2+3 = 11，而不是先算 (2+3) 再平方。"
            },
            {
              id: "m25",
              stem: "若要以只读方式打开文本文件 data.txt，正确的语句是（ ）。",
              options: ["FILE *fp=fopen(\"data.txt\",\"r\");", "FILE fp=fopen(\"data.txt\",\"r\");", "FILE *fp=open(\"data.txt\",\"r\");", "FILE *fp=fopen(\"data.txt\",\"w\");"],
              answer: "A",
              explanation: "文件指针类型是 FILE *，文本只读模式是 \"r\"。"
            }
          ]
        },
        {
          id: "output",
          title: "二、程序运行结果分析",
          rule: "共 8 题，每题 3 分，共 24 分。",
          kind: "text",
          points: 3,
          questions: [
            {
              id: "mo1",
              stem: "已有 int a=90; 执行 printf(\"%+4d\",a); 后屏幕输出是什么？",
              code: `int a=90;\nprintf("%+4d",a);`,
              answer: [" +90", "+90", "␠+90"],
              displayAnswer: "␠+90（开头有 1 个空格，然后是 +90）",
              explanation: "%+4d 要求显示正号且总宽度至少为 4；+90 只有 3 个可见字符，因此左侧补 1 个空格。"
            },
            {
              id: "mo2",
              stem: "输入数字 1,-3 并回车后，程序输出是什么？",
              code: `int a=0,b=0;\nscanf("%d,%d",&a,&b);\nif(a+b>0 && (a++-b)<0) b=a+b;\nprintf("%d,%d",a,b);`,
              answer: ["1,-3"],
              explanation: "a+b=-2，第一个逻辑条件已经为假；&& 短路，a++ 不会执行，b 也不变，输出 1,-3。"
            },
            {
              id: "mo3",
              stem: "下面程序的输出结果是什么？",
              code: `int i,j,x=0;\nfor(i=0;i<2;i++) {\n  x++;\n  for(j=0;j<=3;j++) {\n    if(j%2) continue;\n    x++;\n  }\n  x++;\n}`,
              outputLine: "printf(\"x=%d\",x);",
              answer: ["x=8"],
              explanation: "外层执行 2 轮；内层 j=0、2 时 x 自增，每轮共 +2，跳过 j=1、3；加上外层开头与结尾各 +1，所以每轮 +4，最终 x=8。"
            },
            {
              id: "mo4",
              stem: "下面程序的输出结果是什么？",
              code: `double a[3][3]={1,2,3,4,5,6,7,8,9};\nint m=0,i=0,j=0;\nwhile(i<3) {\n  j=0;\n  while(j<3) {\n    if(i==j) m+=a[i][j];\n    j++;\n  }\n  i++;\n}\nprintf("m=%d",m);`,
              answer: ["m=15"],
              explanation: "只有当 i==j 时累加，即主对角线 a[0][0]+a[1][1]+a[2][2]=1+5+9=15。"
            },
            {
              id: "mo5",
              stem: "下面程序的输出是什么？",
              code: `void swap(int a,int b) {\n  int t;\n  if(a>b) t=a,a=b,b=t;\n}\nint main(void) {\n  int x=15,y=12,z=20;\n  if(x>y) swap(x,y);\n  if(x>z) swap(x,z);\n  if(y>z) swap(y,z);\n  printf("%d,%d,%d",x,y,z);\n}`,
              answer: ["15,12,20"],
              explanation: "swap 使用普通值传递，函数内交换的只是副本，main 中 x、y、z 始终没有改变。"
            },
            {
              id: "mo6",
              stem: "若有 #define N 2 和 #define Y(n) ((N+1)*n)，表达式 2*(N+Y(N)) 的值是多少？",
              answer: ["16"],
              explanation: "展开为 2*(2+((2+1)*2)) = 2*(2+6) = 16。"
            },
            {
              id: "mo7",
              stem: "程序运行后屏幕输出什么？",
              code: `char a[3][10]={"hfd","et43","gjhfh"};\n// fun 中：char *p[3]={a[0],a[1],a[2]};\n// for(i=0;i<2;i++) strcpy(p[i],p[i+1]);\n// main 中：printf("%s",a[2]);`,
              answer: ["gjhfh"],
              explanation: "p[0]←p[1]、p[1]←p[2]，但 a[2] 没有被覆盖，仍为 gjhfh。"
            },
            {
              id: "mo8",
              stem: "下面程序输出什么？",
              code: `struct str1 { char c[5]; char *s; };\nstruct str2 { struct str1 sr; int d; } s2={"LPQ","RST",3245};\nprintf("%c,%d", s2.sr.c[2], s2.d+1);`,
              answer: ["Q,3246"],
              explanation: "s2.sr.c 是字符串 \"LPQ\"，下标 2 为字符 Q；d+1=3246。"
            }
          ]
        },
        {
          id: "complete",
          title: "三、程序分析补全",
          rule: "共 4 题，每题 2 空，每空 2 分，共 16 分。",
          kind: "blanks",
          points: 2,
          questions: [
            {
              id: "mc1",
              stem: "输入 2 名学生的 5 门成绩，分别统计每名学生的平均成绩。补全变量声明与累加语句。",
              code: `#include <stdio.h>\nint main() {\n    __________ (1) __________;\n    float g, sum=0, ave;\n    for(i=1;i<=2;i++) {\n        sum=ave=0;\n        for(j=1;j<=5;j++) {\n            scanf("%f",&g);\n            __________ (2) __________;\n        }\n        ave=sum/5;\n        printf("%d %f\\n",i,ave);\n    }\n    return 0;\n}`,
              blanks: [
                { label: "(1)", answer: ["int i,j", "int i, j"], display: "int i,j" },
                { label: "(2)", answer: ["sum += g", "sum=sum+g", "sum = sum + g"], display: "sum += g" }
              ],
              explanation: "循环使用了 i、j，所以先声明 int i,j；每读取一个成绩，就把它累加到 sum。"
            },
            {
              id: "mc2",
              stem: "找出数组 b 中最大的元素。补全初始化与比较条件。",
              code: `int b[5]={6,5,7,8,4},i,max;\nmax=__________ (3) __________;\nfor(i=1;i<5;i++) {\n    if(__________ (4) __________) max=b[i];\n}\nprintf("最大值为：%d\\n",max);`,
              blanks: [
                { label: "(3)", answer: ["b[0]"], display: "b[0]" },
                { label: "(4)", answer: ["b[i] > max", "b[i]>max", "max < b[i]", "max<b[i]"], display: "b[i] > max" }
              ],
              explanation: "最大值先设为第一个元素 b[0]；后续元素若比当前 max 更大，就更新 max。"
            },
            {
              id: "mc3",
              stem: "求圆面积，函数通过形参 qr 接收半径并返回面积。补全形参名与调用。",
              code: `#include <stdio.h>\ndouble fun(float __________ (5) __________) {\n    return 3.14159*qr*qr;\n}\nint main() {\n    float y;\n    scanf("%f",&y);\n    printf("s=%f\\n", __________ (6) __________);\n    return 0;\n}`,
              blanks: [
                { label: "(5)", answer: ["qr"], display: "qr" },
                { label: "(6)", answer: ["fun(y)"], display: "fun(y)" }
              ],
              explanation: "return 中使用了 qr，因此形参名是 qr；把变量 y 传给 fun，得到返回值用于输出。"
            },
            {
              id: "mc4",
              stem: "把 str1 中下标为偶数的字符复制到 str2。补全指针初始化与下标更新。",
              code: `char str1[80],str2[80];\nchar *p1=str1,*p2=__________ (7) __________;\nint i=0;\nscanf("%s",str1);\nwhile(*(p1+i)!='\\0') {\n    *p2++=*(str1+i);\n    __________ (8) __________;\n}\n*p2='\\0';\nprintf("%s",str2);`,
              blanks: [
                { label: "(7)", answer: ["str2"], display: "str2" },
                { label: "(8)", answer: ["i += 2", "i+=2", "i = i + 2", "i=i+2"], display: "i += 2" }
              ],
              explanation: "p2 应指向结果数组 str2；每次取样后下标增加 2，正好访问偶数下标。"
            }
          ]
        },
        {
          id: "coding",
          title: "四、程序设计",
          rule: "共 1 题，基础难度，共 10 分。",
          kind: "coding",
          points: 10,
          questions: [
            {
              id: "mcode1",
              stem: "从键盘输入一个十进制整数 m，判断 m 是否为素数。如果是素数，输出“m is a prime number”，否则输出“m is not a prime number”，然后换行。",
              hint: "只需试除到 i*i<=m；注意 m<2 不是素数。",
              reference: `#include <stdio.h>\n\nint main(void) {\n    int m, i, is_prime = 1;\n    scanf("%d", &m);\n\n    if (m < 2) {\n        is_prime = 0;\n    } else {\n        for (i = 2; i * i <= m; i++) {\n            if (m % i == 0) {\n                is_prime = 0;\n                break;\n            }\n        }\n    }\n\n    if (is_prime)\n        printf("%d is a prime number\\n", m);\n    else\n        printf("%d is not a prime number\\n", m);\n\n    return 0;\n}`,
              rubric: [
                "有 #include、main 与 return 0",
                "正确读入 m，并处理 m<2 或 i=2 起点等边界",
                "能用循环与 m%i 判断因子，找到后 break",
                "输出文字、%d 与换行完全符合要求"
              ]
            }
          ]
        }
      ]
    },
    {
      id: "past-paper",
      badge: "老师原卷",
      title: "上次期末真题 A 卷",
      subtitle: "保留原卷结构：20 道选择 + 8 道结果分析 + 4 道补全 + 2 道程序设计，适合了解老师出题风格。",
      duration: 120,
      sections: [
        {
          id: "past-mcq",
          title: "一、选择题",
          rule: "原卷共 20 题，每题 2 分，共 40 分。",
          kind: "mcq",
          points: 2,
          questions: [
            { id: "p1", stem: "十进制数 10 转换成八进制数是（ ）。", options: ["11", "12", "13", "14"], answer: "B", explanation: "10=1×8+2，因此为八进制 12。" },
            { id: "p2", stem: "有以下定义：int a,b; float x; 则正确的赋值语句是（ ）。", options: ["a=1,b=2", "b++;", "a=b=5;", "b=int(x);"], answer: "C", explanation: "a=b=5; 是合法赋值语句；D 的强制转换书写不合法。" },
            { id: "p3", stem: "以下哪种类型的变量适合存储较大的非负整数？（ ）", options: ["int", "long", "unsigned long", "short"], answer: "C", explanation: "unsigned long 为无符号长整型，非负范围最大。" },
            { id: "p4", stem: "输入数据 12345M678 后，scanf(\"%3d%f\",&x,&y); 中 x 的值是（ ）。", options: ["12345", "123", "45", "345"], answer: "B", explanation: "%3d 最多读取 3 位，所以读到 123。" },
            { id: "p5", stem: "输入 2 后，执行含 case 2:b-=2;break; 的 switch，屏幕输出是（ ）。", options: ["a=2,b=1", "a=2,b=-2", "a=2,b=-4", "a=2,b=-10"], answer: "B", explanation: "b 从 0 减 2 得 -2，break 结束 switch。" },
            { id: "p6", stem: "判断 char 型变量 ch 是否为数字的表达式是（ ）。", options: ["'0'<=ch<='9'", "(ch>'0')&&(ch<'9')", "(ch>='0')&&(ch<='9')", "(ch>='0')||(ch<='9')"], answer: "C", explanation: "两个边界都要包含，中间用逻辑与连接。" },
            { id: "p7", stem: "i=1,sum=0；do{i=i+2;sum=sum+i;}while(i!=n); 若输出 8，则 n 为（ ）。", options: ["1", "3", "5", "7"], answer: "C", explanation: "i 依次为 3、5；i=5 时 sum=8 且条件终止。" },
            { id: "p8", stem: "执行 for(a=10,b=1;a>b;b++){b+=2;a-=2;} 后 a 和 b 的值是（ ）。", options: ["10,1", "10,11", "8,4", "6,7"], answer: "D", explanation: "每轮 a 减 2、b 增 3，两轮后为 6,7。" },
            { id: "p9", stem: "以下哪个运算符优先级最高？（ ）", options: ["=", ",", "? :", "!"], answer: "D", explanation: "单目逻辑非 ! 的优先级高于其余三者。" },
            { id: "p10", stem: "unsigned char a=5,b; a=a&3; b=a|8; 输出（ ）。", options: ["5,8", "3,11", "1,9", "0,8"], answer: "C", explanation: "5&3=1，1|8=9。" },
            { id: "p11", stem: "int x[3][3]={1,2,3,4,5,6,7,8,9}; 输出 x[i][2-i] 的结果是（ ）。", options: ["159", "147", "357", "369"], answer: "C", explanation: "依次取 3、5、7。" },
            { id: "p12", stem: "下面关于数组名的描述不正确的是（ ）。", options: ["一维数组名是该数组的首地址", "一维数组名是首元素的地址", "二维数组名是该二维数组的首地址", "二维数组名是首个元素的地址，而不是首行地址"], answer: "D", explanation: "二维数组名指针加 1 跨过一整行。" },
            { id: "p13", stem: "double av(int a[],int b) 对数组 x 的 10 个元素求平均值，正确调用是（ ）。", options: ["double av(int a[2],int b);", "av(int x[10],10);", "av(x[10],10);", "av(x,10);"], answer: "D", explanation: "数组名 x 可传首地址，再传长度 10。" },
            { id: "p14", stem: "以下变量定义及赋值语句，不正确的是（ ）。", options: ["int a,b;", "double a=2.3,b=0.5;", "long 8aa=2;", "float abc;"], answer: "C", explanation: "标识符不能以数字开头。" },
            { id: "p15", stem: "已有 #define N 5，以下语句不正确的是（ ）。", options: ["int a[N];", "int a[N+2];", "N++;", "int a=N;"], answer: "C", explanation: "宏常量不是变量，不能自增。" },
            { id: "p16", stem: "int a[2][3]={1,2,3,4,5,6}; int *ptr=&a[0][0]; 则 (*ptr)*(*(ptr+2))*(*(ptr+4)) 的值是（ ）。", options: ["15", "48", "24", "60"], answer: "A", explanation: "1×3×5=15。" },
            { id: "p17", stem: "int a=3; double b=2; char c[5]={'1'}; 对 int fun(int *x); 的正确调用是（ ）。", options: ["fun(&a);", "fun(&b);", "fun(&c);", "fun(c);"], answer: "A", explanation: "应传入 int 变量的地址。" },
            { id: "p18", stem: "以下关于枚举类型定义说法错误的是（ ）。", options: ["共用体定义或声明的关键字是 union", "枚举常量的值是字符串", "枚举常量的值可在定义时指定", "未指定值时会按顺序递增"], answer: "B", explanation: "枚举常量是整数常量，不是字符串。" },
            { id: "p19", stem: "以下关于共用体的说法不正确的是（ ）。", options: ["定义关键字是 union", "成员共用同一段内存", "变量大小通常等于最大成员的大小", "共用体成员与结构体成员存储特性相同"], answer: "D", explanation: "结构体成员各有独立存储空间。" },
            { id: "p20", stem: "以下关于文件的说法不正确的是（ ）。", options: ["文本文件与二进制文件使用相同的打开关闭函数，读写都以字节为基本单位", "文本文件以字符的 ASCII 码形式存储", "二进制文件存储格式与内存格式对应", "C 程序通过文件指针间接操作文件"], answer: "A", explanation: "打开关闭函数相同，但文本与二进制模式的表示和读写处理不能完全等同。" }
          ]
        },
        {
          id: "past-output",
          title: "二、分析结果题",
          rule: "原卷共 8 题，每题 3 分，共 24 分。",
          kind: "text",
          points: 3,
          questions: [
            { id: "po1", stem: "int a=90; printf(\"%+4d\",a); 输出什么？", code: `int a=90;\nprintf("%+4d",a);`, answer: [" +90", "+90", "␠+90"], displayAnswer: "␠+90（开头 1 个空格）", explanation: "+90 占 3 格，宽度 4 需在前面补 1 个空格。" },
            { id: "po2", stem: "输入 1,-3 后，下面程序输出什么？", code: `int a=0,b=0;\nscanf("%d,%d",&a,&b);\nif(a+b>0 && (a++-b)<0) b=a+b;\nprintf("%d,%d",a,b);`, answer: ["1,-3"], explanation: "a+b<0，&& 短路，a++ 不执行。" },
            { id: "po3", stem: "下面程序的输出结果是什么？", code: `int i,j,x=0;\nfor(i=0;i<2;i++) {\n  x++;\n  for(j=0;j<=3;j++) {\n    if(j%2) continue;\n    x++;\n  }\n  x++;\n}\nprintf("x=%d",x);`, answer: ["x=8"], explanation: "每轮外层增加 4，共 2 轮，x=8。" },
            { id: "po4", stem: "下面程序输出什么？", code: `double a[3][3]={1,2,3,4,5,6,7,8,9};\nint m=0,i=0,j=0;\nwhile(i<3) {\n  j=0;\n  while(j<3) {\n    if(i==j) m+=a[i][j];\n    j++;\n  }\n  i++;\n}\nprintf("m=%d",m);`, answer: ["m=15"], explanation: "累加主对角线 1+5+9=15。" },
            { id: "po5", stem: "下面程序输出什么？", code: `void swap(int a,int b) {\n  int t;\n  if(a>b) t=a,a=b,b=t;\n}\nint main(void) {\n  int x=15,y=12,z=20;\n  if(x>y) swap(x,y);\n  if(x>z) swap(x,z);\n  if(y>z) swap(y,z);\n  printf("%d,%d,%d",x,y,z);\n}`, answer: ["15,12,20"], explanation: "普通值传递只交换形参副本，实参不变。" },
            { id: "po6", stem: "#define N 2，#define Y(n) ((N+1)*n)，2*(N+Y(N)) 的值是多少？", answer: ["16"], explanation: "展开：2*(2+((2+1)*2))=16。" },
            { id: "po7", stem: "下面程序输出什么？", code: `char a[3][10]={"hfd","et43","gjhfh"};\n// fun 中用 p[3] 指向三行，循环 i<2 执行 strcpy(p[i],p[i+1]);\nprintf("%s",a[2]);`, answer: ["gjhfh"], explanation: "复制只覆盖 a[0]、a[1]，a[2] 仍为 gjhfh。" },
            { id: "po8", stem: "下面程序输出什么？", code: `struct str1 { char c[5]; char *s; };\nstruct str2 { struct str1 sr; int d; } s2={"LPQ","RST",3245};\nprintf("%c,%d",s2.sr.c[2],s2.d+1);`, answer: ["Q,3246"], explanation: "\"LPQ\" 的下标 2 是 Q，d+1=3246。" }
          ]
        },
        {
          id: "past-complete",
          title: "三、补全程序题",
          rule: "原卷共 4 题，每题 2 空，每空 2 分，共 16 分。",
          kind: "blanks",
          points: 2,
          questions: [
            {
              id: "pc1",
              stem: "输入 2 名学生的 5 门成绩，分别统计平均成绩。补全 (1)(2)。",
              code: `int main() {\n    __________ (1) __________;\n    float g,sum=0,ave;\n    for(i=1;i<=2;i++) {\n        sum=ave=0;\n        for(j=1;j<=5;j++) { scanf("%f",&g); __________ (2) __________; }\n        ave=sum/5;\n        printf("%d %f\\n",i,ave);\n    }\n}`,
              blanks: [
                { label: "(1)", answer: ["int i,j", "int i, j"], display: "int i,j" },
                { label: "(2)", answer: ["sum += g", "sum=sum+g", "sum = sum + g"], display: "sum += g" }
              ],
              explanation: "声明循环变量 i、j；每次输入成绩累加到 sum。"
            },
            {
              id: "pc2",
              stem: "找出数组元素的最大值。补全 (3)(4)。",
              code: `int b[5]={6,5,7,8,4},i,max;\nmax=__________ (3) __________;\nfor(i=1;i<5;i++) {\n    if(__________ (4) __________) max=b[i];\n}\nprintf("最大值为：%d\\n",max);`,
              blanks: [
                { label: "(3)", answer: ["b[0]"], display: "b[0]" },
                { label: "(4)", answer: ["b[i] > max", "b[i]>max", "max < b[i]", "max<b[i]"], display: "b[i] > max" }
              ],
              explanation: "max 先取首元素；若当前元素更大则更新。"
            },
            {
              id: "pc3",
              stem: "求圆面积，函数形参是 qr，返回 3.14159*qr*qr。补全 (5)(6)。",
              code: `double fun(float __________ (5) __________) {\n    return 3.14159*qr*qr;\n}\nint main() {\n    float y;\n    scanf("%f",&y);\n    printf("s=%f\\n", __________ (6) __________);\n}`,
              blanks: [
                { label: "(5)", answer: ["qr"], display: "qr" },
                { label: "(6)", answer: ["fun(y)"], display: "fun(y)" }
              ],
              explanation: "由 return 使用 qr 可知形参名；调用 fun(y) 并把返回值输出。"
            },
            {
              id: "pc4",
              stem: "把 str1 中偶数下标的字符复制到 str2。补全 (7)(8)。",
              code: `char str1[80],str2[80];\nchar *p1=str1,*p2=__________ (7) __________;\nint i=0;\nscanf("%s",str1);\nwhile(*(p1+i)!='\\0') {\n    *p2++=*(str1+i);\n    __________ (8) __________;\n}\n*p2='\\0';`,
              blanks: [
                { label: "(7)", answer: ["str2"], display: "str2" },
                { label: "(8)", answer: ["i += 2", "i+=2", "i = i + 2", "i=i+2"], display: "i += 2" }
              ],
              explanation: "p2 初始化指向 str2；每次取一个字符后下标加 2。"
            }
          ]
        },
        {
          id: "past-coding",
          title: "四、程序设计题",
          rule: "原卷共 2 题，每题 10 分，共 20 分。",
          kind: "coding",
          points: 10,
          questions: [
            {
              id: "pcode1",
              stem: "输入整数 m，判断是否为素数，并按题目要求输出“m is a prime number”或“m is not a prime number”。",
              reference: `#include <stdio.h>\nint main(void) {\n    int m, i, is_prime = 1;\n    scanf("%d", &m);\n    if (m < 2) is_prime = 0;\n    for (i = 2; is_prime && i * i <= m; i++)\n        if (m % i == 0) is_prime = 0;\n    printf("%d is %s prime number\\n", m, is_prime ? "a" : "not a");\n    return 0;\n}`,
              hint: "先判断 m<2；然后从 2 试除到 i*i<=m。",
              rubric: ["程序框架完整", "正确处理 m<2", "循环试除与 break 正确", "输出格式与换行正确"]
            },
            {
              id: "pcode2",
              stem: "编写函数 void fun(int *s, int t, int *k)，求数组 s 前 t 个元素中最小元素的下标并存入 k 指向的单元。",
              reference: `void fun(int *s, int t, int *k) {\n    int i;\n    *k = 0;\n    for (i = 1; i < t; i++) {\n        if (s[i] < s[*k]) *k = i;\n    }\n}`,
              hint: "先让 *k=0，再依次与 s[*k] 比较。",
              rubric: ["*k 初始化为 0", "循环从 1 到 t-1", "正确比较 s[i] 与 s[*k]", "通过 *k 写回下标"]
            }
          ]
        }
      ]
    }
  ]
};
