
const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");

const { initRepo } = require("./Controller/init");

yargs(hideBin(process.argv))
  .command("init", "Initialize a new repo", {}, initRepo)
  .demandCommand(1, "You need at least one command")
  .help()
  .argv;
