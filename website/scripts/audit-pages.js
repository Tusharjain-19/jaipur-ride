/* eslint-disable */
const fs = require('fs');
const path = require('path');

function auditPages() {
  const appDir = path.resolve(__dirname, '../src/app');
  console.log('Auditing pages in:', appDir);
}

auditPages();
