module.exports = (db) => {  
    const Role = db.define("role", {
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
		name: {
			type: "text",
			size: 256
		},
		info: {
			type: "text",
			size: 256
		},
		creatby: {
			type: "text",
			size: 256
		},
		updateby: {
			type: "text",
			size: 256
		},
		permissions: {
			type: "text",
			size: 256
		},
		users: {
			type: "text",
			size: 256
		}
	}, {
        functions: {
        },
    });

    return Role;
};
