const quizzes = [
  {
    courseId: 1, // JavaScript Basics
    questions: [
      { q: "Which of these is a primitive data type in JS?", options: ["Object", "String", "Array", "Function"], answer: "String" },
      { q: "Which method selects an element by ID?", options: ["getElementByClassName", "getElementById", "querySelectorAll", "querySelectorAllById"], answer: "getElementById" },
      { q: "Which keyword declares a variable?", options: ["var", "loop", "define", "int"], answer: "var" },
      { q: "Which symbol is used for comments in JS?", options: ["//", "/* */", "#", "$"], answer: "//" },
      { q: "How do you declare a constant?", options: ["var", "let", "const", "constant"], answer: "const" },
      { q: "Which function converts a string to a number?", options: ["Number()", "String()", "parseInt()", "parseFloat()"], answer: "Number()" },
      { q: "Which operator is used for strict equality?", options: ["=", "==", "===", "!="], answer: "===" }
    ]
  },
  {
    courseId: 2, // HTML & CSS
    questions: [
      { q: "Which tag is used for ordered lists?", options: ["ul", "ol", "li", "dl"], answer: "ol" },
      { q: "Which CSS property defines flex direction?", options: ["flex-direction", "justify-content", "align-items", "display"], answer: "flex-direction" },
      { q: "Which HTML tag is used for tables?", options: ["table", "div", "section", "span"], answer: "table" },
      { q: "Which attribute sets the background color in HTML?", options: ["color", "bgcolor", "background", "style"], answer: "bgcolor" },
      { q: "Which CSS unit is relative to the font-size of the element?", options: ["px", "em", "%", "pt"], answer: "em" },
      { q: "What is the default display of a div element?", options: ["inline", "block", "flex", "grid"], answer: "block" },
      { q: "Which CSS property adds space inside an element?", options: ["margin", "padding", "border", "gap"], answer: "padding" }
    ]
  },
  {
    courseId: 3, // Bootstrap & jQuery
    questions: [
      { q: "Which Bootstrap class is used for grid layout?", options: ["container", "row", "grid", "layout"], answer: "container" },
      { q: "Which symbol is used in jQuery?", options: ["$", "#", "&", "@"], answer: "$" },
      { q: "Which jQuery method is used for click event?", options: ["onClick()", "click()", "press()", "tap()"], answer: "click()" },
      { q: "Which class makes a Bootstrap button primary?", options: ["btn-primary", "button-primary", "primary-btn", "btn-main"], answer: "btn-primary" },
      { q: "Which method hides an element in jQuery?", options: ["hide()", "remove()", "toggle()", "invisible()"], answer: "hide()" },
      { q: "Which class provides responsive padding in Bootstrap?", options: ["p-1", "m-1", "pd-1", "padding-1"], answer: "p-1" },
      { q: "Which Bootstrap class centers text?", options: ["text-center", "center-text", "align-center", "text-align"], answer: "text-center" }
    ]
  }
];