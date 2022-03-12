

const getTimeInfo = async function () {
    var nTimeStamps = Math.floor(Date.now() / 1000);


    //转毫秒
    var date = new Date(nTimeStamps * 1000);
    
    
    let Year = date.getFullYear(),
        Month = date.getMonth() + 1,
        Day = date.getDate(),
        Hour = date.getHours(),
        Minutes = date.getMinutes(),
        Seconds = date.getSeconds()
    
    
    let time = `${Year}-${Month}-${Day} ${Hour}:${Minutes}:${Seconds}`
    console.log(time)
    return time;
     
}

module.exports = {
    getTimeInfo
    
}
 
// var timeInfo = getTimeInfo();
// //输出日志
// console.log(timeInfo);   