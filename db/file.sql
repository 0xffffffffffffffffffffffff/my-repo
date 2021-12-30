CREATE TABLE `file` (
    `id` int(11) NOT NULL ,
    `ipfshash` varchar(256),
    `userid` int(11),
    `filename` varchar(256),
    `size` varchar(256),
    `type` varchar(256),
    `uploaddate` varchar(256),
    `classification` varchar(256),
    `version` int(11),
    `sendrecords` varchar(256),
    `publishrecords` varchar(256),
    `filefrom` varchar(256),
    `elements` varchar(256),
    `count` int(11),
    `createdAt` datetime DEFAULT NULL,
    `updatedAt` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );

INSERT INTO file(id, ipfshash,filename) VALUES (2, "123123", "第一个文件");
