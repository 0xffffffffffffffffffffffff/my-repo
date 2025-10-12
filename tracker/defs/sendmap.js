module.exports = (db) => {  
    const Sendmap = db.define("sendmap", {
		sendid: {
			type: "integer",
			size: 256
		},
		userid: {
			type: "integer",
			size: 256
		},
		abstract: {
			type: "text",
			size: 256
		},
		iv: {
			type: "text",
			size: 256
		}
	}, {
        functions: {
        },
    });

    return Sendmap;
};
