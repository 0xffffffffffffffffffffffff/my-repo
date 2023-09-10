var sqlite3 = require('sqlite3').verbose()
var db = new sqlite3.Database('../db/SFM.db',()=>{

    //查用户字段
    db.all("select * from user",function(err,row){
        console.log(row);
        
    })
 

     
})