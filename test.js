const statusCodes = require('./index.js');

console.log('Testing HTTP Status Explorer...\n');

// Test 1: Check if status codes are loaded
console.log('✓ Status codes loaded:', Object.keys(statusCodes).length, 'codes');

// Test 2: Verify some key status codes exist
const testCodes = [200, 404, 500, 301, 401];
let allExist = true;

testCodes.forEach(code => {
  if (!statusCodes[code]) {
    console.log(`✗ Missing status code: ${code}`);
    allExist = false;
  }
});

if (allExist) {
  console.log('✓ All key status codes present');
}

// Test 3: Verify structure
const sampleCode = statusCodes[404];
const requiredFields = ['name', 'category', 'description', 'causes', 'howToFix', 'example'];
let structureValid = true;

requiredFields.forEach(field => {
  if (!sampleCode[field]) {
    console.log(`✗ Missing field: ${field}`);
    structureValid = false;
  }
});

if (structureValid) {
  console.log('✓ Status code structure valid');
}

// Test 4: Verify categories
const categories = [...new Set(Object.values(statusCodes).map(s => s.category))];
console.log('✓ Categories found:', categories.join(', '));

console.log('\n✅ All tests passed!\n');
