module.exports = (db) => {  
    const Config = db.define("config", {
		pwdlen: {
			type: "integer",
			size: 256
		},
		pwdnum: {
			type: "integer",
			size: 256
		},
		pwdvp: {
			type: "integer",
			size: 256
		},
		validityst: {
			type: "text",
			size: 256
		},
		usersf: {
			type: "text",
			size: 256
		},
		defaultcu: {
			type: "text",
			size: 256
		},
		userrf: {
			type: "text",
			size: 256
		},
		filemvp: {
			type: "integer",
			size: 256
		},
		usermc: {
			type: "text",
			size: 256
		},
		filemc: {
			type: "text",
			size: 256
		},
		sendal: {
			type: "integer",
			size: 256
		},
		publishal: {
			type: "integer",
			size: 256
		}
	}, {
        functions: {
        },
    });

    return Config;
};
