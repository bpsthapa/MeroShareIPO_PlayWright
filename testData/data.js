// Test data loader.
// - On GitHub Actions (CI) the values come from environment variables, which the
//   workflow fills from the repository's encrypted Secrets.
// - Locally the values come from testData/Info.json (git-ignored, never committed).
const fs = require('fs');
const path = require('path');

const KEYS = [
  'Url', 'Pin',
  'UserName1', 'Password1', 'Casba1', 'Bank1',
  'UserName2', 'Password2', 'Casba2', 'Bank2',
  'UserName3', 'Password3', 'Casba3', 'Bank3',
];

function fromEnv() {
  const data = {};
  const missing = [];
  for (const key of KEYS) {
    const value = process.env[key.toUpperCase()];
    if (!value || !value.trim()) missing.push(key.toUpperCase());
    data[key] = value;
  }
  if (missing.length) {
    throw new Error('Missing environment variables: ' + missing.join(', '));
  }
  return data;
}

function fromFile() {
  const file = path.join(__dirname, 'Info.json');
  if (!fs.existsSync(file)) {
    throw new Error('testData/Info.json not found. Create it locally, or set the environment variables: '
      + KEYS.map(k => k.toUpperCase()).join(', '));
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

module.exports = process.env.CI ? fromEnv() : fromFile();
