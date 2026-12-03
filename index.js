
const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");

const { initRepo } = require("./Controller/init");
const { addRepo } = require("./Controller/add");

yargs(hideBin(process.argv))
  .command("init", "Initialize a new repo", {}, initRepo)
  .command(
    "add <file>",
    "Add file to the repository",
    (yargs) => {
      return yargs.positional("file", {
        describe: "File to add to the staging area",
        type: "string",
      });
    },
    addRepo
  )
  .demandCommand(1, "You need at least one command")
  .help()
  .argv;
