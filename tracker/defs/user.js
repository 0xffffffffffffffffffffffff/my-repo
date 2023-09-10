module.exports = (db) => {  
    const User = db.define("user", {
        uuid: {
            type: "text",
            size: 256
        },
        username: {
            type: "text",
            size: 256
        },
        useraccount: {
            type: "text",
            size: 256
        },
        userpassword: {
            type: "text",
            size: 256
        },
        departmentid: {
            type: "integer",
            size: 256
        },
        usertype: {
            type: "text",
            size: 256
        },
        userstatus: {
            type: "text",
            size: 256
        },
        userconfidentiality: {
            type: "text",
            size: 256
        },
        publishlevel: {
            type: "integer",
            size: 256
        },
        userorder: {
            type: "integer",
            size: 256
        },
        userip: {
            type: "text",
            size: 256
        },
        userspace: {
            type: "integer",
            size: 256
        },
        usertotalspace: {
            type: "integer",
            size: 256
        },
        loginfailures: {
            type: "integer",
            size: 256
        },
        uppasstime: {
            type: "text",
            size: 256
        },
        dat: {
            type: "text",
            size: 256
        },
        roles: {
            type: "text",
            size: 256
        },
        salt: {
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
        pubkey: {
            type: "text",
            size: 256
        },
        backkey: {
            type: "text",
            size: 256
        },
        valid: {
            type: "text",
            size: 256
        },
    }, {
        functions: {
        },
    });

    return User;
};
