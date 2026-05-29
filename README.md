# AVL Tree Visualizer

A full-stack interactive app that visualizes AVL (balanced Binary Search Tree) operations — insertions, deletions, and step-by-step traversal animations — with real-time rebalancing feedback.

## Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Backend  | Java 17, Spring Boot 3.2, Maven     |
| Frontend | React 19, Vite 6, plain SVG         |

---

## Project structure

```
java-tp/
├── avl-backend/          ← Spring Boot (port 8080)
│   ├── pom.xml
│   └── src/main/java/com/avltree/avlbackend/
│       ├── AvlBackendApplication.java
│       ├── model/
│       │   ├── TreeNode.java
│       │   ├── NodeDTO.java
│       │   └── TreeResponse.java
│       ├── service/
│       │   └── AVLTreeService.java
│       └── controller/
│           └── AVLTreeController.java
│
└── avl-frontend/         ← React + Vite (port 3000)
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── api.js          ← fetch helpers
        ├── treeLayout.js   ← SVG position calculations
        └── TreeSVG.jsx     ← SVG rendering component
```

---

## Prerequisites

- **Java 17+** and **Maven 3.8+**
- **Node.js 18+** and **npm**

---

## Setup & running

### 1. Backend

```bash
cd avl-backend
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`.

### 2. Frontend

```bash
cd avl-frontend
npm install       # only needed the first time
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## REST API

All endpoints return a `TreeResponse` JSON object containing the current tree structure.

| Method | Endpoint                              | Body / Params            | Description               |
|--------|---------------------------------------|--------------------------|---------------------------|
| POST   | `/api/tree/insert`                    | `{"value": 42}`          | Insert a value            |
| POST   | `/api/tree/delete`                    | `{"value": 42}`          | Delete a value            |
| GET    | `/api/tree/traversal?type=preorder`   | `type` = preorder \| inorder \| postorder | Traversal |
| GET    | `/api/tree/search?value=42`           | —                        | Search for a value        |
| DELETE | `/api/tree/clear`                     | —                        | Clear the entire tree     |

### Example response

```json
{
  "root": {
    "value": 30,
    "height": 3,
    "left": {
      "value": 20,
      "height": 2,
      "left": { "value": 10, "height": 1 },
      "right": { "value": 25, "height": 1 }
    },
    "right": {
      "value": 40,
      "height": 2,
      "right": { "value": 50, "height": 1 }
    }
  },
  "rotations": ["LL:30"],
  "traversal": [10, 20, 25, 30, 40, 50]
}
```

---

## Features

- **AVL auto-balancing** — LL, LR, RL, RR rotations performed automatically on insert/delete
- **Rotation highlighting** — rotation pivot nodes flash purple with a label showing the case type
- **Traversal animation** — each node in the sequence lights up at 300 ms intervals; the result sequence scrolls below the tree and individual items highlight as they're visited
- **Height badges** — small `h<n>` label on each node showing its AVL height
- **Search** — highlights the result with a green (found) or red (not found) badge
- **Load sample tree** — one-click demo that inserts 7 values triggering an AVL rotation

---

## AVL rotation reference

| Case | Trigger                             | Fix              |
|------|-------------------------------------|------------------|
| LL   | Left-heavy, left child left-heavy   | Single right     |
| LR   | Left-heavy, left child right-heavy  | Left then right  |
| RR   | Right-heavy, right child right-heavy| Single left      |
| RL   | Right-heavy, right child left-heavy | Right then left  |
