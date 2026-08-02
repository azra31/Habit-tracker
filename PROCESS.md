# Process Documentation: Habit Tracker

## 1. Initial Approach & Setup
- **Goal:** Build a functional Habit Tracker web site using an iterative dialogue with AI.
- **Initial Plan:** Start with a basic single-page application (HTML/CSS/JS), test core functionalities, and iteratively add data persistence and UI improvements.

---

## 2. AI Tools Used
- **ChatGPT and Gemini:** Used for code generation, bug fixing, and structuring markdown files.

## 3. Iterative Workflow & Prompts

### Iteration 1: Base Application Setup
- **Prompt:** "Create a single-page HTML application for a Habit Tracker where users can add habits, mark them as done, or delete them. Use dark mode CSS."
- **AI Output:** A basic single-file HTML/CSS/JS page with habit input and simple checkboxes.
- **Evaluation:** The visual design was decent, but refreshing the page deleted all entered habits.

### Iteration 2: Adding LocalStorage Persistence
- **Prompt:** "Modify the JavaScript code so that habits are saved in browser localStorage and stay saved after refreshing the page."
- **AI Output:** Updated JS code with `localStorage.setItem()` and `localStorage.getItem()`.
- **Evaluation:** Data persisted correctly, but deleting a habit threw an error in the console.

### Iteration 3: Bug Fixing & Progress Counter
- **Prompt:** "Fix the deletion error in JavaScript. Also, add a progress counter at the top showing the percentage of completed habits (e.g., 'Completed: 2/5')."
- **AI Output:** Fixed the event handler for deletion and added dynamic progress calculation.
- **Evaluation:** Functioned properly. Tested manually by adding, completing, and deleting multiple habits.

---

## 4. Human Oversight & Verification
- **Code Review:** Manually inspected the generated JavaScript code to ensure no unnecessary external dependencies were loaded.
- **Testing:** Tested app behavior when `localStorage` is empty vs. when it contains previous data.
- **Manual Tweaks:** Manually adjusted CSS padding and colors for better visual alignment on mobile screens.

---

## 5. Challenges & Lessons Learned
- **What Worked Well:** AI was extremely fast at writing repetitive boilerplate code and standard DOM manipulation functions.
- **What Didn't Work:** The first response lacked state management, causing data loss on refresh. And it did not show us the result we wanted. Every activity we wrote, it did not count as activity. We needed to fix JavaScript code. You can find screenshots in folder 'Screenshots'.
- **Key Takeaways:** Vibe coding requires clear requirement prompts and strict human testing; accepting the very first output without checking often leads to missing features or edge-case bugs.