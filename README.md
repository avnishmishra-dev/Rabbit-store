# Rabbit Store

Rabbit Store is a work-in-progress e-commerce project. The repository is organized so the frontend and backend can be developed together as functionality is added.

## Project status

- **Frontend:** React and Vite storefront UI, including a home page, product displays, login and registration screens, and a cart drawer.
- **Backend:** Not implemented yet. The `backend` directory is currently empty.
- **Data and actions:** Product, cart, search, login, and registration behavior is currently demo-only. There is no API, database, real authentication, or checkout yet.

This README describes the current state of the project and will be updated as features are implemented.

## Project structure

```text
Rabbit store/
├── backend/   # Backend will be added here
├── frontend/  # React + Vite application
└── README.md  # Project-wide documentation
```

## Run the frontend locally

Install [Node.js](https://nodejs.org/) with npm, then run:

```bash
cd frontend
npm install
npm run dev
```

Vite prints a local URL in the terminal; open it in your browser.

## Frontend checks

Run these commands from the `frontend` directory:

```bash
npm run build
npm run lint
```

The build creates production files in `frontend/dist`. This generated output is not source code and is ignored by Git.

## Development

Work on the storefront in `frontend/` and add backend code in `backend/` when backend development begins. Commit and push changes from the project root so both parts remain in the same GitHub repository. Never commit passwords, API keys, or `.env` files.
