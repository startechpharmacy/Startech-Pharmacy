const liveDb = require("./db");
const demoDb = require("./demoDb");

function getDatabase(req){

    if(req.database === "demo"){

        return demoDb;

    }

    return liveDb;

}

module.exports = getDatabase;