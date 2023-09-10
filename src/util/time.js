const { Sequelize } = require('sequelize')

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

//根据搜素框中的开始日期和结束日期，选择对应的数组返回
const judgeDate = async function (send_date, end_date) {
    //搜索框第一次查询前端会返回null;当搜素框清空再查询会返回'';
    //为了下面的if语句的简洁，统一设置为null
    if (send_date == ''){
        send_date = null
    }
    if (end_date == ''){
        end_date = null
    }

    //设置返回数组,若send_date和end_date都为空则返回空数组
    let query = []
    const { Op } = Sequelize

    if (send_date != null && end_date != null ) {
        query.push({
            cat: {
                [Op.between]: [send_date,end_date]
            }
        })
    }

    if (send_date != null && end_date == null){
        query.push({
            cat: {
                [Op.gte]: [send_date]
            }
        })

    }

    if (send_date == null && end_date != null){
        query.push({
            cat: {
                [Op.lte]: [end_date]
            }
        })

    }
    return query
   
     
}

module.exports = {
    getTimeInfo,
    judgeDate
    
}
 
// var timeInfo = getTimeInfo();
// //输出日志
// console.log(timeInfo);   