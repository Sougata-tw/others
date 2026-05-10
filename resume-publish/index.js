#!/usr/bin/env node

const chalk = require("chalk");
const figlet = require("figlet");
const boxen = require("boxen");

// Header
console.log(
  chalk.cyan(
    figlet.textSync("Sougata", {
      horizontalLayout: "default",
      verticalLayout: "default",
    })
  )
);

const resume = `
Sougata Chattapadhyay
MERN Stack Developer | 4+ Years Experience

📍 Kolkata, West Bengal, India
📧 sougata2k20@gmail.com
🔗 linkedin.com/in/sougata-chattapadhyay-b7b16b1b2
`;

console.log(
  boxen(resume, {
    padding: 1,
    borderStyle: "round",
    borderColor: "cyan",
  })
);
