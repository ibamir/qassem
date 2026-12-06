<p align="center">
  <img src="./public/github-banner.svg" alt="Qassem Banner" width="100%" />
</p>

# Qassem

A simple, no-login bill-splitting app for group expenses in **TND** (Tunisian Dinar), built with Next.js, React, Tailwind CSS, Prisma, and PostgreSQL.

**Live:** [useqassem.vercel.app](https://useqassem.vercel.app)

> **Status:** Qassem is feature-complete. No further feature work is planned.

## Screenshots

<details>
<summary><strong>Desktop Screenshots</strong> — Room &amp; Expense Views (Light &amp; Dark)</summary>
<br />

| Light Mode | Dark Mode |
| :---: | :---: |
| **Room View**<br>![Qassem Desktop Room View — Light](./public/screenshot-desktop.png) | **Room View**<br>![Qassem Desktop Room View — Dark](./public/screenshot-desktop-dark.png) |
| **Expense View**<br>![Qassem Desktop Expense View — Light](./public/screenshot-desktop-expense.png) | **Expense View**<br>![Qassem Desktop Expense View — Dark](./public/screenshot-desktop-expense-dark.png) |

</details>

<details>
<summary><strong>Mobile Screenshots</strong> — Room &amp; Expense Views (Light &amp; Dark)</summary>
<br />

| Light Mode | Dark Mode |
| :---: | :---: |
| **Room View**<br>![Qassem Mobile Room View — Light](./public/screenshot-mobile.png) | **Room View**<br>![Qassem Mobile Room View — Dark](./public/screenshot-mobile-dark.png) |
| **Expense View**<br>![Qassem Mobile Expense View — Light](./public/screenshot-mobile-expense.png) | **Expense View**<br>![Qassem Mobile Expense View — Dark](./public/screenshot-mobile-expense-dark.png) |

</details>

## Features

| Feature | Description |
| :--- | :--- |
| **No Authentication** | Create or join a shared room right away without signing up or logging in. |
| **Expense Tracking** | Add and delete expenses inside a shared room with amounts in TND. |
| **Equal Split Calculation** | Divides the room total by the number of participants. Shares are rounded up to the next 0.01 TND so the group never underpays. |
| **Live Updates** | Changes made by one participant appear on everyone else's screen within about 4 seconds (polling, see [Design Decisions](#design-decisions)). |
| **Anonymous Participants** | Each browser is counted once per room, even after refreshes or rejoining. Opening a room link counts you automatically. |
| **Room Lifecycle** | A room is deleted when its last participant leaves, or after 30 days without activity. |
| **Theme & Sound Feedback** | Includes light/dark theme support and toast notifications with sound cues. |

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework** | <kbd>[Next.js](https://nextjs.org/)</kbd> <kbd>[React](https://react.dev/)</kbd> |
| **Language** | <kbd>[TypeScript](https://www.typescriptlang.org/)</kbd> |
| **Styling & UI** | <kbd>[Tailwind CSS](https://tailwindcss.com/)</kbd> <kbd>[shadcn/ui](https://ui.shadcn.com/)</kbd> |
| **Database & ORM** | <kbd>[PostgreSQL](https://www.postgresql.org/)</kbd> <kbd>[Prisma](https://www.prisma.io/)</kbd> <kbd>[Neon](https://neon.tech/)</kbd> |

## Data Model

| Table | Purpose |
| :--- | :--- |
| `rooms` | One row per room: ID, title, creation time, and last activity time. |
| `participants` | One row per browser in a room, keyed by `(room, client ID)`. The row count is the participant count. Deleted with the room. |
| `expenses` | One row per expense, linked to its room. Deleted with the room. |

## Design Decisions

**No accounts, but participants are still counted correctly.** Each browser generates a random ID and keeps it in `localStorage`. The server stores one `participants` row per room and browser, so joining twice, refreshing, or opening the room link does not count the same browser twice. Joining and leaving are idempotent: leaving twice does nothing the second time. The ID is not authentication. It cannot follow a person across devices or after storage is cleared, and anyone could fake one.

**The room ID is the only access control.** Anyone who has the ID can view the room, add expenses, and delete expenses. Room IDs are chosen by the creator and must be 6 to 32 characters of lowercase letters, numbers, and hyphens, which keeps them URL-safe and not trivially guessable. Every expense write and delete is scoped to its room (`deleteMany({ where: { id, roomId } })`), so knowing an expense ID alone is not enough to delete it from another room.

**Rooms are cleaned up in two ways.** A room is deleted when its last participant taps **Leave room**, using a conditional delete that only runs if no participants remain. Rooms with no activity for 30 days are deleted automatically, which covers rooms abandoned by closing the tab. There is no background job, so the cleanup runs whenever a new room is created.

**Live updates use polling, not push.** The room page is a server component that reads the room, its participant count, and its expenses from PostgreSQL. A small client component (`live-refresh.tsx`) calls `router.refresh()` every 4 seconds while the tab is visible, and once more when the tab becomes visible again. This avoids WebSockets and any extra service or environment variable. The cost is a delay of up to about 4 seconds and one server render per visible tab per interval.

**Deleting an already-deleted expense is reported, not treated as an error.** If two people delete the same expense, the second request matches no row. The action returns `reason: 'not_found'`, the client shows an "Already deleted" toast, and the list refreshes.

## Known Limitations

- **Closing a tab does not leave the room.** A participant counts until they tap **Leave room**, so the per-person share assumes everyone who joined is still splitting the bill. Abandoned rooms are removed after 30 days of inactivity.
- **Clearing browser storage or switching devices counts as a new participant.** The anonymous ID lives in `localStorage` and cannot be recovered.
- **Updates are not instant.** Other participants see changes after the next 4-second poll.
- **Equal split only.** There is no per-person or custom split.
- **The room ID is the only protection.** Share it only with the people you want in the room.
- **Amounts are floating-point numbers**, stored as such and displayed rounded to 2 decimals.

## Environment Variables & Credentials

No user login or authentication credentials are required to use the app. Database access is configured via environment variables in `.env`:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | Yes | PostgreSQL connection string (e.g., Neon pooled connection URL) used by Prisma. |

Example `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/qassem?sslmode=verify-full"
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
**Role:** Shows how the client calls server actions and how Prisma reads, writes, and deletes data in PostgreSQL.

```mermaid
%%{init: { 'flowchart': { 'curve': 'linear', 'nodeSpacing': 55, 'rankSpacing': 130 } }}%%
flowchart LR
  entry["Create / join<br/>[landing-page/content.tsx]"]
  mount["Join on open<br/>[join-on-mount.tsx]"]
  add["Add expense<br/>[add-box.tsx]"]
  list["Expense list<br/>[display-cards.tsx]"]
  leave["Leave room<br/>[leaveRoomButton.tsx]"]
  room["Room route<br/>[page.tsx]"]
  actions["Server actions<br/>[actions.ts]"]
  prisma["Prisma client<br/>[prisma.ts]"]
  pg["PostgreSQL<br/>rooms, participants, expenses"]

  entry -->|"addRoom / joinRoom"| actions
  mount -->|"joinRoom"| actions
  add -->|"addExpense"| actions
  list -->|"deleteExpense"| actions
  leave -->|"leaveRoom"| actions
  room -->|"query room, count, expenses"| prisma
  actions -->|"uses"| prisma
  prisma -.->|"reads / writes / deletes"| pg
```

### 3. Participants & Room Lifecycle
**Role:** Shows how an anonymous browser ID becomes a participant, and how rooms are removed.

```mermaid
%%{init: { 'flowchart': { 'curve': 'linear', 'nodeSpacing': 50, 'rankSpacing': 100 } }}%%
flowchart LR
  id["Browser ID<br/>[client-id.ts]"]
  create["Create room<br/>[addRoom]"]
  join["Join or open room<br/>[joinRoom]"]
  leave["Leave room<br/>[leaveRoom]"]
  parts["participants rows"]
  rooms["rooms row"]
  stale["Stale cleanup<br/>30 days idle"]

  id -->|"random ID in localStorage"| create
  id --> join
  id --> leave
  create -->|"creates"| rooms
  create -->|"first participant"| parts
  join -->|"upsert, no duplicates"| parts
  leave -->|"deletes own row"| parts
  leave -->|"deletes room if empty"| rooms
  create -->|"runs on creation"| stale
  stale -->|"deletes idle rooms"| rooms
```

### 4. Live Updates Between Participants
**Role:** Shows how a change made by one participant reaches everyone else's screen.

```mermaid
%%{init: { 'flowchart': { 'curve': 'linear', 'nodeSpacing': 50, 'rankSpacing': 120 } }}%%
flowchart LR
  a["Participant A<br/>[add-box.tsx]"]
  actions["Server actions<br/>[actions.ts]"]
  pg["PostgreSQL"]
  refresh["Live refresh<br/>[live-refresh.tsx]"]
  room["Room route<br/>[page.tsx]"]
  b["Participant B screen"]

  a -->|"add / delete expense"| actions
  actions -.->|"writes"| pg
  refresh -->|"router.refresh() every 4s"| room
  room -.->|"queries"| pg
  room -->|"fresh data"| b
```

### 5. Shared Layout, Theme & Sound System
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
│   │   ├── join-on-mount.tsx
│   │   ├── leaveRoomButton.tsx
│   │   ├── live-refresh.tsx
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
│   ├── client-id.ts
│   ├── prisma.ts
│   ├── sound-cuelume.ts
│   └── sound.tsx
├── prisma/
│   ├── migrations/
│   └── schema.prisma
└── public/
    ├── github-banner.png
    ├── screenshot-desktop.png
    └── screenshot-mobile.png
```

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/ibamir/qassem.git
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

## License

Licensed under the **MIT License**. See the [LICENSE](./LICENSE) file for details.