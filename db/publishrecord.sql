CREATE TABLE `publishrecord` (
    `id` int(11) NOT NULL ,
    `fileid` int(11),
    `userid` int(11),
    `publishdate` varchar(256),
    `publishdepartmentid`int(11),
    `validityperiod` varchar(256),
    `enddate` varchar(256),
    `status` varchar(256),
    `detail` varchar(256),
    `approveresult` varchar(256),
    `comments` varchar(256),
    `approvehis` varchar(256),
    `approver` varchar(256),
    `subapprover` varchar(256),
    `fileapproval` varchar(256),
    `maxclassification` varchar(256),
    `createdAt` datetime DEFAULT NULL,
    `updatedAt` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );

