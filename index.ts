/**
 * setup 
 * npm init -y -->pacakge json created blank project
 * npm install --save-dev typescript ts-node @types/node --->typescript install
 * npx tsc --init --> ts config file create
 * npx ts-node index.ts -- run code or
 * npx tsc index.ts   # compiles to index.js
 * node index.js # run file
 * 
 */


const greet = (name: string): string => {
  return `Hello, ${name}!`;
};

console.log(greet("GitHub Codespaces + TypeScript 🚀"));



