export const mermaidTemplates = [
  {
    id: "flowchart",
    name: "Flowchart",
    description: "Architecture and workflows",
    code: `flowchart TD
    A[Client] --> B[Server]
    B --> C[(Database)]`,
  },
  {
    id: "sequence",
    name: "Sequence diagram",
    description: "API and service interactions",
    code: `sequenceDiagram
    Client->>Server: Request
    Server->>Database: Query
    Database-->>Server: Data
    Server-->>Client: Response`,
  },
  {
    id: "state",
    name: "State diagram",
    description: "States and transitions",
    code: `stateDiagram-v2
    [*] --> Draft
    Draft --> Published
    Published --> Draft`,
  },
  {
    id: "er",
    name: "ER diagram",
    description: "Database relationships",
    code: `erDiagram
    USER ||--o{ BLOG : writes
    USER {
        string name
        string email
    }
    BLOG {
        string title
        string content
    }`,
  },
  {
    id: "class",
    name: "Class diagram",
    description: "Object-oriented architecture",
    code: `classDiagram
    class User {
        +String name
        +login()
    }
    class Admin {
        +deleteBlog()
    }
    User <|-- Admin`,
  },
  {
    id: "mindmap",
    name: "Mind map",
    description: "Ideas and concepts",
    code: `mindmap
  root((Application))
    Frontend
      React
      Tailwind
    Backend
      Next.js
      MongoDB`,
  },
];

export const mermaidCheatSheet = [
  { syntax: "A[Server]", description: "Rectangle" },
  { syntax: "A(Server)", description: "Rounded node" },
  { syntax: "A[(Database)]", description: "Database" },
  { syntax: "A{Condition?}", description: "Decision" },
  { syntax: "A --> B", description: "Arrow" },
  { syntax: "A -.-> B", description: "Dotted arrow" },
  { syntax: "A -->|Label| B", description: "Labelled arrow" },
  { syntax: "flowchart TD", description: "Top to bottom" },
  { syntax: "flowchart LR", description: "Left to right" },
];