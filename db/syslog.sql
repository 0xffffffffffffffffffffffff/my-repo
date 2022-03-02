
CREATE TABLE `syslog` (
    `id` int(11) NOT NULL ,
    `useraccount` varchar(256),
    `username` varchar(256),
    `loginip` varchar(256),
    `actiondate` varchar(256),
    `action` varchar(256),
    `description` varchar(256),
    `result` varchar(256),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );