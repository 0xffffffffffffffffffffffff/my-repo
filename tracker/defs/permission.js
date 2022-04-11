module.exports = (db) => {  
    const Permission = db.define("permission", {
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
		namexx: {
			type: "text",
			size: 256
		},
		permission: {
			type: "text",
			size: 256
		},
		path: {
			type: "text",
			size: 256
		},
		method: {
			type: "text",
			size: 256
		},
		createby: {
			type: "text",
			size: 256
		},
		updateby: {
			type: "text",
			size: 256
		},
		roles: {
			type: "text",
			size: 256
		}
    }, {
        functions: {
        },
    });

    return Permission;
};
