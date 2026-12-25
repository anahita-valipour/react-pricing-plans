# 💳 React Pricing Plans

**[▶ Open Live Demo](https://anahita-valipour.github.io/react-pricing-plans/pricing-demo.html)** · [Screenshots](#screenshots) · [Repository](https://github.com/anahita-valipour/react-pricing-plans)

Compare Basic, Premium, and Standard plans in a responsive React app. Switch between monthly and yearly pricing without losing your selection.

## 🔗 Demo

[![Open the interactive demo — monthly and yearly plan comparison](./screenshots/demo.gif)](https://anahita-valipour.github.io/react-pricing-plans/pricing-demo.html)

Click the preview to open the app. Enter a name, choose Premium, then switch to yearly billing. The price changes while the same card stays highlighted.

## ✨ Features

- Select a plan to highlight its card and update the page heading.
- Toggle monthly and yearly prices across all three cards.
- See a warning for names under three characters, a live preview from three characters, and a style change above 15 characters.
- Reveal the confirmation button after entering a name and choosing a plan.
- Show or hide the terms independently of the FAQ.
- Browse five FAQ entries with plus and minus icons. Only one answer opens at a time.
- View three cards side by side on desktop and a single column on screens up to 640px wide.

<a id="screenshots"></a>

## 📸 Screenshots

Click a screenshot to view it at full size.

| Monthly pricing | Yearly pricing and expanded FAQ |
| :---: | :---: |
| [![Monthly plan comparison](./screenshots/pricing-monthly.png)](./screenshots/pricing-monthly.png) | [![Premium selected with terms and an FAQ answer open](./screenshots/pricing-yearly.png)](./screenshots/pricing-yearly.png) |

### Mobile layout

<a href="./screenshots/pricing-mobile.png"><img src="./screenshots/pricing-mobile.png" width="270" alt="Pricing plans stacked above the FAQ on a phone"></a>

## 🛠️ Technologies

React 19 · JavaScript (JSX) · CSS Grid and Flexbox · React Icons · Vite · ESLint

## 📁 Project Structure

| Path | Purpose |
| --- | --- |
| `src/main.jsx` | React entry point |
| `src/App.jsx` | Plan selection, billing, name input, terms, and FAQ state |
| `src/components/Plancard.jsx` | Reusable pricing card |
| `src/App.css` and `src/index.css` | Styles and responsive layout |
| `public/` | Static assets |
| `screenshots/` | Desktop and mobile screenshots and animated preview |
| `pricing-demo.html` | Standalone page served by GitHub Pages |
| `package.json` | Dependencies and scripts |

## 🚀 Run Locally

With Node.js and npm installed, run the following commands.

```bash
git clone https://github.com/anahita-valipour/react-pricing-plans.git
cd react-pricing-plans
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run lint` to check the code, `npm run build` to create a production build, and `npm run preview` to preview it.

## 🎯 Learning Goals

- Share state between components using props and callbacks.
- Use controlled inputs and conditional rendering for immediate feedback.
- Render FAQ entries with `map()` and track the open answer by index.
- Adapt a multi-column layout to smaller screens with media queries.

## 📄 Project Scope

This front-end practice project uses sample prices. The billing label can show both month and year even when prices change. The confirmation button does not submit data or process payments. Refreshing the page resets the form.

## 👩‍💻 Author

**Anahita Valipour** · [GitHub](https://github.com/anahita-valipour)
