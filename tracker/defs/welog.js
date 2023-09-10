module.exports = (db) => {  

    const Welog = db.define("welog", {

        	useraccount: {
			type: "text",
			size: 256
		},

		username: {
			type: "text",
			size: 256
		},

		loginip: {
			type: "text",
			size: 256
		},

		acttime: {
			type: "text",
			size: 256
		},

		act: {
			type: "text",
			size: 256
		},

		description: {
			type: "text",
			size: 256
		},

		result: {
			type: "text",
			size: 256
		},

		cat: {
			type: "text",
			size: 256
		},

		uat: {
			type: "text",
			size: 256
		},

		dat: {
			type: "text",
			size: 256
		}

    }, {

        functions: {
        },
    });

    return Welog;

};
