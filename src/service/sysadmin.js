const User = require('../models/user')

const addUser = async function(id, username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip) {
    return  await User.create({
        id: id,
        username: username,
        useraccount: useraccount,
        userpassword: userpassword,
        userorder: userorder,
        departmentid: departmentid,
        userconfidentiality: userconfidentiality,
        userip: userip
    })
}

const updateUser = async function(id, username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip) {
    

    User.findOne({where: {id:id}}).then(function(user){
       
       return user.update({
        id: id,
        username: username,
        useraccount: useraccount,
        userpassword: userpassword,
        userorder: userorder,
        departmentid: departmentid,
        userconfidentiality: userconfidentiality,
        userip: userip 
 
       })
    })
}


const deleteUser = async function(id) {
    return  await User.destroy({where:{id:id}}).then(function(result){
        console.log("delete success");
      }).catch(function(err){
        console.log("delete data err: "+err);
      })
}

module.exports = {
    addUser,
    updateUser,
    deleteUser,
}