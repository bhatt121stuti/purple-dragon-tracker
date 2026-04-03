# 🐉 Project: The Purple Dragon Expense Tracker
**Author:** Stuti  
**Course:** Interaction Design
**Objective:** To build a robust, client-side CRUD application with a focus on data visualization and mobile responsiveness.

---

### ✨ Project Overview
The **Purple Dragon Tracker** is a personalized financial management tool that addresses the psychological friction of expense logging. By gamifying the "Logbook" into a "Dragon's Hoard," this application encourages consistent financial habits. My goal was to create a clean, accessible interface that delivers a seamless user experience (UX) across all devices.

### 🛠 Technical Stack & Architecture
As a developer, I prioritized a **Client-Side Heavy Architecture** to ensure speed and privacy.
* **Frontend:** Semantic HTML5 to ensure accessibility (A11y).
* **Styling:** Custom CSS3 utilizing Flexbox and Media Queries for a "Mobile-First" approach.
* **Logic:** Vanilla JavaScript (ES6+). I chose not to use frameworks (like React) to demonstrate my mastery of the Document Object Model (DOM).
* **Data Persistence:** Browser `LocalStorage` API. I opted for this over a traditional SQL/NoSQL database to guarantee offline functionality and zero-latency data retrieval.
* **Deployment:** CI/CD via GitHub Pages.

### 🚀 Key Features
* **Full CRUD Lifecycle:** Users can **C**reate (Add), **R**ead (View List), and **D**elete entries with real-time UI updates.
* **Dynamic Data Filtering:** Implemented a filtering algorithm that allows users to segment their "Hoard" by categories (Food, Transport, Fun, Other).
* **Analytics & Trends:** A dedicated "Monthly Expenditure" table that parses date strings to provide a longitudinal view of spending habits.
* **Responsive UI:** The application uses fluid layouts to remain fully compatible with smartphones, tablets, and desktops.

### 📂 Folder Structure
* `index.html` - Application skeleton and DOM structure.
* `style.css` - Visual design system and responsive breakpoints.
* `script.js` - Core logic, event listeners, and LocalStorage management.
* `README.md` - Technical documentation and project rubrics.

### 🧠 Challenges & Learning Outcomes
1.  **Algorithmic Grouping:** The most significant technical hurdle was implementing the "Monthly Breakdown." I had to write a logic block that iterates through the data array, slices the ISO date strings, and aggregates totals into a new object map. This was a great exercise in data manipulation.
2.  **Responsive Design:** Ensuring the "Add to Hoard" button and inputs remained tap-friendly on mobile required careful use of `box-sizing: border-box` and `min-height` properties.
3.  **State Management:** Managing the "Source of Truth" (the `myExpenses` array) while keeping it synchronized with the browser's `localStorage` was essential for preventing data loss upon page refresh.

### 🛡 Code Quality & Security
* **Validation:** Basic input sanitization is included to prevent `NaN` values and empty entries.
* **Code Style:** I followed consistent naming conventions (camelCase) and modularized my functions (e.g., `updateScreen`, `saveAndRefresh`) to keep the codebase maintainable and readable.