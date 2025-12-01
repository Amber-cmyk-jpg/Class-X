
window.QUIZ_DATA = {
  chapters: [
    {
      title: "Chapter 1 - Problem Solving And Algorithm Designing",
      questions: [
        {
          question: "To bake a cake is an example of:",
          options: ["Problem","Strategy","Algorithm","Solution"],
          answer: 0
        },
        {
          question: "To find a feasible solution to a problem, the first step is to:",
          options: ["establishes starting point","find available solutions","creates a strategy","identify and analyze the problem"],
          answer: 3
        },
        {
          question: "Step by step solution of a problem in simple language is called:",
          options: ["Problem Solving","Algorithm","Flowchart","Data Structure"],
          answer: 1
        },
        {
          question: "_______ shows the logic of program graphically:",
          options: ["Data Structure","Graph","Algorithm","Flowchart"],
          answer: 3
        },
        {
          question: "Symbol is used for Input/Output in flowchart",
          options: ["Triangle","Square","Parallelogram","Rectangle"],
          answer: 2
        },
        {
          question: "Elements of _________ data structure are not connected sequentially:",
          options: ["Array","Graph","Queue","Stack"],
          answer: 1
        },
        {
          question: "_________ stores data in hierarchal manner:",
          options: ["Stack","Queue","Array","Tree"],
          answer: 3
        },
        {
          question: "When that data is Pushed in stack, it means that data is:",
          options: ["Inserted","Deleted","Sorted","Edited"],
          answer: 0
        },
        {
          question: "In binary tree, each child can have maximum:",
          options: ["One node","Two nodes","Three nodes","Four nodes"],
          answer: 1
        },
        {
          question: "Traversing an array means accessing:",
          options: ["First element","Last element","Any specic element","Each and every element of the array"],
          answer: 3 
        }
      ]
    },
    // chapters 2
    { title: "Chapter 2 - Basics of Programming of C++",
         questions: [
         {
          question: "A computer program is a collection of:",
          options: ["Tasks","Instructions","Computers","Programmers"],
          answer: 1
        },
        {
          question: "High level languages have syntax that is:",
          options: ["Easily readable by humans","Easily readable by machines","Easily readable by both","None of the above"],
          answer: 0
        },
        {
          question: "Low-level languages have syntax that is:",
          options: ["Easily readable by humans","Easily readable by machines","Easily readable by both ","None of the above"],
          answer: 1
        },
        {
          question: "The primary characteristic of a compiler is to:",
          options: ["Translate codes line-by-line","Translate low level code to machine language","Detact logical errors","Translate codes all at ones"],
          answer: 3
        },
        {
          question: "The primary characteristic of an interpreter is to:",
          options: ["Translate codes line-by-line","Translate low-level code to machine language","Detact logical errors","Translate codes all at ones"],
          answer: 0
        },
        {
          question: "An Integrated Development Environment facilitates a programmer to:",
          options: ["Edit source code","Complete and highlight syntaxes","Debug and compile codesr","All of the above"],
          answer: 3
        },
        {
          question: "All errors, detected by users are typically:",
          options: ["Syntax Errors","Semantic Errors","Run-Time Errors","Logical Errors"],
          answer: 0
        },
        {
          question: "Allowed names for declaring a variable:",
          options: ["Can contain whitespaces","Can be one of the reserved words","Can contain letters, digits and underscores","Can be the same as its data type"],
          answer: 2
        },
        {
          question: "A bool data can store following type of value",
          options: ["Numbers","Strings","Fractional numbers","True or False"],
          answer: 3
        },
        {
          question: "Which data type occupies the most space in memory?:",
          options: ["Character","Integer","Floating point","Double floating point"],
          answer: 3
        }
    ] },
    { title: 'Chapter 3 - Input/Output Handling in C++', 
        questions: [
        {
            question: "The C++ header file _________ contains function prototpes for standard input and output functions.",
            options: ['<iomain.h>', '<iostream>', '<fstream.h>', '<stdio.h>'],
            answer: 1
        },
        {
            question: "Which operator is used for input stream?:",
            options: ['>', '<<', '>>', '<'],
            answer: 2
        },
        {
            question: "gets stands for __________:",
            options: ['fet stream', 'get string', 'get str', 'get std'],
            answer: 2
        },
        {
            question: "getch() and getche() are included in _____________ header file:",
            options: ['<cstdio.h>', '<conio.h>', '<stdlib.h>', '<stdio.h>'],
            answer: 1
        },
        {
            question: "Which operator is used for logical AND operation?:",
            options: ['&', '&&', '||', '!'],
            answer: 1
        },
        {
            question: "Which of the following operator is correct to compare two values of variables?:",
            options: ['=', '<=', '==', 'both b and c'],
            answer: 3
        },
        {
            question: "Which of the following needs pressing Enter key from the keyboard?:",
            options: ['getch()', 'getche()', 'getchar()', 'gets()'],
            answer: 0
        },
        {
            question: "!= operator belongs to which type of operator?:",
            options: ['Relational', 'Logical', 'Assignment', 'Increment'],
            answer: 0
        },
        {
            question: "Which operator add the first operand to the second operand and gives the result to first operand?:",
            options: ['*=', '+=', '++', '+'],
            answer: 1
        },
        {
            question: "Cout<<12-6/2; what will be result on screen?:",
            options: ['3', '6', '9', '12'],
            answer: 2
        },
        ] },
    { title: 'Chapter 4 - Control Struture',
         questions: [
        {
            question: "Loop within a loop is called ____________ loop:",
            options: ['Inner', 'Outer ', 'Enclosed', 'Nested'],
            answer: 3
        },
        {
            question: "case and ___________ are also part of switch statement:",
            options: ['have', 'default', 'for', 'if'],
            answer: 1
        },
        {
            question: "for loop expression has __________ parts:",
            options: ['one' , 'two' , 'three' , 'four'],
            answer: 2
        },
        {
        question: "exit() function is used to _____________:",
            options: ['close function', 'close loop' , 'close program' , 'close switch'],
            answer: 2
        },
        {
            question: "continue statement takes control to the _____________:",
            options: ['top of loop', 'end of loop ' , 'top of function' , 'end of function'],
            answer: 0
        },
        {
            question: "In goto statement label is followed by _________ character:",
            options: ['colon(:)', 'semi colon(;)' , 'single quote(,)' , 'double quote(")'],
            answer: 0
        },
        {
            question: "To send value to the calling function we use _____________ statement:",
            options: ['throw' , 'return' , 'send' , 'back'],
            answer: 1
        },
        {
            question: "break statement is used with:",
            options: ['if', 'switch' , 'for' , 'while '],
            answer: 1
        },
        {
            question: "Using else is ___________ with if statement:",
            options: ['Prohibited', 'Advised' , 'Compulsory' , 'Optional'],
            answer: 3
        },
        {
            question: "if and loop expressions use _________ operators to test condition:",
            options: ['Arithmetic', 'Relational' , 'Insertion' , 'Bitwise'],
            answer: 1
        }
         ] },
    { title: 'Chapter 5 - Functions',
         questions: [
        {
            question: "The functions that are defined by the programmer are called:",
            options: ['Built-In function', 'User-defined-function', 'Subfunction', 'Function'],
            answer: 1
        },
        {
            question: "A programmer creates a function for a particular task and the programmer wants to include that function in program. Which extention is required to save that function?:",
            options: ['.obj', '.h', '.cpp' , '.exe'],
            answer: 2
        },
        {
            question: "In C++, int main returns which data type value by default?:",
            options: ['float', 'int', 'char', 'double'],
            answer: 1
        },
        {
            question: "The parameters specified is the function header are called:",
            options: ['Formal parameters', 'Actual parameters', 'Default parameters', 'Command line parameters'],
            answer: 0
        },
        {
            question: "The word prototype means:",
            options: ['Declaration', 'Calling', 'Definition', 'Both a and b'],
            answer: 0
        },
        {
            question: "The function prototype consists of:",
            options: ['Name of function', 'The parameters are passed to the function', 'The value return from function' , 'All of these'],
            answer: 3
        },
        {
            question: "All variables declared in function definition are called:",
            options: ['Local variable', 'Instance variable', 'Global variable', 'Static variable'],
            answer: 0
        },
        {
            question: "Which are not built-in function?:",
            options: ['sqrt()', 'time()', 'exp()', 'sin()'],
            answer: 1
        }
         ] },
    { title: 'Chapter 6 - Digitsl Logic And Design', 
        questions: [
        {
            question: "The universal gate is ________________:",
            options: ['NAND Gate', 'AND Gate', 'OR Gate', 'None of these'],
            answer: 0
        },
        {
            question: "The ____________ is inverter:",
            options: ['AND', 'OR Gate', 'NOT', 'None of these'],
            answer: 2
        },
        {
           question: "In Boolean algebra is used to _________________:",
             options: ['OR Operation', 'NOR Operation', 'NOT Operation', 'Both b and c'],
                answer: 3
        },
        {
            question: "The Boolean algebra is used to _____________:",
            options: ['Creating Circuits', 'Apply 12 rules of Boolean', 'Simplify the Boolean expression', 'Differentiates the gates'],
            answer: 2
        },
        {
            question: "With the combination of three variables, how many outputs are expected altogether?:",
            options: ['Three', 'Six', 'Eight', 'Nine'],
            answer: 2
        },
        {
            question: "A + A = A is a __________________ rule of Boolean algebra:",
            options: ['3rd', '6th', '5th', '7th'],
            answer: 2
        },
        {
            question: "A.A' = 0 is a __________ rule of Boolean algebra:",
            options: ['1st', '8th', '6th', '10th'],
            answer: 1
        },
        {
            question: "Simplify form of Boolean expression of ABC + ABC' + A'B is ______________:",
            options: ['A', 'B', 'C', 'Bcompliment'],
            answer: 1
        },
        {
            question: "Simplify form of Boolean expression of ABC + A'BC is _____________:",
            options: ['AC', 'BC', 'B', 'A'],
            answer: 1
        },
        {
            question: "Boolean expression of the given circuit is:",
            options: ['A+B(compliment', 'B.A', 'A.B' , 'A.B(compliment)'],
            answer: 3
        }
        ] },
    { title: 'Chapter 7 - Introduction to Scratch',
         questions: [
            {
                question: "The feature of Scratch is _____________:",
                options: ["It is visual", "Its free forever", "No need to remember codes", "All of above"],
                answer: 3
            },
            {
                question: "In Scratch, the character which moves on the Stage is called a?:",
                options: ["Sprite", "Command" , "Script" , "Event"],
                answer: 0
            },
            {
                question: "Repeat 10, forever and if then codes are available in:",
                options: ["Motion", "Control", "Look", "Sensing" ],
                answer: 1
            },
            {
                question: "The looks of Sprite can be changed by using ____________:",
                options: ["Backdrop Tab", "Costume Tab", "Script Tab", "Control Tab" ],
                answer: 0
            },
            {
                question: "A Scratch Program is at least made up with:",
                options: ["Many Sprites", "One Sprite and Code", "One Sprite", "One Sprite and Backdrop" ],
                answer: 1
            },
            {
                question: "To change the position of Sprite on screen, we use:",
                options: ["Cordinates", "Stage Information", "Command Pallets", "Costume Tab" ],
                answer: 0
            },
            {
                question: "move 10 steps can be found under _____________:",
                options: ["Look", "Motion", "Sound", "Controol" ],
                answer: 1
            },
            {
                question: "Turn command, turns Sprite to specified:",
                options: ["Coordinate" , "Steps" , "Degree " , "Seconds "],
                answer: 2
            },
            {
                question: "This Repeat command is available in ______________:",
                options: ["Event", "Control", "Motion", "Looks" ],
                answer: 1
            },
            {
                question: "This forever command is available in ________________:",
                options: ["Event", "Control", "Motion", "Looks" ],
                answer: 1
            }



         ] }
  ]
};
