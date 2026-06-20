# React Basics Repository

A comprehensive collection of React learning projects covering fundamental concepts to intermediate topics. This repository contains multiple mini-projects designed to help developers understand and practice various React concepts.

## 📚 Table of Contents

- [Overview](#overview)
- [Projects](#projects)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Projects](#running-projects)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

This repository serves as a learning hub for React development, featuring 11 different projects that progressively introduce React concepts from basic to intermediate levels. Each project is self-contained with its own dependencies and can be run independently.

### Learning Path

1. **Static Components** → amazon, netflix, profile-card
2. **State Management** → counter3, dynamic-app
3. **Props & Component Composition** → react-props-demo, figure-gallery
4. **Forms & Validation** → form
5. **Data Fetching** → data-fetcher
6. **Routing** → routing-app
7. **Complete Application** → to-do-list

## 📁 Projects

### 1. **amazon**
Amazon-inspired e-commerce landing page showcasing static component design.
- **Topics**: Component structure, CSS styling, Image handling
- **Key Features**: Navigation bar, Product cards, Responsive layout
- **Start**: `cd amazon && npm start`

### 2. **counter3**
A dynamic counter application with increment, decrement, and custom step functionality.
- **Topics**: useState hook, Event handling, State management
- **Key Features**: Increment/Decrement buttons, Custom step values, Reset functionality
- **Start**: `cd counter3 && npm start`

### 3. **data-fetcher**
Application that fetches and displays user data from an API with search functionality.
- **Topics**: API integration, useEffect hook, Data fetching, Filtering
- **Key Features**: Fetch from JSONPlaceholder API, Search/filter data, Error handling, Loading states
- **Start**: `cd data-fetcher && npm start`

### 4. **dynamic-app**
Simple application demonstrating real-time text display based on user input.
- **Topics**: Controlled components, Event listeners, useState
- **Key Features**: Input field, Real-time text display, Dynamic updates
- **Start**: `cd dynamic-app && npm start`

### 5. **figure-gallery**
Dynamic image loader/gallery component demonstrating list rendering.
- **Topics**: Array mapping, Component lists, Dynamic rendering
- **Key Features**: Image list rendering, Dynamic component creation
- **Start**: `cd figure-gallery && npm start`

### 6. **form**
Complete form validation application with real-time error checking.
- **Topics**: Form handling, Validation, State management, Error handling
- **Key Features**: Name/Email/Password validation, Real-time error display, Password visibility toggle, Form submission
- **Start**: `cd form && npm start`

### 7. **netflix**
Netflix-inspired landing page with a modern UI design.
- **Topics**: Component design, CSS styling, Responsive layout
- **Key Features**: Navigation, Hero section, Call-to-action buttons, Responsive design
- **Start**: `cd netflix && npm start`

### 8. **profile-card**
Reusable profile card component displaying user information.
- **Topics**: Component reusability, Props passing, Component design
- **Key Features**: Profile picture, Name, Bio, Card styling
- **Start**: `cd profile-card && npm start`

### 9. **react-props-demo**
Demonstration of React props with Header and Footer components.
- **Topics**: Props, Component communication, Data passing
- **Key Features**: Props passing from parent to child, Multiple component composition
- **Start**: `cd react-props-demo && npm start`

### 10. **routing-app**
Multi-page application using React Router for navigation.
- **Topics**: React Router, Navigation, Multi-page apps, Route parameters
- **Key Features**: Navigation bar, Multiple routes, Page transitions, URL-based navigation
- **Start**: `cd routing-app && npm start`

### 11. **to-do-list**
Complete todo list application with add, delete, and mark complete functionality.
- **Topics**: Advanced state management, Array operations, Local data management
- **Key Features**: Add tasks, Delete tasks, Mark as complete, Dynamic list updates
- **Start**: `cd to-do-list && npm start`

## 🛠 Prerequisites

Before running any project, ensure you have the following installed:

- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher) - comes with Node.js
- **Git** (optional, for cloning the repository)

Check versions:
```bash
node --version
npm --version
```

## 📦 Installation

### Clone the Repository
```bash
git clone https://github.com/yourusername/react-basics.git
cd react-basics
```

### Install Dependencies for a Project
Navigate to any project directory and install dependencies:
```bash
cd <project-name>
npm install
```

Or install all projects at once (from root directory):
```bash
for dir in */; do cd "$dir" && npm install && cd ..; done
```

## 🚀 Running Projects

### Run a Single Project
```bash
cd <project-name>
npm start
```

The app will open in your browser at `http://localhost:3000`

### Available Scripts

In each project directory, you can run:

- **`npm start`** - Runs the app in development mode
- **`npm test`** - Launches the test runner
- **`npm build`** - Builds the app for production
- **`npm eject`** - Ejects from Create React App (⚠️ irreversible)

## 📂 Project Structure

Each project follows the standard Create React App structure:

```
project-name/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js
│   ├── App.css
│   ├── App.test.js
│   ├── index.js
│   ├── index.css
│   ├── setupTests.js
│   ├── reportWebVitals.js
│   ├── assets/          (if applicable)
│   └── components/      (if applicable)
├── package.json
├── README.md
└── .gitignore
```

## 🔧 Technologies Used

- **React** (v19.2.5) - UI library
- **React DOM** (v19.2.5) - React rendering
- **React Router DOM** - Routing (routing-app)
- **Create React App** - Build tool & development environment
- **JavaScript ES6+** - Modern JavaScript
- **CSS3** - Styling
- **Testing Library** - Testing utilities

### Dependencies by Project

All projects include:
- react
- react-dom
- react-scripts
- web-vitals
- @testing-library/react
- @testing-library/jest-dom
- @testing-library/user-event
- @testing-library/dom

Plus specific dependencies:
- **routing-app**: react-router-dom

## 💡 Learning Outcomes

After working through these projects, you'll understand:

✅ React component structure and best practices
✅ State management with hooks (useState, useEffect)
✅ Props and component communication
✅ Event handling and controlled components
✅ Conditional rendering
✅ List rendering and keys
✅ Forms and validation
✅ API integration and data fetching
✅ React Router and navigation
✅ CSS styling in React
✅ Error handling and edge cases

## 🚦 Getting Started Checklist

- [ ] Install Node.js and npm
- [ ] Clone this repository
- [ ] Choose a project to start with (suggest starting with `counter3`)
- [ ] `cd` into the project directory
- [ ] Run `npm install`
- [ ] Run `npm start`
- [ ] Explore the code and make changes
- [ ] See changes hot-reload in the browser
- [ ] Read the individual project README for more details

## 📖 Recommended Learning Order

1. **counter3** - Learn state with useState
2. **dynamic-app** - Learn controlled components
3. **profile-card** - Learn props
4. **react-props-demo** - Learn props composition
5. **figure-gallery** - Learn array rendering
6. **netflix** & **amazon** - Learn styling & layout
7. **form** - Learn form handling & validation
8. **data-fetcher** - Learn API integration
9. **routing-app** - Learn routing
10. **to-do-list** - Build a complete app
11. **profile-card** - Polish your skills

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork this repository
2. Create a new branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Commit your changes (`git commit -am 'Add some improvement'`)
5. Push to the branch (`git push origin feature/improvement`)
6. Create a Pull Request

## ❓ Troubleshooting

### Port 3000 Already in Use
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### React not Rendering
- Ensure `ReactDOM.render()` is called in index.js
- Check browser console for errors
- Verify public/index.html has `<div id="root"></div>`

## 📝 License

This repository is open source and available under the MIT License.

## 👨‍💻 Author

Created as a React learning resource for beginners and intermediate developers.

## 🔗 Useful Resources

- [React Official Documentation](https://react.dev)
- [Create React App Documentation](https://create-react-app.dev)
- [React Router Documentation](https://reactrouter.com)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [MDN Web Docs - React](https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Client-side_JavaScript_frameworks/React)

---

**Happy Learning! 🎉**
