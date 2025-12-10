## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

cd starred

2. Install dependencies:

npm install

3. Set up the database:

npm run db:setup

This will:

- Generate Prisma Client
- Create the SQLite database (`prisma/app.db`)
- Run all migrations

4. Run the development server:

npm run dev

this will run in dev enviroment

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

NOTE: There is no contect on home page therefore it will always re-route to job search.
