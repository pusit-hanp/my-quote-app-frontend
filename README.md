# My Quote & Voting App - Frontend

A web application for viewing, adding, voting on, and searching quotes. Built with Next.js and React using TypeScript.

## Features

- **User Authentication:**
  - User Registration
  - User Login (JWT Authentication)
- **Quote Management:**
  - Display a list of quotes
  - Add new quotes via a dedicated form
  - Vote on quotes (one vote per user per quote)
    - Vote button visually disables and changes text after a vote.
- **Search & Interaction:**
  - Search quotes by content or author (with debounced input for smooth typing)
  - Filter quotes (backend supports, frontend integration pending UI)
  - Sort quotes (backend supports, frontend integration pending UI)

## Technologies Used

- **Frontend Framework:** Next.js (React)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Hooks:** React Hooks (`useState`, `useEffect`, `useCallback`), custom `useDebounce` hook
- **Routing:** Next.js Router
- **API Client:** Standard Fetch API

## Getting Started

Follow these instructions to get the frontend application up and running on your local machine.

### Prerequisites

- Node.js (LTS version recommended) & npm (or Yarn)
- Git
- **The Backend API must be running.** (See [My Quote & Voting App - Backend](https://github.com/pusit-hanp/my-quote-app-backend))

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/pusit-hanp/my-quote-app-frontend
    cd my-quote-app-frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # or yarn install
    ```

### Configuration

1.  Create a `.env.local` file in the root of the `my-quote-app-frontend` directory:
    ```
    NEXT_PUBLIC_BACKEND_URL=http://localhost:3000
    ```
    (Ensure this matches the port your backend is running on.)

### Running the Application

1.  **Start the backend server first** (refer to the backend's README for detailed instructions).
2.  **Start the frontend development server:**
    ```bash
    npm run dev
    # or yarn dev
    ```
3.  Open your browser and navigate to `http://localhost:3001` (or the port indicated in your terminal).

## Backend Repository

- (https://github.com/your-username/my-quote-app-backend)
