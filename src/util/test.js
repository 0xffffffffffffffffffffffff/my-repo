const utils = require('./excel');
const data = utils.exExcel();
// console.log(data);
list=Object.entries(data)
// list.forEach((v,i,l)=>{
//     console.log(v[1].uuid)
//     console.log(v[1].username)
//     console.log(v[1].accountname)
//     console.log(v[1].securitylevel)
//     console.log(v[1].departmentname)
// })
for(let i of list){
    console.log(typeof (i[1].departmentname))

}
