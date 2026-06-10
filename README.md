# 🌐 HTTP Status Explorer

A beautiful command-line tool to explore and understand HTTP status codes with detailed explanations, use cases, and examples.

## Features

- 🔍 Search status codes by number or keyword
- 📚 Detailed explanations for all standard HTTP status codes
- 💡 Real-world use cases and examples
- 🎨 Colorful terminal output
- ⚡ Fast and lightweight

## Installation

```bash
npm install -g http-status-explorer
```

Or use directly with npx:

```bash
npx http-status-explorer 404
```

## Usage

```bash
# Get info about a specific status code
http-status 404

# Search by keyword
http-status redirect

# List all codes in a category
http-status --category 4xx

# Show all codes
http-status --all
```

## Examples

```bash
$ http-status 404

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  404 NOT FOUND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 Description:
The server cannot find the requested resource.
The URL is not recognized or the resource
has been permanently removed.

💡 Common Causes:
• Typo in URL
• Resource moved or deleted
• Route not configured

🔧 How to Fix:
• Check URL spelling
• Verify resource exists
• Check server routing configuration

🌐 Example Response:
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": "Resource not found",
  "path": "/api/users/999"
}
```

## Status Code Categories

- **1xx** - Informational responses
- **2xx** - Success
- **3xx** - Redirection
- **4xx** - Client errors
- **5xx** - Server errors

## Contributing

Contributions welcome! Please open an issue or submit a PR.

## License

MIT
