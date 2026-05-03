// Validation middleware for article data

/**
 * Validates article input data
 * @param {Object} data - The article data to validate
 * @returns {Object} - { isValid: boolean, errors: string[] }
 */
function validateArticle(data) {
  const errors = [];

  // Validate title
  if (!data.title) {
    errors.push("title is required");
  } else if (typeof data.title !== "string") {
    errors.push("title must be a string");
  } else {
    const trimmedTitle = data.title.trim();
    if (trimmedTitle.length < 3) {
      errors.push("title must be at least 3 characters long");
    } else if (trimmedTitle.length > 100) {
      errors.push("title must not exceed 100 characters");
    }
  }

  // Validate content
  if (!data.content) {
    errors.push("content is required");
  } else if (typeof data.content !== "string") {
    errors.push("content must be a string");
  } else {
    const trimmedContent = data.content.trim();
    if (trimmedContent.length < 10) {
      errors.push("content must be at least 10 characters long");
    }
  }

  // Validate author
  if (!data.author) {
    errors.push("author is required");
  } else if (typeof data.author !== "string") {
    errors.push("author must be a string");
  } else if (data.author.trim().length === 0) {
    errors.push("author cannot be empty");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Sanitizes article input data
 * @param {Object} data - The article data to sanitize
 * @returns {Object} - Sanitized data
 */
function sanitizeArticle(data) {
  return {
    title: data.title ? data.title.trim() : "",
    content: data.content ? data.content.trim() : "",
    author: data.author ? data.author.trim() : ""
  };
}

module.exports = {
  validateArticle,
  sanitizeArticle
};
