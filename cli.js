#!/usr/bin/env node

const statusCodes = require('./index.js');

// Simple color functions (avoiding external dependencies for core functionality)
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

function colorize(text, color) {
  return `${color}${text}${colors.reset}`;
}

function printStatusCode(code) {
  const info = statusCodes[code];
  
  if (!info) {
    console.log(colorize(`\n❌ Unknown status code: ${code}`, colors.red));
    console.log(colorize('\nTry: http-status --all to see all available codes\n', colors.yellow));
    return;
  }

  const categoryColor = info.category.startsWith('2') ? colors.green :
                        info.category.startsWith('3') ? colors.cyan :
                        info.category.startsWith('4') ? colors.yellow :
                        colors.red;

  console.log('\n' + colorize('━'.repeat(50), colors.blue));
  console.log(colorize(`  ${code} ${info.name.toUpperCase()}`, colors.bright + categoryColor));
  console.log(colorize('━'.repeat(50), colors.blue));
  
  console.log(colorize('\n📖 Description:', colors.bright + colors.cyan));
  console.log(`${info.description}\n`);
  
  console.log(colorize('💡 Common Causes:', colors.bright + colors.yellow));
  info.causes.forEach(cause => console.log(`• ${cause}`));
  
  console.log(colorize('\n🔧 How to Fix:', colors.bright + colors.green));
  info.howToFix.forEach(fix => console.log(`• ${fix}`));
  
  console.log(colorize('\n🌐 Example Response:', colors.bright + colors.magenta));
  console.log(colorize(info.example, colors.magenta));
  console.log();
}

function listByCategory(category) {
  console.log(colorize(`\n📋 ${category} Status Codes:\n`, colors.bright + colors.cyan));
  
  Object.entries(statusCodes)
    .filter(([_, info]) => info.category === category)
    .forEach(([code, info]) => {
      console.log(`  ${colorize(code, colors.bright)} - ${info.name}`);
    });
  console.log();
}

function listAll() {
  console.log(colorize('\n📚 All HTTP Status Codes:\n', colors.bright + colors.cyan));
  
  ['1xx', '2xx', '3xx', '4xx', '5xx'].forEach(cat => {
    const catName = cat.startsWith('1') ? 'Informational' :
                    cat.startsWith('2') ? 'Success' :
                    cat.startsWith('3') ? 'Redirection' :
                    cat.startsWith('4') ? 'Client Error' :
                    'Server Error';
    
    console.log(colorize(`\n${catName} (${cat}):`, colors.bright + colors.blue));
    Object.entries(statusCodes)
      .filter(([_, info]) => info.category === cat)
      .forEach(([code, info]) => {
        console.log(`  ${colorize(code, colors.bright)} - ${info.name}`);
      });
  });
  console.log();
}

function searchByKeyword(keyword) {
  const results = Object.entries(statusCodes).filter(([code, info]) => {
    const searchText = `${code} ${info.name} ${info.description}`.toLowerCase();
    return searchText.includes(keyword.toLowerCase());
  });

  if (results.length === 0) {
    console.log(colorize(`\n❌ No results found for "${keyword}"`, colors.red));
    console.log(colorize('Try: http-status --all to see all available codes\n', colors.yellow));
    return;
  }

  console.log(colorize(`\n🔍 Search results for "${keyword}":\n`, colors.bright + colors.cyan));
  results.forEach(([code, info]) => {
    console.log(`  ${colorize(code, colors.bright)} - ${info.name}`);
    console.log(`    ${info.description}\n`);
  });
}

function showHelp() {
  console.log(colorize('\n🌐 HTTP Status Explorer', colors.bright + colors.cyan));
  console.log(colorize('━'.repeat(50), colors.blue));
  console.log('\nUsage:');
  console.log('  http-status <code>           Show details for a status code');
  console.log('  http-status <keyword>        Search by keyword');
  console.log('  http-status --category <cat> List codes in category (1xx, 2xx, etc.)');
  console.log('  http-status --all            Show all status codes');
  console.log('  http-status --help           Show this help message');
  console.log('\nExamples:');
  console.log('  http-status 404');
  console.log('  http-status redirect');
  console.log('  http-status --category 4xx');
  console.log();
}

// Main CLI logic
const args = process.argv.slice(2);

if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
  showHelp();
} else if (args[0] === '--all') {
  listAll();
} else if (args[0] === '--category' && args[1]) {
  listByCategory(args[1]);
} else if (/^\d+$/.test(args[0])) {
  printStatusCode(parseInt(args[0]));
} else {
  searchByKeyword(args[0]);
}
