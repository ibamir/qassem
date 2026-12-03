<p align="center">
  <img src="./public/github-banner.svg" alt="Qassem Banner" width="100%" />
</p>

# Qassem

A simple, no-login bill-splitting app for group expenses in **TND** (Tunisian Dinar), built with Next.js, React, Tailwind CSS, Prisma, and PostgreSQL.

**Live:** [useqassem.vercel.app](https://useqassem.vercel.app)

> **Status:** Qassem is feature-complete. No further feature work is planned.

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
| **Equal Split Calculation** | Divides the room total by the number of participants. Shares are rounded up to the next 0.01 TND so the group never underpays. |
| **Live Updates** | Changes made by one participant appear on everyone else's screen within about 4 seconds (polling, see [Design Decisions](#design-decisions)). |
| **Room Lifecycle** | Participants can leave a room, and a room is deleted when the last participant leaves. |
| **Theme & Sound Feedback** | Includes light/dark theme support and toast notifications with sound cues. |

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework** | <kbd>[Next.js](https://nextjs.org/)</kbd> <kbd>[React](https://react.dev/)</kbd> |
| **Language** | <kbd>[TypeScript](https://www.typescriptlang.org/)</kbd> |
| **Styling & UI** | <kbd>[Tailwind CSS](https://tailwindcss.com/)</kbd> <kbd>[shadcn/ui](https://ui.shadcn.com/)</kbd> |
| **Database & ORM** | <kbd>[PostgreSQL](https://www.postgresql.org/)</kbd> <kbd>[Prisma](https://www.prisma.io/)</kbd> <kbd>[Neon](https://neon.tech/)</kbd> |

## Design Decisions

**No accounts.** A room is identified only by its room ID, and anyone who has the ID can view the room, add expenses, and delete expenses. This keeps joining to a single step. Because the ID is the only access control, every expense write and delete is scoped to the room (`deleteMany({ where: { id, roomId } })`), so knowing an expense ID alone is not enough to delete it from another room.

**Participants are counted, not tracked.** With no accounts there is no identity to track, so the app keeps a counter: it goes up when someone joins and down when someone taps **Leave room**. When the counter reaches zero, the room is deleted with a conditional delete, so a room that gained a participant in the meantime is not removed. A heartbeat-based presence system would also catch closed tabs, but it needs an extra table, a timer on every client, and a cleanup job, which is more than a small no-login app justifies. The consequences are listed under [Known Limitations](#known-limitations).

**Live updates use polling, not push.** The room page is a server component that reads the room and its expenses from PostgreSQL. A small client component (`live-refresh.tsx`) calls `router.refresh()` every 4 seconds while the tab is visible, and once more when the tab becomes visible again. This avoids WebSockets and any extra service or environment variable. The cost is a delay of up to about 4 seconds and one server render per visible tab per interval.

**Deleting an already-deleted expense is reported, not treated as an error.** If two people delete the same expense, the second request matches no row. The action returns `reason: 'not_found'`, the client shows an "Already deleted" toast and refreshes the list.

## Known Limitations

- **Closed tabs are not detected.** A room is deleted only when its last participant explicitly taps **Leave room**. Rooms abandoned by closing the tab remain in the database until removed manually.
- **The participant count affects the split.** The per-person share is the total divided by the participant counter. A participant who closes the tab without leaving keeps the count high, which lowers everyone's share until the room ends.
- **Updates are not instant.** Other participants see changes after the next 4-second poll.
- **Equal split only.** There is no per-person or custom split.
- **The room ID is the only protection.** Share it only with the people you want in the room.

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

### 3. Live Updates Between Participants
**Role:** Shows how a change made by one participant reaches everyone else's screen.

```mermaid
%%{init: { 'flowchart': { 'curve': 'linear', 'nodeSpacing': 50, 'rankSpacing': 120 } }}%%
flowchart LR
  a["Participant A<br/>[add-box.tsx]"]
  actions["Room actions<br/>[actions.ts]"]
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

### 4. Shared Layout, Theme & Sound System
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