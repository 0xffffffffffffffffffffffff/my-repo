module.exports = (db) => {  
    const File = db.define("file", {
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

		},
		ipfshash: {
			type: "text",
			size: 256
		},

		userid: {
			type: "integer",
			size: 256
		},
		filename: {

			type: "text",
			size: 256
		},
		size: {

			type: "text",
			size: 256
		},
		type: {
			type: "text",
			size: 256
		},
		uploaddate: {
			type: "text",
			size: 256

		},
		classification: {
			type: "text",
			size: 256

		},
		version: {
			type: "integer",
			size: 256
		},
		sendrecords: {
			type: "text",
			size: 256
		},
		publishrecords: {
			type: "text",
			size: 256
		},
		filefrom: {
			type: "text",
			size: 256
		},
		elements: {
			type: "text",
			size: 256
		},
		count: {
			type: "integer",
			size: 256
		},
		filekey:{
			type: "text",
			size: 256
		},
		iv:{
			type: "text",
			size: 256
		},
    }, {
        functions: {
        },
    });

    return File;
};
