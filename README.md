# Calculator App

A modern calculator application built with HTML, CSS, and JavaScript. This project features a responsive design, dark/light mode toggle, keyboard support, and standard calculator operations.

## Table of Contents

- [Overview](#overview)
  - [Screenshot](#screenshot)
  - [Features](#features)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
  - [Challenges](#challenges)
  - [Future Improvements](#future-improvements)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

This calculator application allows users to perform basic arithmetic operations in a clean and intuitive interface. It supports both mouse and keyboard interactions and includes a dark/light theme switcher.

### Screenshot

![Calculator App Screenshot Dark Theme](./Screenshot%20(463).png)
![Calculator App Screenshot Light Theme](./Screenshot%20(464).png)

### Features

- Addition, subtraction, multiplication, and division
- Percentage calculations
- Positive/negative number toggle
- AC and C button functionality
- Keyboard support
- Dark and light mode toggle
- Responsive design for mobile and desktop devices
- Error handling for invalid calculations
- Accessible focus states and reduced motion support

### Links

- GitHub Repository: https://github.com/maxtapiece/simple-online-calculator-app
- Live Site: <https://maxtapiece.github.io/simple-online-calculator-app/>

## My Process

### Built With

- Semantic HTML5
- CSS3
- Flexbox
- CSS Grid
- JavaScript (ES6)
- Mobile-first responsive design

### What I Learned

This project helped me strengthen my understanding of JavaScript state management and DOM manipulation.

I learned how to:

- Manage calculator state using variables
- Handle user interactions through event listeners
- Build reusable functions for calculator operations
- Implement theme switching using CSS classes
- Support keyboard input alongside button clicks
- Create responsive layouts with CSS Grid and Flexbox

Example of a reusable display update function:

```js
function updateDisplay() {
    operationDisplay.textContent = expression;
    resultDisplay.textContent = currentInput;
}
```

### Challenges

One of the biggest challenges was managing calculator states after a calculation was completed.

For example:

```text
7 + 5 = 12
```

After displaying the result, the calculator needed to know whether the next input should continue the calculation or start a new one.

I solved this by introducing a state variable:

```js
let shouldResetScreen = false;
```

This allowed me to control when the display should reset and when it should continue accepting input.

Another challenge was implementing the AC/C button behavior so it behaved like a real calculator.

### Future Improvements

In future versions, I would like to add:

- Calculation history
- Scientific calculator functions
- Memory functions (M+, M-, MR, MC)
- Local storage for theme preference
- Better animation and transition effects
- Unit conversion features

### AI Collaboration

I used ChatGPT as a learning partner throughout this project.

AI helped me:

- Debug JavaScript logic
- Structure calculator state management
- Improve accessibility
- Implement keyboard support
- Refine AC/C button behavior
- Review and improve CSS organization

Rather than generating the entire project, I used AI to understand concepts and solve specific implementation challenges while writing the code myself.

## Author

- GitHub - https://github.com/maxtapiece
- Frontend Mentor - https://www.frontendmentor.io/profile/maxtapiece

## Acknowledgments

Thanks to Frontend Mentor for providing practical frontend challenges and to the developer community for sharing best practices and inspiration.
