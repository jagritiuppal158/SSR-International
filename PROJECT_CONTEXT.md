# PROJECT_CONTEXT.md

## Product
- Name: Bloomluxe
- One-line description: Premium/luxury perfume ecommerce website with cart, wishlist, checkout
- Target users: Online perfume shoppers looking for a premium buying experience
- Core problem being solved: Selling perfume products online with a high-end brand feel

## Current Phase
- Maturity level: Prototype (frontend-only, no backend yet)
- Risk tier: Medium (will handle payment info at checkout once backend is added — flag this now so future backend work treats payment/auth with proper rigor)

## Tech Stack
- Frontend: React + TypeScript + Vite + Tailwind CSS + React Router + Zustand + Framer Motion
- Backend: FastAPI (not yet built — planned)
- Database: TBD (not yet decided — flag this as an open decision)
- Auth: TBD (not yet built — planned)
- Hosting: TBD

## Architecture Summary
Frontend-only React SPA right now. Pages: Home, Shop/Listing, Product Detail, Cart, Wishlist, Checkout. Cart/wishlist state currently in Zustand (client-side only, no persistence). Backend will replace mock data in src/data/mockProducts.ts with real API calls, and Zustand actions will call real endpoints instead of local-only state.

## Current Task
None currently. Awaiting backend integration or auth instructions.

## Completed
- Project scaffold (Vite + React + TS + Tailwind + Router)
- Design system (colors, fonts) configured
- Created `PROJECT_CONTEXT.md` and `TODO.md`
- Updated mock product data schema (camelCase) to mirror future FastAPI response
- Built core e-commerce pages (Shop, Product Detail, Cart, Wishlist, Checkout)
- Wired Zustand state to pages (Cart and Wishlist logic)
- Built Hero scroll-scrubbed image sequence animation using canvas

## Key Decisions
- Chose Zustand over Redux/Context for cart/wishlist state — simpler API, less boilerplate
- Mock data lives in src/data/mockProducts.ts until backend exists
- Mock data schema uses camelCase to align with typical frontend practices; FastAPI backend should serialize accordingly (e.g., via Pydantic aliases)

## Constraints
- No backend yet — frontend must work fully on mock data for now
- Must stay swappable to real API later without major restructuring

## Known Issues / Tech Debt
- Cart/wishlist state is NOT persisted (resets on refresh) — acceptable for now, must fix when backend/auth is added
- No real payment integration yet

## RULES FOR AI AGENTS
- Read this file first, every session.
- Do not change architecture (state management, folder structure, routing approach) without flagging it to me first.
- Do not add new dependencies without listing them and why.
- Implement only what's explicitly requested — no unrelated refactors.
- Always show a plan before writing code for anything non-trivial.
- Never invent business logic — ask if acceptance criteria are unclear.
- Flag security/privacy/cost-relevant decisions instead of deciding silently (especially anything checkout/payment-related).
