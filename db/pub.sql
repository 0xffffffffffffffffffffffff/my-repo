CREATE TABLE `pub` (
    `id` int(11) NOT NULL ,
    `fileid` int(11),
    `userid` int(11),
    `publishdate` varchar(256),
    `pubdeptid`int(11),
    `validtime` varchar(256),
    `enddate` varchar(256),
    `status` varchar(256),
    `detail` varchar(256),
    `approveresult` varchar(256),
    `comments` varchar(256),
    `approvehis` varchar(256),
    `approver` varchar(256),
    `subapprover` varchar(256),
    `fileapproval` varchar(256),
    `maxclass` varchar(256),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );

  INSERT INTO pub(id, fileid, userid, pubdeptid, status, maxclass) VALUES (1, "44332797448", 101, 1, "1", "公开");
  INSERT INTO pub(id, fileid, userid, pubdeptid, status, maxclass) VALUES (2, "35381830497", 101, 1, "1", "公开");
  INSERT INTO pub(id, fileid, userid, pubdeptid, status, maxclass) VALUES (3, "6", 101, 1, "1", "公开");

  INSERT INTO pub(id, fileid, userid, pubdeptid, publishdate, status, fileapproval) VALUES (4, 75214654756,101,1, "2022.1.23","1", "0");
  INSERT INTO pub(id, fileid, userid, pubdeptid, publishdate, status, fileapproval) VALUES (5, 74335766441,101,1, "2022.1.23","0", "1");
  INSERT INTO pub(id, fileid, userid, pubdeptid, publishdate, status, fileapproval) VALUES (6, 6247454930,101,1, "2022.1.23","1", "0");
