// Article routes
const express = require("express");
const router = express.Router();
const articlesData = require("../data/articles");
const { validateArticle, sanitizeArticle } = require("../middleware/validate");

/**
 * GET /api/articles
 * Returns all articles
 */
router.get("/", (req, res) => {
  try {
    const articles = articlesData.getAll();
    res.status(200).json({
      success: true,
      data: articles,
      message: "Articles retrieved successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Internal server error",
      details: [error.message]
    });
  }
});

/**
 * GET /api/articles/:id
 * Returns a single article by ID
 */
router.get("/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);

    // Validate ID is a number
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid article ID",
        details: ["Article ID must be a valid number"]
      });
    }

    const article = articlesData.getById(id);

    if (!article) {
      return res.status(404).json({
        success: false,
        error: "Article not found",
        details: [`No article found with ID: ${id}`]
      });
    }

    res.status(200).json({
      success: true,
      data: article,
      message: "Article retrieved successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Internal server error",
      details: [error.message]
    });
  }
});

/**
 * POST /api/articles
 * Creates a new article
 * Body: { title, content, author }
 */
router.post("/", (req, res) => {
  try {
    const { title, content, author } = req.body;

    // Validate input
    const validation = validateArticle({ title, content, author });

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        details: validation.errors
      });
    }

    // Sanitize input
    const sanitized = sanitizeArticle({ title, content, author });

    // Create article
    const newArticle = articlesData.create(sanitized);

    res.status(201).json({
      success: true,
      data: newArticle,
      message: "Article created successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Internal server error",
      details: [error.message]
    });
  }
});

module.exports = router;
