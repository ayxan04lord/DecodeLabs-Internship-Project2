// In-memory data store for articles
// In production, this would be a database

let articles = [
  {
    id: 1,
    title: "Getting Started with Node.js",
    content:
      "Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. It allows you to run JavaScript on the server side, making it perfect for building scalable network applications.",
    author: "John Doe",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: 2,
    title: "Express.js Best Practices",
    content:
      "Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. Learn the best practices for building scalable APIs.",
    author: "Jane Smith",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: 3,
    title: "REST API Design Principles",
    content:
      "REST (Representational State Transfer) is an architectural style for designing networked applications. It relies on a stateless, client-server, cacheable communications protocol. Understanding REST principles is crucial for modern API development.",
    author: "Bob Johnson",
    createdAt: new Date("2024-02-01"),
  },
];

// Counter for generating new IDs
let nextId = 4;

module.exports = {
  // Get all articles
  getAll: () => articles,

  // Get article by ID
  getById: (id) => articles.find((article) => article.id === id),

  // Create new article
  create: (articleData) => {
    const newArticle = {
      id: nextId++,
      ...articleData,
      createdAt: new Date(),
    };
    articles.push(newArticle);
    return newArticle;
  },

  // Get next ID (for testing purposes)
  getNextId: () => nextId,
};
