# Shivam Gupta Portfolio

A responsive student portfolio built with semantic HTML and a separate CSS stylesheet for the Web Development Winter Internship.

## Page sections

- Header with section navigation
- Introduction and About section
- Skills list
- Three project concept cards
- Contact form with name, email, and message fields
- Footer

## Run locally

Open index.html in a browser. The page links to styles.css and script.js and loads the Inter font from Google Fonts, with system fonts as a fallback.

The contact form is a front-end demo and is not connected to a message delivery service. The project cards are concepts for this assignment, not claims of completed products.

## Responsive styling

CSS Grid places three project cards across on wide screens. At 700px and below, the cards, hero, and contact section switch to one column. A second breakpoint adjusts spacing and heading size on screens 380px and narrower. Navigation and buttons include hover and keyboard focus states.

## JavaScript features

- The theme button toggles between light and dark color variables and updates its accessible pressed state.
- The contact form checks for a non-empty, well-formed email address, announces an error, and confirms valid input without sending a message.
- A back-to-top button appears after scrolling and returns the visitor to the beginning with smooth scrolling.

## Reference

- [MDN: Basic HTML syntax](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax)
- [MDN: A first splash into JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/A_first_splash)
