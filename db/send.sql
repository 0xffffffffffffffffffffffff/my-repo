CREATE TABLE `send` (
    `id` int(11) NOT NULL ,
    `fileid` int(11),
    `userid` int(11),
    `senddeptid` int(11),
    `senddate` varchar(256),
    `validtime` varchar(256),
    `enddate` int(11),
    `receiver` varchar(256),
    `status` varchar(256),
    `detail` varchar(256),
    `approvehis` varchar(256),
    `comments` varchar(256),
    `approver` varchar(256),
    `subapprover` varchar(256),
    `fileapproval` varchar(256),
    `maxclass` varchar(256),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );
  INSERT INTO send(id, fileid, userid, senddeptid, senddate, receiver, detail) VALUES (1, 10,101,2, "2021.12.28","zhangsan102","noting to say");

  INSERT INTO send(id, fileid, userid, senddeptid, senddate, receiver, status, fileapproval) VALUES (2, 44332797448,102,2, "2022.1.22","zhangsan101","1", "1");

  INSERT INTO send(id, fileid, userid, senddeptid, senddate, receiver, detail, status) VALUES (3, 10,101,2, "2021.12.28","zhangsan102","noting to say", "1");

  

