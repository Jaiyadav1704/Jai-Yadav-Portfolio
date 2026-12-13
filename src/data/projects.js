// To add a screenshot: put the image in /public/screenshots and set its `src`,
// for example src: "/screenshots/kanban-board.png". While src is null, a placeholder shows.
export const projects = [
  {
    id: "kanban",
    name: "Kanban Task Management App",
    summary:
      "A Trello-style task management app with shared workspaces, boards, tasks and comments, featuring JWT authentication and role-based workspace access control.",
    stack: {
      backend: ["Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "JWT"],
      frontend: ["React 19", "React Router", "Context API", "Tailwind CSS", "Axios", "Vite"],
    },
    links: {
      demo: "https://kaban-app-z4h6.vercel.app/",
      github: "https://github.com/Jaiyadav1704/Kaban-App",
    },
    description:
    "A full-stack Kanban application where users can create workspaces, collaborate with members, organize tasks across boards and columns using drag-and-drop, assign tasks, track priorities and due dates, and discuss work through comments.",
    built: [
      "Developed REST APIs for authentication, workspaces, membership, boards, columns, tasks and comments using Node.js and Express.",
      "Designed relational PostgreSQL models with Prisma, using foreign keys, unique constraints and cascading relations to manage application data.",
      "Implemented JWT authentication with protected API routes and middleware to identify and authenticate users.",
      "Built a React frontend with reusable components, client-side routing, Context API, Axios integration and responsive Tailwind CSS layouts.",
      "Implemented workspace-level authorization, task assignment and task updates, with owner-specific deletion permissions.",
      "Implemented drag-and-drop task movement between Kanban columns, with backend validation and automatic task position updates.",
      
    ],
    howItWorks: {
      dataModel:
        "A workspace has one owner and multiple members. Each workspace contains boards, each board is created with three default columns (Todo, Doing, Done), each column holds tasks, and each task can have an assignee and comments.",
      steps: [
        "Users authenticate through registration and login; JWT middleware identifies the user on protected API requests.",
        "Workspace access is checked through ownership or membership, while board and task access is verified through their parent workspace relationships.",
        "Unauthorized resource lookups return 404, while owner-only actions return 403 when attempted by members.",
        "Task operations validate workspace access, ensure target columns belong to the same board when moving tasks, and restrict assignees to workspace members.",
      ],
      permissions: {
        rows: [
          { action: "View workspaces, boards, tasks and comments", owner: true, member: true },
          { action: "Create boards, tasks and comments", owner: true, member: true },
          { action: "Edit, assign and move tasks", owner: true, member: true },
          { action: "Delete boards and tasks", owner: true, member: false },
          { action: "Add or remove workspace members", owner: true, member: false },
          { action: "Delete the workspace", owner: true, member: false },
        ],
        note: "Workspace access is enforced on the backend, preventing users outside a workspace from accessing its protected resources by manipulating API IDs.",
      },
    },
    // Kanban project
    screenshots: [
      { src: "/Screenshots/kanban-board.png", alt: "Kanban board with tasks in Todo, Doing and Done columns" },
      { src: "/Screenshots/kanban-members.png", alt: "Workspace members and the manage members dialog" },
      { src: "/Screenshots/kanban-api-403.png", alt: "API response refusing a member's attempt to delete a board" },
    ],
  },


{
    id: "chat",
    name: "Real-Time Chat Application",
    summary:
      "A full-stack one-to-one messaging application with JWT authentication, persistent conversations, protected APIs and real-time message delivery.",
    stack: {
      backend: ["Node.js", "Express.js", "PostgreSQL", "Socket.IO", "JWT", "bcrypt", "pg"],
      frontend: ["React.js", "React Router", "Axios", "Socket.IO Client", "CSS"],
    },
    
    links: {
      demo: "https://chat-app-fs.vercel.app/",
      github: "https://github.com/Jaiyadav1704/Chat-App-FS.git",
    },
    description:
      "A full-stack messaging application where authenticated users can discover other users, start one-to-one conversations, exchange messages and receive updates in real time.",
    built: [
      "REST APIs for user authentication, user lookup, conversation management and persistent message operations.",
      "Relational PostgreSQL schema for users, conversations and messages, integrated through pg and parameterized SQL queries.",
      "JWT-based authentication with bcrypt password hashing, protected backend routes and frontend route protection.",
      "React chat interface with Axios API integration, conversation history, message state management and real-time updates through Socket.IO.",
    ],
    howItWorks: {
      dataModel:
        "Three relational PostgreSQL tables for users, conversations and messages, connected through foreign keys and queried using parameterized SQL.",
      steps: [
        "Users register and log in through REST APIs. Passwords are hashed with bcrypt, while JWT authentication protects chat endpoints.",
        "Users can discover other registered users and start one-to-one conversations, reusing an existing conversation when available.",
        "Messages are stored in PostgreSQL through REST APIs and retrieved in chronological order to maintain conversation history.",
        "Connected users join Socket.IO rooms identified by their user IDs, allowing new messages to be delivered directly to the recipient in real time.",
      ],
      permissions: null,
    },
    // Chat project
    screenshots: [
      { src: "/Screenshots/chat-realtime.png", alt: "Two users chatting in real time in separate windows" },
      { src: "/Screenshots/chat-list.png", alt: "Conversation list and open chat" },
      { src: "/Screenshots/chat-websocket.png", alt: "Socket.IO message frames in the browser's network tools" },
    ],
}
]