# Vue Comments System

> Comment system built with Vue.js 3, Vite, and localStorage persistence

![Badge](https://img.shields.io/badge/Vue.js_3-4FC08D?style=flat-square\&logo=vuedotjs\&logoColor=white)
![Badge](https://img.shields.io/badge/Vite-646CFF?style=flat-square\&logo=vite\&logoColor=white)
![Badge](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square\&logo=javascript\&logoColor=black)
![Badge](https://img.shields.io/badge/localStorage-000000?style=flat-square\&logo=javascript\&logoColor=white)
![Badge](https://img.shields.io/badge/License-MIT-yellow?style=flat-square\&logo=open-source-initiative\&logoColor=white)

---

## 📌 Overview

This project is a simple comment system developed with Vue.js 3 and Vite.
The application allows users to add, display, and remove comments while persisting the data using the browser's localStorage API.
It was created as a frontend practice project focused on component-based architecture, state management with composables, and reactive user interfaces using the Vue.js ecosystem.

## 🛠️ Technologies

* **Vue.js 3** — Progressive JavaScript framework for building user interfaces
* **Vite** — Fast development and build tool for Vue applications
* **JavaScript (ES6+)** — Main programming language used in the project
* **localStorage** — Browser storage API used for data persistence

## 📁 Project Structure

```bash id="k8m2vr"
.
├── src/
│   ├── components/
│   │   ├── Comments.vue        # Main comments component
│   │   └── FormToDo.vue        # Comment form component
│   │
│   ├── composables/
│   │   └── useComments.js      # Shared state and logic
│   │
│   ├── assets/
│   │   ├── base.css            # Base styles
│   │   └── main.css            # Main application styles
│   │
│   ├── App.vue                 # Root component
│   └── main.js                 # Application entry point
│
├── package.json                # Project dependencies and scripts
├── vite.config.js              # Vite configuration
├── README.md                   # Project documentation
└── LICENSE                     # Project license
```

## 🚀 Getting Started

Clone the repository:

```bash id="x3q7na"
git clone https://github.com/LuizBMJ/vue-comments-system.git
```

Navigate to the project folder:

```bash id="m6p1tk"
cd vue-comments-system
```

Install the dependencies:

```bash id="q4v9ls"
npm install
```

Start the development server:

```bash id="t2n8wy"
npm run dev
```

Generate the production build:

```bash id="r7x5fa"
npm run build
```

Preview the production build locally:

```bash id="z1k4mq"
npm run preview
```

## 📄 License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).
