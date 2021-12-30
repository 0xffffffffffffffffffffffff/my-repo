CREATE TABLE `department` (
    `id` int(11) NOT NULL ,
    `fatherid` int(11),
    `departlevel` int(11),
    `departname` varchar(256),
    `departdesc` varchar(256),
    `departorder` int(11),
    `orgid` varchar(256),
    `usersendfile` varchar(256),
    `userviewfile` varchar(256),
    `usersww` varchar(256),
    `createdAt` datetime DEFAULT NULL,
    `updatedAt` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    `department` varchar(256),
    PRIMARY KEY (`id`)
  );

INSERT INTO department(id, fatherid, departlevel, departname, departorder) VALUES (1, "0", 10, "guanli", 1);
