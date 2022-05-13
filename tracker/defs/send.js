module.exports = (db) => {  
    const Send = db.define("send", {
        	fileid: {
			type: "integer",
			size: 256

		},
		userid: {
			type: "integer",
			size: 256
		},
		senddate: {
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
		receiver: {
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
		},
		senddeptid: {
			type: "integer",
			size: 256
		},
		filekey:{
			type: "text",
			size: 256
		},
		iv:{
			type: "integer",
			size: 256
		},
    }, {
        functions: {
        },
    });

    return Send;
};
