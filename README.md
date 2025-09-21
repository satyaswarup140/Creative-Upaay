# Creative Upaay Dashboard

A responsive task dashboard built with React, Redux, and Tailwind CSS, designed for managing tasks with filters, search, status badges, and an intuitive UI.

---

## 🛠️ Features

- Task listing with **status**: Completed, Pending, Overdue  
- Filter tasks by status  
- Search tasks by title  
- Responsive grid layout (mobile / tablet / desktop)  
- Stylish UI: cards, gradients, hover effects  
- Redux state management  
- Local persistent state (optional, if using localStorage)  
- Friendly “no tasks” state with call-to-action

---

## 📁 Project Structure

```text
creative-upaay-dashboard/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── TaskCard.jsx
│   │   ├── FilterBar.jsx
│   │   └── ... (other UI components)
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   └── NotFound.jsx
│   ├── redux/
│   │   ├── store.js
│   │   └── tasksReducer.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── index.jsx
├── package.json
└── README.md

🚀 Getting Started
These instructions will help you set up and run the project locally.

Prerequisites
. Node.js (v16 or later recommended)
. npm or yarn

Installation
1. Clone the repo
git clone https://github.com/satyaswarup140/Creative-Upaay.git
cd Creative-Upaay

2. Install dependencies
npm install

3. (Optional) If using Tailwind CSS, ensure it's set up correctly:
.tailwind.config.js present
.postcss.config.js with:

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

. Your global.css should begin with:
@tailwind base;
@tailwind components;
@tailwind utilities;

4. Start the development server
   npm start

5. Open http://localhost:3000 in your browser.

⚙ Usage
. Use the filter dropdown to show only tasks with specific status.
. Use the search box to filter by title.
. When no tasks are found, a call-to-action button (“Add New Task”) appears.
. You can extend: add a form/modal to add tasks, add delete/edit, persist tasks via backend, etc.

🧪 Technologies Used
| Technology   | Purpose                              |
| ------------ | ------------------------------------ |
| React        | UI components                        |
| Redux        | State management                     |
| Tailwind CSS | Utility-first CSS, styling           |
| React-icons  | Icons used in Navbar, TaskCard, etc. |

✅ Future Improvements
. Add Add Task modal or dedicated page
. Add functionality to delete or edit tasks
. Persist state in localStorage or backend API
. Add user authentication
. Better animations / transitions
. Dark mode support

📄 License
Specify your license here (MIT, GPL, etc.), if any.