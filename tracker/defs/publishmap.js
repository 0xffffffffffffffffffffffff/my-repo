module.exports = (db) => {  
    const Publishmap = db.define("publishmap", {
		pubid: {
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

    return Publishmap;
};
