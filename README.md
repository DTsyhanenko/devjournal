# DevJournal

**Explore. Learn. Build.**

DevJournal is a responsive developer blog built with React and TypeScript. It provides articles about modern web development, software engineering and development tools, together with an interactive comment system.

The project was developed as part of a Full Stack Developer training program to demonstrate modern frontend development, component-based architecture and REST API integration.

## Features

### Articles

- Dynamic article retrieval from a REST API
- Article overview sorted by publication date
- Individual article detail pages
- Case-insensitive article title search
- Category-based filtering
- Client-side pagination with 10 articles per page
- Dynamic article count
- Author information and estimated reading time

### Authentication

- Demo account selection
- Login and logout functionality
- Global authentication state using React Context
- Session persistence using localStorage
- Authentication-dependent navigation

### Comments

- Article-specific comment retrieval
- Create, read, update and delete operations
- Client-side comment ownership checks
- Comment validation
- Deletion confirmation
- Immediate UI updates after successful API requests
- Comment persistence through JSON Server

### User Interface

- GitHub-inspired dark theme
- Responsive desktop, tablet and mobile layouts
- Reusable UI components
- Mobile navigation
- Loading, error and empty states
- Custom 404 page
- Keyboard navigation and accessibility attributes

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| TypeScript | Static typing |
| Vite | Development server and build tool |
| React Router | Client-side routing |
| JSON Server | Mock REST API |
| CSS Modules | Component-scoped styling |
| Lucide React | Interface icons |
| ESLint | Static code analysis |
| Git and GitHub | Version control and project management |

## Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git

The project was developed using Node.js 24.

### Installation

Clone the repository:

```bash
git clone https://github.com/DTsyhanenko/devjournal.git
cd devjournal
```

Install the project dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the project root using `.env.example` as a reference:

```env
VITE_API_URL=http://localhost:3001
```

### Start the Backend

Open a terminal and run:

```bash
npm run server
```

The REST API is available at:

`http://localhost:3001`

JSON Server is included as a development dependency, so a separate global installation is not required.

### Start the Frontend

Open a second terminal and run:

```bash
npm run dev
```

The application is normally available at:

`http://localhost:5173`

Both the frontend and backend must be running.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run server` | Start JSON Server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build locally |

## Project Architecture

```text
devjournal/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── db.json
├── .env.example
├── package.json
└── README.md
```

### Architectural Principles

- Separation of concerns
- Component-based architecture
- Reusable and typed component interfaces
- Unidirectional data flow
- Centralized API communication
- Immutable state updates
- Derived values instead of redundant state
- Component-scoped styling

### State Management

Local component state is managed using React's `useState` hook.

Shared authentication state is provided through React Context and accessed through a custom `useAuth` hook.

Derived values such as filtered articles, sorted articles and pagination results are calculated from existing state rather than stored separately.

## Data Model

The application uses four resources stored in `db.json`.

| Resource | Responsibility |
|---|---|
| Articles | Article content and metadata |
| Categories | Article categorization |
| Users | Authors and demo user accounts |
| Comments | Article discussions |

### Relationships

- One category can contain multiple articles.
- One user can author multiple articles.
- One article can contain multiple comments.
- One user can create multiple comments.

## REST API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/articles` | Retrieve all articles |
| GET | `/articles/:id` | Retrieve an individual article |
| GET | `/categories` | Retrieve categories |
| GET | `/users` | Retrieve users |
| GET | `/comments?_where=...` | Retrieve article-specific comments |
| POST | `/comments` | Create a comment |
| PATCH | `/comments/:id` | Update a comment |
| DELETE | `/comments/:id` | Delete a comment |

API communication is organized into dedicated service modules using a generic, typed fetch function with centralized HTTP error handling.

## Design

The interface uses a dark, GitHub-inspired visual style with consistent colors, typography, spacing and reusable CSS variables.

| Design Token | Color |
|---|---|
| Background | `#0D1117` |
| Surface | `#161B22` |
| Elevated surface | `#21262D` |
| Border | `#30363D` |
| Primary | `#3FB950` |
| Primary text | `#E6EDF3` |
| Secondary text | `#8B949E` |
| Error | `#F85149` |

## Development Workflow

The project was developed incrementally using a structured Git and GitHub workflow:

- GitHub Issues for task planning
- Dedicated feature branches
- Conventional Commits
- Pull requests for feature integration
- Incremental functional testing
- ESLint and production build verification
- Final regression testing

## Quality Assurance

The following areas were verified through manual testing:

- Navigation and routing
- Article retrieval and rendering
- Search, filtering and pagination
- Login and logout
- Session persistence
- Comment CRUD operations
- Client-side ownership checks
- Loading, error and empty states
- Responsive layouts
- Keyboard navigation
- Production build and preview

## Technical Limitations

DevJournal is an educational application and is not intended for production use in its current state.

- JSON Server is used as a mock backend.
- Authentication is simulated through demo account selection.
- Password verification and server-side authorization are not implemented.
- User session data stored in localStorage can be manipulated.
- Comment ownership is checked on the client side.
- Article filtering and pagination are performed client-side.
- API response types are not validated at runtime.
- Functional testing was performed manually; automated test suites are not included.

## Future Improvements

- Production-ready backend and database
- Secure authentication and authorization
- Server-side filtering and pagination
- Automated unit and integration tests
- Runtime API response validation
- Article administration
- Live deployment

## Author

Dmytro Tsyhanenko

Developed as part of a Full Stack Developer training program.