module.exports = (db) => {  
    const Pub = db.define("pub", {
        	fileid: {
			type: "integer",
			size: 256
		},
		userid: {
			type: "integer",
			size: 256
		},
		publishdate: {
			type: "text",
			size: 256
		},
		pubdeptid: {
			type: "text",
			size: 256
		},
		validtime: {
			type: "text",
			size: 256
		},
		enddate: {
			type: "text",
			size: 256

		},
		status: {
			type: "text",
			size: 256
		},
		detail: {
			type: "text",
			size: 256
		},
		approveresult: {
			type: "text",
			size: 256
		},
		comments: {
			type: "text",
			size: 256
		},
		approvehis: {
			type: "text",
			size: 256
		},
		approver: {
			type: "text",
			size: 256
		},
		subapprover: {
			type: "text",
			size: 256
		},
		fileapproval: {
			type: "text",
			size: 256
		},
		maxclass: {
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

    return Pub;
};
