const http = require("http");
const fibos = require("fibos");
const Tracker = require("fibos-tracker");

//Tracker.Config.DBconnString ="mysql://root:123456@127.0.0.1/USER"
Tracker.Config.DBconnString ="sqlite:./SFM.db"
const tracker = new Tracker();


fibos.config_dir = "./data";
fibos.data_dir = "./data";
fibos.load("http", {
	"http-server-address": "0.0.0.0:8870",
	"access-control-allow-origin": "*",
	"http-validate-host": false,
	"verbose-http-errors": true
});

fibos.load("net", {
	"p2p-peer-address": ["127.0.0.1:9870"],
	"p2p-listen-endpoint": "0.0.0.0:9876"
});

fibos.load("producer");
fibos.load("chain", {
	"contracts-console": true,
	"delete-all-blocks": true,
	// 'genesis-json':'genesis.json'    //使用工具链时，需要启用genesis
});

fibos.load("chain_api");

tracker.use({
    defines: require("./defs"),
    hooks: require("./hooks")(tracker),
});

tracker.emitter();

fibos.start();

