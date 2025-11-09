# Rajesh Assignment

Single-page responsive React application that recreates the Varnan Films home experience from the EZ Labs assignment brief. The build matches the shared Figma for desktop while refining the mobile flow, and includes the fully validated contact form wired to the provided backend.

Live deployment: **https://rajesh-assignment.vercel.app/**

## Key Features

- *Pixel-conscious UI* inspired by the Figma reference with tailored tweaks on mobile and tablet.
- *Responsive layouts* across phone, tablet, small laptop, and desktop breakpoints using Tailwind CSS.
- *Contact form integration* with the https://vernanbackend.ezlab.in/api/contact-us/ endpoint, including:
  - Required-field, email, and phone validation.
  - Loading and error handling.
  - Success acknowledgement (Form Submitted) and form reset.
- *Client-side routing* for all sections: Home, About Us, Our Story (About Team), Services, and Contact.
- *Reusable code structure* with modular pages, components, and extracted assets.
- *Postman collection* (postman_collection.json) capturing the contact API request.

## Technology Stack

- *Framework:* React 19 on Vite
- *Routing:* react-router-dom
- *Styling:* Tailwind CSS
- *TypeScript:* Strict typing across components and API helpers

## Getting Started

### Prerequisites

- Node.js 18+ (Node 20 recommended per Vite guidance)
- npm (bundled with Node) or pnpm/yarn if preferred

### Installation

bash
git clone <repo-url>
cd rajesh-assignment
npm install


### Development

bash
npm run dev


This starts Vite on http://localhost:5173.

### Production Build

bash
npm run build
npm run preview   # optional: smokescreen the prod bundle locally


## Contact Form Integration

- *Endpoint:* POST https://vernanbackend.ezlab.in/api/contact-us/
- *Payload:*

  json
  {
    "name": "Test user",
    "email": "testuser@gmail.com",
    "phone": "+91 98736 84567",
    "message": "This is a message"
  }
  

- *Validation Rules:*
  - All fields required.
  - Email must pass regex check.
  - Phone accepts numbers with optional +, spaces, or dashes and minimum length 7.
- *Success State:* API 200 response displays “Form Submitted” and clears the form.
- *Failure State:* API errors surface as inline error text without clearing inputs.
- *Postman:* The request template lives at postman_collection.json.

## Project Structure


src/
  api/           # isolated API helpers (contact POST)
  components/    # shared UI (Hero, Navbar)
  pages/         # route-level pages: Home sections, About Us, About Team, Service, Contact
  index.css      # Tailwind directives + global styles
  main.tsx       # React bootstrap with Router
postman_collection.json


## Deployment Notes

- Vite outputs a static bundle compatible with Vercel/Netlify/GitHub Pages.
- To deploy on Vercel:
  1. Create a project linked to this repository.
  2. Use the default Vite build command (npm run build) and output directory (dist).
  3. Ensure the rewrite rule is present (already committed).

## Assignment Checklist

- [x] Responsive single-page layout mirroring the provided design.
- [x] Contact form with validation and live API integration.
- [x] Optional UX polish: animated tapes, stacked stats, responsive typography.
- [x] Deployable artifact + routing configuration.
- [x] Postman dump included alongside the codebase.