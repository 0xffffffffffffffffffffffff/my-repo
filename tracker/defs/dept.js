module.exports = (db) => {  
    const Dept = db.define("dept", {
		fatherid: {
			type: "integer",
			size: 256
		},
		departlevel: {
			type: "integer",
			size: 256
		},
		departname: {
			type: "text",
			size: 256
		},
		departdesc: {
			type: "text",
			size: 256
		},
		departorder: {
			type: "integer",
			size: 256
		},
		orgid: {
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
		usersendfile: {
			type: "text",
			size: 256
		},
		userviewfile: {
			type: "text",
			size: 256
		},
		userww: {
			type: "text",
			size: 256
		},
		department: {
			type: "text",
			size: 256
		}
	}, {
        functions: {
        },
    });

    return Dept;
};
