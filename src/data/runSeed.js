
"use strict";

const { initSchema } = require("../config/db");
const { seedIfEmpty } = require("./seed");

initSchema();

const result = seedIfEmpty();

if (result.insertedCount > 0) {
  console.log(`Added ${result.insertedCount} new animals.`);
} else {
  console.log("No new animals needed to be added.");
}

console.log(`Total animals in catalog: ${result.count}`);
console.log(`Profiles synchronized: ${result.profilesSynced}`);
