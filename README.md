<div align="center">
    <img src="./public/github-banner.png" alt="Qassem — Expenses, shared fairly" width="100%" />
</div>


## About

**Qassem** is a room-based bill-splitting app that helps groups track shared expenses and see how much each person owes—without signing up or creating an account. Create a room, share the room ID, and start adding expenses together.

- **No authentication required:** Jump straight into splitting expenses with a room ID.
- **Equal split calculations:** Tracks total expenses and divides costs evenly across active participants.
- **Currency:** Tunisian dinar (TND).

## Features

| Feature | Description |
| :--- | :--- |
| **Create a room** | Start a shared expense room with a room name and unique ID. |
| **Join a room** | Join an existing group using its room ID. |
| **Expense management** | Add and remove expense items as they come up. |
| **Participant tracking** | Keep track of everyone in the room as people join and leave. |
| **Automatic split math** | View total spend and each participant's equal share at a glance. |
| **Automatic room cleanup** | Rooms are designed to be removed once everyone leaves. |
| **Responsive UI & themes** | Works on desktop and mobile with light and dark mode support. |

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/), [React](https://react.dev/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling & UI** | [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) |
| **Database & ORM** | [PostgreSQL](https://www.postgresql.org/), [Prisma](https://www.prisma.io/), [Neon](https://neon.tech/) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (compatible with the project's Next.js version)
- `npm`
- A PostgreSQL database (such as [Neon](https://neon.tech/))

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and set your database connection string:

   ```env
   DATABASE_URL="your-postgresql-connection-string"
   ```

4. Apply database migrations:

   ```bash
   npx prisma migrate deploy
   ```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## How It Works

1. Create a room and choose a room ID.
2. Share the room ID with your group.
3. Everyone joins the room using that ID.
4. Add expenses as they happen.
5. Qassem calculates the total and splits it evenly among current participants.
6. When everyone leaves, the room is designed to clean up automatically.

## Project Status

**Qassem is no longer actively maintained.**

This project is shared as-is with no guarantee of ongoing maintenance, support, or future updates. Feel free to inspect the code or use it as a starting point for your own work.

## Usage & Attribution

You are free to use, study, copy, modify, and redistribute this code for personal or commercial projects.

**Attribution is required when using or redistributing the code:**

- Credit **Qassem** as the original project.
- Link back to the original repository: `<repository-url>`.
- Preserve existing copyright and attribution notices in source files.
- Note significant modifications when sharing derivative versions.

This is a custom permission notice rather than a standard open-source license. Include this attribution notice (or an equivalent one) when redistributing.

## Acknowledgements

Built as an independent project. Thanks to the creators and maintainers of the open-source libraries and tools behind it.