<p align="center">
  <img src="./public/github-banner.png" alt="Qassem Banner" width="100%" />
</p>

# Qassem

A simple, no-login bill-splitting app for group expenses in **TND** (Tunisian Dinar), built with Next.js, React, Tailwind CSS, Prisma, and PostgreSQL.

> **Status:** Qassem is **no longer maintained**. No further updates, bug fixes, or feature additions are planned.

## Screenshots

<details>
<summary>Desktop Screenshot</summary>

<br />

![Qassem Desktop View](./public/screenshot-desktop.png)

</details>

<details>
<summary>Mobile Screenshot</summary>

<br />

![Qassem Mobile View](./public/screenshot-mobile.png)

</details>

## Features

| Feature | Description |
| :--- | :--- |
| **No Authentication** | Create or join a shared room right away without signing up or logging in. |
| **Expense Tracking** | Add and delete expenses inside a shared room with amounts in TND. |
| **Equal Split Calculation** | Automatically calculates each participant's equal share from recorded expenses. |
| **Room Lifecycle** | Participants can leave a room, and empty rooms are removed from the database. |
| **Theme & Sound Feedback** | Includes light/dark theme support and toast notifications with sound cues. |

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework** | <kbd>[Next.js](https://nextjs.org/)</kbd>   <kbd>[React](https://react.dev/)</kbd> |
| **Language** | <kbd>[TypeScript](https://www.typescriptlang.org/</kbd>) |
| **Styling & UI** | <kbd>[Tailwind CSS](https://tailwindcss.com/)</kbd>   <kbd>[shadcn/ui](https://ui.shadcn.com/)<kbd> |
| **Database & ORM** | <kbd>[PostgreSQL](https://www.postgresql.org/)</kbd>   <kbd>[Prisma](https://www.prisma.io/)</kbd>   <kbd>[Neon](https://neon.tech/)</kbd> |

## Environment Variables & Credentials

No user login or authentication credentials are required to use the app. Database access is configured via environment variables in `.env`:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | Yes | PostgreSQL connection string (e.g., Neon pooled connection URL) used by Prisma. |

Example `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/qassem?sslmode=require"
```

> **Note:** Never commit real credentials or production connection strings to version control.

## Architecture

### 1. Room Entry & Expense Flow
**Role:** Shows how participants create or join a room, view or manage expenses and equal splits, and leave a room.

```mermaid
%%{init: { 'flowchart': { 'curve': 'linear', 'nodeSpacing': 50, 'rankSpacing': 120 } }}%%
flowchart LR
  people["Participants"]
  home["Home route<br/>[page.tsx]"]
  entry["Create / join<br/>[content.tsx]"]
  room["Room route<br/>[page.tsx]"]
  dash["Room dashboard<br/>[content.tsx]"]
  add["Add expense<br/>[add-box.tsx]"]
  list["Expense list<br/>[display-cards.tsx]"]
  split["Equal split<br/>[result.tsx]"]
  leave["Leave room<br/>[leaveRoomButton.tsx]"]

  people -->|"open app"| home -->|"renders"| entry
  people -->|"open room"| room -->|"renders"| dash
  dash -->|"renders"| add
  dash -->|"renders"| list
  dash -->|"renders"| split
  people -->|"record / manage"| add
  people -->|"view split"| split
  people -->|"leave room"| leave
```

### 2. Server Actions & Database Persistence
**Role:** Shows how room actions, room queries, and Prisma read, write, and delete data in PostgreSQL.

```mermaid
%%{init: { 'flowchart': { 'curve': 'linear', 'nodeSpacing': 55, 'rankSpacing': 130 } }}%%
flowchart LR
  entry["Create / join<br/>[content.tsx]"]
  add["Add expense<br/>[add-box.tsx]"]
  list["Expense list<br/>[display-cards.tsx]"]
  leave["Leave room<br/>[leaveRoomButton.tsx]"]
  room["Room route<br/>[page.tsx]"]
  actions["Room actions<br/>[actions.ts]"]
  prisma["Prisma client<br/>[prisma.ts]"]
  pg["PostgreSQL"]

  entry -->|"create / join"| actions
  add -->|"add expense"| actions
  list -->|"delete expense"| actions
  leave -->|"leave room"| actions
  room -->|"query room"| prisma
  actions -->|"uses"| prisma
  prisma -.->|"reads / writes / deletes"| pg
```

### 3. Shared Layout, Theme & Sound System
**Role:** Shows how the root layout wires up global navigation, light/dark theme controls, toast notifications, and sound cues.

```mermaid
%%{init: { 'flowchart': { 'curve': 'linear', 'nodeSpacing': 50, 'rankSpacing': 120 } }}%%
flowchart LR
  layout["App layout<br/>[layout.tsx]"]
  theme_prov["Theme setup<br/>[theme-provider.tsx]"]
  header["Global header<br/>[header.tsx]"]
  theme_toggle["Theme controls<br/>[theme-toggle.tsx]"]
  toaster["Toaster provider<br/>[toaster-provider.tsx]"]
  toast["Toast system<br/>[toast.tsx]"]
  effects["Toast effects<br/>[toast-effects.ts]"]
  variants["Toast variants<br/>[toast-variants.ts]"]
  sound_cues["Sound cues<br/>[sound-cuelume.ts]"]
  sound["Sound provider<br/>[sound.tsx]"]

  layout -->|"configures"| theme_prov
  layout -->|"renders"| header -->|"renders"| theme_toggle
  layout -->|"renders"| toaster -->|"renders"| toast
  toast -->|"uses effects"| effects
  toast -->|"uses variants"| variants
  toast -->|"plays cues"| sound
  toaster -->|"provides sound"| sound
  toaster -->|"configures cues"| sound_cues -->|"implements player"| sound
```

## Project Structure

```text
├── app/
│   ├── actions.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── room/[roomId]/page.tsx
├── components/
│   ├── expensePage/
│   │   ├── add-box.tsx
│   │   ├── content.tsx
│   │   ├── display-cards.tsx
│   │   ├── header.tsx
│   │   ├── leaveRoomButton.tsx
│   │   └── result.tsx
│   ├── landing-page/content.tsx
│   ├── theme/
│   │   ├── theme-provider.tsx
│   │   └── theme-toggle.tsx
│   ├── toaster/toaster-provider.tsx
│   ├── ui/
│   │   ├── toast-effects.ts
│   │   ├── toast-variants.ts
│   │   └── toast.tsx
│   └── header.tsx
├── lib/
│   ├── prisma.ts
│   ├── sound-cuelume.ts
│   └── sound.tsx
└── public/
    ├── github-banner.png
    ├── screenshot-desktop.png
    └── screenshot-mobile.png
```

## Getting Started

1. Clone the repository:

```bash
git clone [https://github.com/ibamir/qassem.git](https://github.com/ibamir/qassem.git)
cd qassem
```

2. Install dependencies:

```bash
npm install
```

3. Configure your `.env` file with your PostgreSQL connection string (`DATABASE_URL`).

4. Run Prisma migrations and start the development server:

```bash
npx prisma migrate deploy
npm run dev
```

## Contributing & License

Because this project is no longer maintained, new features and active issue triage are not planned.

Licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

## Project Status

> **Note:** Qassem is **no longer maintained**. No further updates, bug fixes, or feature additions are planned.