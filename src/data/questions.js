/**
 * Quiz Questions Data
 * Contains the quiz questions, answers, and correct answer indices
 */

const quizData = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hypertext Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlink Text Management Language",
            "Heavy Text Making Language"
        ],
        correctAnswer: 0
    },
    {
        question: "Which CSS property is used to change the text color?",
        answers: [
            "font-color",
            "text-color",
            "color",
            "background-color",
            "foreground-color"
        ],
        correctAnswer: 2
    },
    {
        question: "What is the correct JavaScript syntax to change the content of an HTML element?",
        answers: [
            "document.getElement('id').innerHTML = 'Hello World!'",
            "document.getElementById('id').innerHTML = 'Hello World!'",
            "document.getElementByName('id').innerHTML = 'Hello World!'",
            "document.getElementById('id').value = 'Hello World!'",
            "document.querySelector('id').text = 'Hello World!'"
        ],
        correctAnswer: 1
    },
    {
        question: "Which HTTP method is typically used to retrieve data from a server?",
        answers: [
            "POST",
            "PUT",
            "DELETE",
            "GET",
            "PATCH"
        ],
        correctAnswer: 3
    },
    {
        question: "What does CSS stand for?",
        answers: [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets",
            "Common Style Sheets"
        ],
        correctAnswer: 2
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        answers: [
            "string",
            "boolean",
            "integer",
            "undefined",
            "object"
        ],
        correctAnswer: 2
    },
    {
        question: "What is the purpose of the 'alt' attribute in an HTML img tag?",
        answers: [
            "To specify the image width",
            "To provide alternative text for screen readers",
            "To set the image height",
            "To define the image source",
            "To add a border to the image"
        ],
        correctAnswer: 1
    },
    {
        question: "Which CSS property is used to make text bold?",
        answers: [
            "text-weight",
            "font-weight",
            "font-style",
            "text-style",
            "weight"
        ],
        correctAnswer: 1
    },
    {
        question: "What does the 'DOM' stand for in web development?",
        answers: [
            "Document Object Model",
            "Data Object Management",
            "Dynamic Object Method",
            "Document Oriented Model",
            "Display Object Module"
        ],
        correctAnswer: 0
    },
    {
        question: "Which JavaScript method is used to add an element to the end of an array?",
        answers: [
            "append()",
            "add()",
            "push()",
            "insert()",
            "concat()"
        ],
        correctAnswer: 2
    }
];

export { quizData };
