// The weeks in reading order.
module.exports=[
 {
  "part": "Weeks 1 to 4"
 },
 {
  "slug": "week-1",
  "title": "Week 1: Finite automata",
  "line": "DFA, NFA, subset construction and product machines.",
  "tex": "\\delta:Q\\times\\Sigma\\to Q",
  "ready": {
   "desc": "Theory of computation week 1 in English and Hinglish: DFA, NFA, subset construction and product machines. With demos, questions and a cheat sheet.",
   "intro": "[[DFA, NFA, subset construction and product machines. ~~ DFA ko padhna, NFA ko DFA banana aur do machines ko saath chalana.]]",
   "groups": [
    [
     "Automata",
     [
      "dfa",
      "nfa",
      "product"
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
    "d-dfa": "Feed the machine",
    "d-nfa": "Many places at once"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-2",
  "title": "Week 2: Regular expressions",
  "line": "What an expression generates, counting, and Kleene conversion.",
  "tex": "(0+1)^{*}",
  "ready": {
   "desc": "Theory of computation week 2 in English and Hinglish: What an expression generates, counting, and Kleene conversion. With demos, questions and a cheat sheet.",
   "intro": "[[What an expression generates, counting, and Kleene conversion. ~~ Expression kya banata hai, strings ginna aur DFA se expression.]]",
   "groups": [
    [
     "Expressions",
     [
      "regex",
      "counting",
      "convert"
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
    "d-re": "Test a string",
    "d-cnt": "Count the strings",
    "d-elim": "Eliminate one state"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-3",
  "title": "Week 3: Minimisation and the pumping lemma",
  "line": "Myhill-Nerode, minimum DFA, closure and pumping.",
  "tex": "xy^{i}z\\in L",
  "ready": {
   "desc": "Theory of computation week 3 in English and Hinglish: Myhill-Nerode, minimum DFA, closure and pumping. With demos, questions and a cheat sheet.",
   "intro": "[[Myhill-Nerode, minimum DFA, closure and pumping. ~~ Sabse chhota DFA, closure aur ye sabit karna ki language regular nahi.]]",
   "groups": [
    [
     "Limits of finite memory",
     [
      "nerode",
      "closure",
      "pumping"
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
    "d-min": "Split until stable",
    "d-reg": "Regular or not?",
    "d-pump": "The pumping game"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-4",
  "title": "Week 4: Context-free grammars",
  "line": "Derivations, parse trees, ambiguity and normal forms.",
  "tex": "S\\to aSb",
  "ready": {
   "desc": "Theory of computation week 4 in English and Hinglish: Derivations, parse trees, ambiguity and normal forms. With demos, questions and a cheat sheet.",
   "intro": "[[Derivations, parse trees, ambiguity and normal forms. ~~ Grammar se strings banana, ambiguity aur normal forms.]]",
   "groups": [
    [
     "Grammars",
     [
      "generate",
      "ambig",
      "normal"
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
    "d-der": "Derive a string",
    "d-amb": "Two trees",
    "d-cnf": "Which form?"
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
  "title": "Week 5: Pushdown automata and CYK",
  "line": "Stack machines, the CYK table and acceptance.",
  "tex": "\\delta(q,a,X)",
  "ready": {
   "desc": "Theory of computation week 5 in English and Hinglish: Stack machines, the CYK table and acceptance. With demos, questions and a cheat sheet.",
   "intro": "[[Stack machines, the CYK table and acceptance. ~~ Stack wali machine, CYK table aur acceptance.]]",
   "groups": [
    [
     "Stack machines",
     [
      "pda",
      "cyk",
      "accept"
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
    "d-pda": "Watch the stack",
    "d-cyk": "Fill the triangle"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-6",
  "title": "Week 6: Beyond context-free, Turing machines",
  "line": "Chomsky hierarchy, CFL closure and Turing machines.",
  "tex": "a^{n}b^{n}c^{n}",
  "ready": {
   "desc": "Theory of computation week 6 in English and Hinglish: Chomsky hierarchy, CFL closure and Turing machines. With demos, questions and a cheat sheet.",
   "intro": "[[Chomsky hierarchy, CFL closure and Turing machines. ~~ Language kis class mein hai aur Turing machine kaise chalti hai.]]",
   "groups": [
    [
     "Classes and machines",
     [
      "hierarchy",
      "cfl",
      "tm"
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
    "d-class": "Place each language",
    "d-tm": "Run a Turing machine"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-7",
  "title": "Week 7: Turing machine variants",
  "line": "Nondeterminism, many tapes, enumerators and the thesis.",
  "tex": "b^{k}",
  "ready": {
   "desc": "Theory of computation week 7 in English and Hinglish: Nondeterminism, many tapes, enumerators and the thesis. With demos, questions and a cheat sheet.",
   "intro": "[[Nondeterminism, many tapes, enumerators and the thesis. ~~ Turing machine ke alag roop barabar taakatwar kyun hain.]]",
   "groups": [
    [
     "Variants",
     [
      "nondet",
      "multitape",
      "church"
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
    "d-tree": "Grow the tree",
    "d-var": "Power or speed?"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-8",
  "title": "Week 8: Decidability",
  "line": "Decidable and recognisable problems, and diagonalisation.",
  "tex": "A_{TM}",
  "ready": {
   "desc": "Theory of computation week 8 in English and Hinglish: Decidable and recognisable problems, and diagonalisation. With demos, questions and a cheat sheet.",
   "intro": "[[Decidable and recognisable problems, and diagonalisation. ~~ Kaunsi problems computer kabhi hal nahi kar sakta.]]",
   "groups": [
    [
     "Decidability",
     [
      "undecidable",
      "diagonal"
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
    "d-dec": "Where does it belong?",
    "d-diag": "Flip the diagonal"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "part": "Weeks 9 to 12"
 },
 {
  "slug": "week-9",
  "title": "Week 9: Reductions",
  "line": "Mapping reductions, Rice's theorem and PCP.",
  "tex": "A\\le_m B",
  "ready": {
   "desc": "Theory of computation week 9 in English and Hinglish: Mapping reductions, Rice's theorem and PCP. With demos, questions and a cheat sheet.",
   "intro": "[[Mapping reductions, Rice's theorem and PCP. ~~ Ek problem ki mushkil doosri tak le jaana.]]",
   "groups": [
    [
     "Proving undecidability",
     [
      "mapping",
      "rice",
      "pcp"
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
    "d-red": "What follows?",
    "d-pcp": "Lay the tiles"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-10",
  "title": "Week 10: Time and space complexity",
  "line": "Growth rates, P, NP, PSPACE and coNP.",
  "tex": "P\\subseteq NP",
  "ready": {
   "desc": "Theory of computation week 10 in English and Hinglish: Growth rates, P, NP, PSPACE and coNP. With demos, questions and a cheat sheet.",
   "intro": "[[Growth rates, P, NP, PSPACE and coNP. ~~ Time aur space ki keemat aur unki classes.]]",
   "groups": [
    [
     "Complexity",
     [
      "time",
      "classes",
      "coclass"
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
    "d-grow": "Growth rates",
    "d-cert": "Check or search?"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-11",
  "title": "Week 11: Polynomial reductions and hard problems",
  "line": "Polynomial reductions and classic NP-complete problems.",
  "tex": "A\\le_p B",
  "ready": {
   "desc": "Theory of computation week 11 in English and Hinglish: Polynomial reductions and classic NP-complete problems. With demos, questions and a cheat sheet.",
   "intro": "[[Polynomial reductions and classic NP-complete problems. ~~ Mushkil problems ek doosre mein kaise badalti hain.]]",
   "groups": [
    [
     "Hardness",
     [
      "polyred",
      "three",
      "hard"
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
    "d-cover": "Pick an independent set",
    "d-pnp": "Easy or hard?"
   },
   "lib": [
    "tools.js"
   ]
  }
 },
 {
  "slug": "week-12",
  "title": "Week 12: NP-completeness and summary",
  "line": "Cook-Levin, coping with hardness and the course map.",
  "tex": "\\text{SAT}",
  "ready": {
   "desc": "Theory of computation week 12 in English and Hinglish: Cook-Levin, coping with hardness and the course map. With demos, questions and a cheat sheet.",
   "intro": "[[Cook-Levin, coping with hardness and the course map. ~~ SAT, mushkil se nipatna aur poore course ka naksha.]]",
   "groups": [
    [
     "Summing up",
     [
      "sat",
      "survive",
      "unify"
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
    "d-sat": "Search for an assignment",
    "d-map": "Which tool?"
   },
   "lib": [
    "tools.js"
   ]
  }
 }
];
