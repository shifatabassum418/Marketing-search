const fs = require('fs');
const path = require('path');
const natural = require('natural'); // Optional for advanced search

const UPLOAD_DIR = path.join(__dirname, 'uploads');

function search(query) {
  if (!fs.existsSync(UPLOAD_DIR)) return [];

  const files = fs.readdirSync(UPLOAD_DIR);
  const lowerQuery = query.toLowerCase();

  const results = files
    .filter(file => file.toLowerCase().includes(lowerQuery))
    .map(file => ({ title: file }));

  return results;
}

module.exports = search;
