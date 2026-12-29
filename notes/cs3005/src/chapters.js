// The weeks in reading order. Each week needs chapters/week-N.html, .js, .quiz.js and .sheet.js.
module.exports=[
 {
  "part": "Weeks 1 to 4"
 },
 {
  "slug": "week-1",
  "title": "Week 1: Computer architecture, memory and C",
  "line": "Memory, registers, tracing steps, the CPU and what C is.",
  "tex": "R[2]=R[1]-R[0]",
  "ready": {
   "desc": "Programming in C week 1 in English and Hinglish: Memory, registers, tracing steps, the CPU and what C is. With demos, questions and a cheat sheet.",
   "intro": "[[Memory, registers, tracing steps, the CPU and what C is. ~~ Memory aur registers par steps chalana, CPU ke hisse, aur C kya hai.]]",
   "groups": [
    [
     "Tracing",
     [
      "trace"
     ]
    ],
    [
     "The machine",
     [
      "hierarchy",
      "cpu",
      "io"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-trace": "Step through the machine",
    "d-parts": "Who does the job?"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-2",
  "title": "Week 2: Numbers, characters and compilation",
  "line": "Binary and hex, negative numbers, bits needed, ASCII and compiling.",
  "tex": "-x=\\bar{x}+1",
  "ready": {
   "desc": "Programming in C week 2 in English and Hinglish: Binary and hex, negative numbers, bits needed, ASCII and compiling. With demos, questions and a cheat sheet.",
   "intro": "[[Binary and hex, negative numbers, bits needed, ASCII and compiling. ~~ Binary, hex, negative numbers, kitne bits, ASCII aur compile hona.]]",
   "groups": [
    [
     "Numbers",
     [
      "bases",
      "signed",
      "minbits"
     ]
    ],
    [
     "Text and machine",
     [
      "chars",
      "compile"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-bits": "Flip the bits",
    "d-need": "Bits for a set of things"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-3",
  "title": "Week 3: First C program, variables and operators",
  "line": "Precedence, increments, short circuit, names and types.",
  "tex": "\\texttt{x++}",
  "ready": {
   "desc": "Programming in C week 3 in English and Hinglish: Precedence, increments, short circuit, names and types. With demos, questions and a cheat sheet.",
   "intro": "[[Precedence, increments, short circuit, names and types. ~~ Expression kis kram mein chalta hai, ++ aur short circuit kya karte hain.]]",
   "groups": [
    [
     "Expressions",
     [
      "precedence",
      "incr",
      "logic"
     ]
    ],
    [
     "Basics",
     [
      "names",
      "structure"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-prec": "Evaluate step by step",
    "d-short": "What actually runs",
    "d-name": "Is it a legal name?"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-4",
  "title": "Week 4: Control flow and loops",
  "line": "Loops, switch, if and else.",
  "tex": "\\texttt{for}(;;)",
  "ready": {
   "desc": "Programming in C week 4 in English and Hinglish: Loops, switch, if and else. With demos, questions and a cheat sheet.",
   "intro": "[[Loops, switch, if and else. ~~ Program ka raasta: loops, switch aur if-else.]]",
   "groups": [
    [
     "Control flow",
     [
      "loops",
      "switch",
      "cond"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-loop": "Trace a nested loop",
    "d-switch": "Where does it fall?"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "part": "Weeks 5 to 8"
 },
 {
  "slug": "week-5",
  "title": "Week 5: Functions, recursion and scope",
  "line": "Recursion, call by value, scope and static.",
  "tex": "f(n)=n\\,f(n-1)",
  "ready": {
   "desc": "Programming in C week 5 in English and Hinglish: Recursion, call by value, scope and static. With demos, questions and a cheat sheet.",
   "intro": "[[Recursion, call by value, scope and static. ~~ Khud ko call karne wale functions, copy ka niyam aur variable ki pahunch.]]",
   "groups": [
    [
     "Functions",
     [
      "recursion",
      "pass",
      "scope",
      "declare"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-rec": "Watch the stack",
    "d-copy": "The swap that does not swap"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-6",
  "title": "Week 6: Pointers and memory",
  "line": "Pointers, pointer parameters, endianness and alignment.",
  "tex": "\\texttt{*p}",
  "ready": {
   "desc": "Programming in C week 6 in English and Hinglish: Pointers, pointer parameters, endianness and alignment. With demos, questions and a cheat sheet.",
   "intro": "[[Pointers, pointer parameters, endianness and alignment. ~~ Address rakhne wale variables aur unse kya-kya badal sakta hai.]]",
   "groups": [
    [
     "Pointers",
     [
      "pointers",
      "params"
     ]
    ],
    [
     "Memory layout",
     [
      "endian",
      "align"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-ptr": "Follow the arrows",
    "d-end": "Lay out the bytes"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-7",
  "title": "Week 7: Arrays, pointer arithmetic and strings",
  "line": "Indexing as pointer arithmetic, strings and initialisers.",
  "tex": "a[i]=*(a+i)",
  "ready": {
   "desc": "Programming in C week 7 in English and Hinglish: Indexing as pointer arithmetic, strings and initialisers. With demos, questions and a cheat sheet.",
   "intro": "[[Indexing as pointer arithmetic, strings and initialisers. ~~ Array asal mein pointer arithmetic hai, aur string null par khatam hoti hai.]]",
   "groups": [
    [
     "Arrays and strings",
     [
      "arith",
      "strings",
      "init"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-walk": "Walk a pointer",
    "d-str": "Find the end of a string"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-8",
  "title": "Week 8: Structures, unions, enums and typedef",
  "line": "Grouping data and naming types.",
  "tex": "\\texttt{p->x}",
  "ready": {
   "desc": "Programming in C week 8 in English and Hinglish: Grouping data and naming types. With demos, questions and a cheat sheet.",
   "intro": "[[Grouping data and naming types. ~~ Apne types banana: struct, union, enum aur typedef.]]",
   "groups": [
    [
     "User types",
     [
      "structs",
      "enums",
      "unions",
      "typedef"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-struct": "Copy or pointer?",
    "d-enum": "Number the names"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "part": "Weeks 9 to 11"
 },
 {
  "slug": "week-9",
  "title": "Week 9: Memory management and dynamic allocation",
  "line": "2D arrays, malloc and free, stack and heap.",
  "tex": "i\\cdot C+j",
  "ready": {
   "desc": "Programming in C week 9 in English and Hinglish: 2D arrays, malloc and free, stack and heap. With demos, questions and a cheat sheet.",
   "intro": "[[2D arrays, malloc and free, stack and heap. ~~ Memory khud maangna aur lautana, aur 2D arrays kaise bichhte hain.]]",
   "groups": [
    [
     "Memory",
     [
      "grid",
      "alloc",
      "segments"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-grid": "Where does an element live?",
    "d-mem": "Where does it live?"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-10",
  "title": "Week 10: File handling and bit manipulation",
  "line": "File modes and functions, masks and shifts.",
  "tex": "x\\ll n",
  "ready": {
   "desc": "Programming in C week 10 in English and Hinglish: File modes and functions, masks and shifts. With demos, questions and a cheat sheet.",
   "intro": "[[File modes and functions, masks and shifts. ~~ Data ko file mein bachana aur bits ke saath kaam.]]",
   "groups": [
    [
     "Files and bits",
     [
      "files",
      "bits"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-file": "Open, write, close",
    "d-mask": "Play with a mask"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-11",
  "title": "Week 11: Macros, headers and multifile projects",
  "line": "Text replacement, conditional compilation and building.",
  "tex": "\\texttt{define}",
  "ready": {
   "desc": "Programming in C week 11 in English and Hinglish: Text replacement, conditional compilation and building. With demos, questions and a cheat sheet.",
   "intro": "[[Text replacement, conditional compilation and building. ~~ Compile se pehle text badalna aur kai files se ek program.]]",
   "groups": [
    [
     "Preprocessor",
     [
      "macros",
      "ops"
     ]
    ],
    [
     "Projects",
     [
      "build",
      "multi"
     ]
    ],
    [
     "Review",
     [
      "cheat",
      "check"
     ]
    ]
   ],
   "demos": {
    "d-macro": "Expand the macro",
    "d-pre": "Which lines survive?"
   },
   "lib": [
    "tools.js"
   ]
  }
 }
];
