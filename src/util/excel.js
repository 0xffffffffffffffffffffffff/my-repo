//从excel文件中导出数据(JSON格式)
const exExcel =  function (){
    const XLSX = require('xlsx');
    const fs = require('fs');

    const workbook = XLSX.read(fs.readFileSync('/home/testuser1/sfm-server/src/util/test.xlsx'), { type: 'buffer' });//指定xlsx文件路径
    const sheetName = 'Sheet1';//指定表名

    const sheet = workbook.Sheets[sheetName];

    const data = XLSX.utils.sheet_to_json(sheet);

    return data;
}





module.exports = {
    exExcel
}