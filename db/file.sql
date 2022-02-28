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
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );

INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (2, "hash12341", 101, "张三101文件1", 89, "公开");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (3, "hash12342", 101, "张三101文件2", 763, "公开");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (4, "hash12343", 101, "张三101文件3", 1008, "核心商密");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (5, "hash12344", 101, "张三101文件4", 36, "普通商密");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (6, "hash12344", 101, "JavaScript.md", 36, "普通商密");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (75214654756, "hash12344", 101, "JavaScript.md", 36, "普通商密");

