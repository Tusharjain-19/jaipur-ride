/* eslint-disable */
const fs = require('fs');
const path = require('path');

function auditLinks() {
  const srcDir = path.resolve(__dirname, '../src');
  console.log('Auditing link references in:', srcDir);
}

auditLinks();
