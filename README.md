# Nucleus: An Interactive DNA Explorer

Nucleus is a visually stunning, educational web application designed to teach the fundamentals of molecular biology. It presents a beautifully rendered, interactive model of a DNA double helix. Users can explore the structure by hovering over and clicking on its constituent parts, such as the sugar-phosphate backbone, nitrogenous bases (A, T, C, G), and hydrogen bonds. When a component is selected, a detailed, university-level description appears in an elegant side panel, providing in-depth information. The application prioritizes a clean, professional aesthetic with a sophisticated color palette, clear typography, and smooth, delightful micro-interactions, creating an engaging and effective learning experience.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/SampleBias/gNucleus)

## Key Features

*   **Interactive DNA Model:** A beautiful and responsive SVG-based visualization of a DNA double helix.
*   **Detailed Information Panel:** Click on any part of the DNA strand to view in-depth, university-level descriptions.
*   **Smooth Animations & Transitions:** Built with Framer Motion for a delightful and polished user experience.
*   **Responsive Design:** Flawless layout and functionality across all device sizes, from mobile to desktop.
*   **Modern UI/UX:** A clean, minimalist design inspired by modern textbooks, with a focus on readability and user engagement.
*   **Efficient State Management:** Uses Zustand for lightweight, fast, and scalable client-side state management.

## Technology Stack

*   **Frontend:**
    *   [React](https://react.dev/)
    *   [TypeScript](https://www.typescriptlang.org/)
    *   [Vite](https://vitejs.dev/)
    *   [Tailwind CSS](https://tailwindcss.com/)
    *   [shadcn/ui](https://ui.shadcn.com/)
*   **State Management:**
    *   [Zustand](https://zustand-demo.pmnd.rs/)
*   **Animation:**
    *   [Framer Motion](https://www.framer.com/motion/)
*   **Backend & Deployment:**
    *   [Hono](https://hono.dev/) on [Cloudflare Workers](https://workers.cloudflare.com/)
    *   [Cloudflare Durable Objects](https://developers.cloudflare.com/durable-objects/) for persistence (if needed).

## Getting Started

Follow these instructions to get a local copy up and running for development and testing purposes.

### Prerequisites

*   [Node.js](https://nodejs.org/) (v18 or later)
*   [Bun](https://bun.sh/) package manager
*   [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) logged into your Cloudflare account.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd nucleus-dna-explorer
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

3.  **Run the development server:**
    This command starts the Vite frontend server and the Wrangler dev server for the Hono backend concurrently.
    ```bash
    bun dev
    ```

The application should now be running locally, typically at `http://localhost:3000`.

## Project Structure

*   `src/`: Contains all the frontend React application code.
    *   `pages/`: Main page components.
    *   `components/`: Reusable React components, including the DNA model and information panel.
    *   `lib/`: Utility functions and static data.
    *   `store/`: Zustand state management store.
*   `worker/`: Contains the backend Hono application code that runs on Cloudflare Workers.
*   `shared/`: TypeScript types and data structures shared between the frontend and backend.

## Development

The application is designed as a single-page application. All development for the user interface and interactivity happens within the `src` directory.

*   **Content:** All scientific descriptions for the DNA components are stored in `src/lib/dna-data.ts`.
*   **State:** The global application state (e.g., which DNA component is selected) is managed in `src/store/dna-store.ts`.
*   **Styling:** Styling is handled with Tailwind CSS. Custom theme configurations, including colors and animations, can be found in `tailwind.config.js`.

## Deployment

This project is configured for seamless deployment to Cloudflare Pages.

1.  **Build the project:**
    This command bundles the frontend application and the worker code.
    ```bash
    bun build
    ```

2.  **Deploy to Cloudflare:**
    Run the deploy command using the Wrangler CLI. This will publish your application to your Cloudflare account.
    ```bash
    bun deploy
    ```

Alternatively, you can deploy directly from your GitHub repository using the button below.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/SampleBias/gNucleus)