# CivicGuide 2026: The Smart Election Assistant

A highly dynamic, intelligent, and interactive civic engagement application powered by Google Gemini and deeply integrated with Google Services.

---

## 🔹 1. Chosen Vertical: Civic Tech & Voter Education

**The Problem:** The election process is often complex, fragmented, and confusing. Citizens frequently struggle with varying local regulations, dispersed polling location data, hallucinated news, and rigid timelines.  
**The Solution (Our Chosen Vertical):** We chose to build a **Civic Tech & Voter Education** platform. The goal is to provide a single, trustworthy, and interactive surface where citizens can confidently prepare for elections without partisan bias. We achieve this by blending verified, real-time data with accessible design and intelligent dialogue.

---

## 🔹 2. Approach and Logic

The core philosophy behind CivicGuide is the **"Architecture of Trust."** We designed a toolset that bridges the gap between static government websites and dynamic user needs.

### 🧠 Logic Architecture:
1.  **Objective Intelligence over Opinion:** The foundation of the system is a highly constrained AI model (`Gemini 3.1 Pro`). Our system prompts explicitly forbid political bias, ensuring the AI acts purely as an educational civic process guide.
2.  **Grounded Reality (RAG/Live Search):** Instead of relying solely on pre-trained knowledge, the logic enforces **Google Search Grounding** within the Gemini SDK. If a user asks about *today's* election results or a specific state's registration deadline, the model retrieves live data, parses it, and returns factual information.
3.  **Proactive Assistance:** We do not just tell users what to do; we integrate it into their lives. Static dates are converted into dynamic Google Calendar events. Generalized location requests are formatted into Google Maps deep links.
4.  **Semantic Design:** Applying the *Geometric Balance* design system allows the information to breathe. Visual hierarchy (Typography, distinct cards, tooltips) visually separates actionable tasks from informational text, reducing cognitive load for the user.

---

## 🔹 3. How the Solution Works

CivicGuide operates through an interconnected set of interactive modules:

### ⚡ Module 1: The Live Election Desk (Google Search Grounded)
- **Function:** Displays real-time aggregations of current races and ballot measures.
- **How it works:** On mount (or manual refresh), the `LiveResults` component dispatches a deterministic prompt to Gemini (with `temperature: 0.1` and `tools: [{ googleSearch: {} }]`). Gemini queries Google Search for the latest election outcomes, formats the findings into a strict JSON schema, and the UI dynamically renders those results into an animated tracking board.

### 🤖 Module 2: Interactive Chat Assistant (Gemini 3.1 Pro)
- **Function:** Answers specific, localized user queries about voting.
- **How it works:** Users interact via a continuous conversational interface. The `geminiService` maintains the message history. The system prompt strongly guides the AI to remain non-partisan and helpful. By utilizing Google Search Grounding, the assistant can answer dynamic questions like, *"What do I need to bring to vote in Texas tomorrow?"* accurately. 

### 📅 Module 3: Active Timeline & Google Calendar Integration
- **Function:** Visualizes critical deadlines and turns them into active events.
- **How it works:** Deadlines are displayed in a sequential timeline. Each item generates a customized `calendar.google.com/calendar/render` URL intent. Clicking "Add to Google Calendar" allows the user to immediately save a push notification for that deadline to their personal agenda.

### 🗺️ Module 4: Polling & Candidate Deep Links
- **Function:** Bridges the app to Google Maps and Google Search for spatial and deep research needs.
- **How it works:** "Find Polling Place" formulates a localized query for the `Google Maps Search API / Intent`. "Research Candidates" directs the user to a curated Google Search intent for their local ballot measures, preventing the app from needing to ingest thousands of local county databases.

### 💡 Module 5: Contextual Tooltips
- **Function:** Explains complex civic terminology without cluttering the UI.
- **How it works:** A bespoke `Tooltip` component wraps complex terms (e.g., "Non-Partisan", "Ballot Measures"). On hover or focus, it reveals accessible, simple definitions.

---

## 🔹 4. Assumptions Made

To ensure smooth operation within the scope of this project, the following assumptions were made:

1.  **Environment Variables:** The application assumes the presence of a valid `process.env.GEMINI_API_KEY` injected seamlessly by the host environment (AI Studio/Vite).
2.  **Modern Browser Capabilities:** The user is operating a modern web browser with JavaScript enabled, capable of supporting ES Modules, React 19, and CSS Variables/Tailwind v4 features. 
3.  **Local vs. Server-Side Execution:** The current application uses a client-side architecture for immediate preview delivery. For a true production deployment handling PII or sensitive API keys, the `geminiService.ts` calls would be abstracted behind a Node/Express backend layer (which the ecosystem is prepared to support).
4.  **Network Availability:** Live results and intelligent chat assume a stable internet connection. Fallbacks are visually integrated (error states, "Connection Error" alerts) if the fetch fails.
5.  **Language and Location:** The tool currently defaults to generic US-based civic logic and English terminology, assuming the primary target audience resides within the United States electoral system.

---

### Evaluation Alignment Overview
- **Code Quality:** Modular React components, separated API services, Vitest unit tests.
- **Security:** Strict prompt engineering, safe JSON parsing, standard HTTPS intents.
- **Efficiency:** Skeleton loaders (`AnimatePresence`), state management via hooks, modular CSS.
- **Testing:** Implemented `vitest` with `jsdom` testing for component stability.
- **Accessibility:** High contrast, ARIA labels, `aria-live` for dynamic chat updates, visual focus indicators.
- **Google Services:** Gemini AI, Search Grounding, Google Calendar Intents, Google Maps Intents.
