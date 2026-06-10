const statusCodes = {
  // 1xx Informational
  100: {
    name: "Continue",
    category: "1xx",
    description: "The server has received the request headers and the client should proceed to send the request body.",
    causes: ["Used with Expect: 100-continue header", "Large file uploads"],
    howToFix: ["Continue sending request body", "Handle in client HTTP library"],
    example: "HTTP/1.1 100 Continue"
  },
  101: {
    name: "Switching Protocols",
    category: "1xx",
    description: "The server is switching protocols as requested by the client.",
    causes: ["WebSocket upgrade", "HTTP/2 upgrade"],
    howToFix: ["Protocol switch is intentional", "Ensure client supports new protocol"],
    example: "HTTP/1.1 101 Switching Protocols\nUpgrade: websocket\nConnection: Upgrade"
  },

  // 2xx Success
  200: {
    name: "OK",
    category: "2xx",
    description: "The request succeeded. The meaning depends on the HTTP method used.",
    causes: ["Successful GET, POST, PUT, DELETE request"],
    howToFix: ["No fix needed - this is success!"],
    example: 'HTTP/1.1 200 OK\nContent-Type: application/json\n\n{"status": "success", "data": {...}}'
  },
  201: {
    name: "Created",
    category: "2xx",
    description: "The request succeeded and a new resource was created as a result.",
    causes: ["POST request created new resource", "Resource successfully registered"],
    howToFix: ["No fix needed - creation successful"],
    example: 'HTTP/1.1 201 Created\nLocation: /api/users/123\n\n{"id": 123, "created": true}'
  },
  204: {
    name: "No Content",
    category: "2xx",
    description: "The request succeeded but there is no content to send back.",
    causes: ["DELETE succeeded", "PUT update with no response body"],
    howToFix: ["No fix needed - intentional empty response"],
    example: "HTTP/1.1 204 No Content"
  },

  // 3xx Redirection
  301: {
    name: "Moved Permanently",
    category: "3xx",
    description: "The resource has been permanently moved to a new URL.",
    causes: ["Domain change", "URL structure change", "HTTPS migration"],
    howToFix: ["Update bookmarks/links", "Follow Location header", "Update DNS/routing"],
    example: "HTTP/1.1 301 Moved Permanently\nLocation: https://newdomain.com/resource"
  },
  302: {
    name: "Found",
    category: "3xx",
    description: "The resource is temporarily located at a different URL.",
    causes: ["Temporary redirect", "Load balancing", "A/B testing"],
    howToFix: ["Follow Location header", "Keep original URL for future requests"],
    example: "HTTP/1.1 302 Found\nLocation: /temporary-location"
  },
  304: {
    name: "Not Modified",
    category: "3xx",
    description: "The resource has not been modified since last request (used for caching).",
    causes: ["If-Modified-Since header matched", "ETag matched"],
    howToFix: ["Use cached version", "No download needed"],
    example: "HTTP/1.1 304 Not Modified\nETag: \"abc123\""
  },

  // 4xx Client Errors
  400: {
    name: "Bad Request",
    category: "4xx",
    description: "The server cannot process the request due to client error.",
    causes: ["Malformed JSON", "Invalid query parameters", "Missing required fields"],
    howToFix: ["Validate request body", "Check API documentation", "Fix malformed data"],
    example: 'HTTP/1.1 400 Bad Request\n\n{"error": "Invalid JSON syntax"}'
  },
  401: {
    name: "Unauthorized",
    category: "4xx",
    description: "Authentication is required and has failed or not been provided.",
    causes: ["Missing credentials", "Invalid token", "Expired session"],
    howToFix: ["Provide authentication token", "Re-login", "Refresh access token"],
    example: 'HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Bearer\n\n{"error": "Invalid or expired token"}'
  },
  403: {
    name: "Forbidden",
    category: "4xx",
    description: "The server understands the request but refuses to authorize it.",
    causes: ["Insufficient permissions", "IP blocked", "Resource restricted"],
    howToFix: ["Check user permissions", "Request access", "Verify API key scope"],
    example: 'HTTP/1.1 403 Forbidden\n\n{"error": "You do not have permission to access this resource"}'
  },
  404: {
    name: "Not Found",
    category: "4xx",
    description: "The server cannot find the requested resource.",
    causes: ["Typo in URL", "Resource deleted", "Route not configured"],
    howToFix: ["Check URL spelling", "Verify resource exists", "Check routing configuration"],
    example: 'HTTP/1.1 404 Not Found\n\n{"error": "Resource not found", "path": "/api/users/999"}'
  },
  405: {
    name: "Method Not Allowed",
    category: "4xx",
    description: "The request method is not supported for the requested resource.",
    causes: ["Using POST instead of GET", "Method not implemented", "Route method mismatch"],
    howToFix: ["Check API documentation for allowed methods", "Use correct HTTP verb"],
    example: 'HTTP/1.1 405 Method Not Allowed\nAllow: GET, POST\n\n{"error": "DELETE not allowed"}'
  },
  409: {
    name: "Conflict",
    category: "4xx",
    description: "The request conflicts with the current state of the server.",
    causes: ["Duplicate resource", "Version conflict", "Constraint violation"],
    howToFix: ["Check for existing resource", "Resolve conflict", "Use PUT to update instead"],
    example: 'HTTP/1.1 409 Conflict\n\n{"error": "User with this email already exists"}'
  },
  422: {
    name: "Unprocessable Entity",
    category: "4xx",
    description: "The request was well-formed but contains semantic errors.",
    causes: ["Validation errors", "Business logic violation", "Invalid field values"],
    howToFix: ["Fix validation errors", "Check field requirements", "Review business rules"],
    example: 'HTTP/1.1 422 Unprocessable Entity\n\n{"errors": {"email": "Invalid format", "age": "Must be >= 18"}}'
  },
  429: {
    name: "Too Many Requests",
    category: "4xx",
    description: "The user has sent too many requests in a given amount of time (rate limiting).",
    causes: ["Exceeded rate limit", "Too many API calls", "DDoS protection triggered"],
    howToFix: ["Wait before retrying", "Implement backoff strategy", "Upgrade rate limit"],
    example: "HTTP/1.1 429 Too Many Requests\nRetry-After: 3600\nX-RateLimit-Remaining: 0"
  },

  // 5xx Server Errors
  500: {
    name: "Internal Server Error",
    category: "5xx",
    description: "The server encountered an unexpected condition that prevented it from fulfilling the request.",
    causes: ["Unhandled exception", "Database error", "Configuration issue"],
    howToFix: ["Check server logs", "Fix code errors", "Verify database connection"],
    example: 'HTTP/1.1 500 Internal Server Error\n\n{"error": "Internal server error", "ref": "ERR-1234"}'
  },
  502: {
    name: "Bad Gateway",
    category: "5xx",
    description: "The server received an invalid response from an upstream server.",
    causes: ["Upstream server down", "Network issue", "Proxy misconfiguration"],
    howToFix: ["Check upstream service health", "Verify proxy configuration", "Restart gateway"],
    example: 'HTTP/1.1 502 Bad Gateway\n\n{"error": "Upstream service unavailable"}'
  },
  503: {
    name: "Service Unavailable",
    category: "5xx",
    description: "The server is temporarily unable to handle the request.",
    causes: ["Server maintenance", "Overloaded", "Temporary outage"],
    howToFix: ["Wait and retry", "Check Retry-After header", "Monitor service status"],
    example: "HTTP/1.1 503 Service Unavailable\nRetry-After: 120"
  },
  504: {
    name: "Gateway Timeout",
    category: "5xx",
    description: "The server did not receive a timely response from an upstream server.",
    causes: ["Slow upstream service", "Network timeout", "Database query too slow"],
    howToFix: ["Optimize upstream performance", "Increase timeout", "Check network latency"],
    example: 'HTTP/1.1 504 Gateway Timeout\n\n{"error": "Upstream request timeout"}'
  }
};

module.exports = statusCodes;
