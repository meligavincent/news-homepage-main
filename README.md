# News Homepage

![News Homepage solution preview](./screenshot.png)

A polished Frontend Mentor solution for a responsive news homepage. The implementation focuses on semantic HTML, precise responsive layout, keyboard-friendly navigation, and a small dependency-free JavaScript layer for the mobile menu.

## Links

- Solution repository: https://github.com/meligavincent/news-homepage-main
- Live site: https://meligavincent.github.io/news-homepage-main/
- Challenge: https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl

## Overview

The page recreates a magazine-style technology homepage with a featured Web 3.0 story, a highlighted "New" column, and a ranked popular articles section. It is built as a static site, so it can be opened directly in the browser or hosted on GitHub Pages without a build step.

### User Goals Covered

- Responsive layout for mobile and desktop breakpoints.
- Hover and focus states for all interactive elements.
- Accessible mobile menu with `aria-expanded`, focus restoration, escape handling, and backdrop click support.
- Semantic landmarks for header, navigation, main content, aside, articles, and footer.
- Local Inter font loading to keep the deployed page independent from third-party font requests.

## Built With

- Semantic HTML5
- CSS custom properties
- CSS Grid and Flexbox
- Mobile-first responsive CSS
- Native `<dialog>` for the mobile navigation drawer
- Vanilla JavaScript
- GitHub Pages

## Project Structure

```text
.
|-- assets/
|   |-- fonts/
|   `-- images/
|-- design/
|-- index.html
|-- script.js
|-- style.css
|-- style-guide.md
`-- screenshot.png
```

## Local Development

No package installation is required.

```bash
python3 -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173/
```

## Quality Notes

- The layout was kept dependency-free and static to match the challenge scope.
- The menu closes through the close icon, backdrop click, escape key, navigation links, and desktop breakpoint changes.
- Focus returns to the menu trigger after closing the drawer.
- Images include explicit dimensions and lazy loading where appropriate.
- The README preview is generated from the finished local page, not from the starter challenge mockup.

## What I Learned

This build is a good example of keeping a simple challenge production-minded without overengineering it. The most useful part was using the native `<dialog>` element for modal navigation behavior while still adding the focus and state handling expected from a polished mobile drawer.

## Continued Development

Possible next refinements would be wiring the article links to real content pages, adding an automated accessibility check, and testing the drawer in a wider browser matrix if this were moving beyond a challenge solution.

## Author

- GitHub: [@meligavincent](https://github.com/meligavincent)
- Frontend Mentor: [@meligavincent](https://www.frontendmentor.io/profile/meligavincent)
