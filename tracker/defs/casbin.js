module.exports = (db) => {  
    const Casbin_rule = db.define("casbin_rule", {
		v5: {
			type: "integer",
			size: 256
		},
		p_type: {
			type: "text",
			size: 256
		},
		v0: {
			type: "text",
			size: 256
		},
		v1: {
			type: "text",
			size: 256
		},
		v2: {
			type: "text",
			size: 256
		},
		v3: {
			type: "text",
			size: 256
		},
		v4: {
			type: "text",
			size: 256
		},
	}, {
        functions: {
        },
    });
    return Casbin_rule;
};
