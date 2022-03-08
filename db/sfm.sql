PRAGMA encoding="UTF-8";

-- ----------------------------
-- Table structure for approval_file
-- ----------------------------
DROP TABLE IF EXISTS `approval_file`;
CREATE TABLE `approval_file` (
  `id` varchar(255) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `fabric_id` varchar(255) DEFAULT NULL,
  `sent_id` varchar(255) DEFAULT NULL,
  `publish_id` varchar(255) DEFAULT NULL,
  `ip_fs_hash` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `size` varchar(255) DEFAULT NULL,
  `type` varchar(255) NOT NULL,
  `classification` varchar(255) NOT NULL,
  `file_approval` varchar(255) NOT NULL,
  `send_date` varchar(255) DEFAULT NULL,
  `validity_period` varchar(255) DEFAULT NULL,
  `end_date` varchar(255) DEFAULT NULL,
  `receiver_account` varchar(255) DEFAULT NULL,
  `sent_account` varchar(255) DEFAULT NULL,
  `sub_approver` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `result` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_approval_file_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of approval_file
-- ----------------------------
INSERT INTO `approval_file` VALUES ('2bfd4946-98de-455e-b4a7-d3ddf193870c', '', '', null, 'fabricid', '24733004-b2c8-4060-ba8d-2d884118b0b3', '0', 'QmeG5dn77zkUz1ZGaNvKuCSWhe7f2269GxGa7TdMhz6BC4', '174432e3-9cb3-4e6b-8942-1d9ae4a30896', 'presentation.csv', '400616158', '.csv', '普通商密', '1', '2020-11-22 23:41:30', '15', '2020-12-07 23:41:30', 'youxuan2', '32032219950429623X', '', '已过期', '一级审核通过');
INSERT INTO `approval_file` VALUES ('4535c279-1459-4f1e-8409-7e2506970d5d', '', '', null, 'fabricid', 'e9c0a824-905b-419f-bec7-9e49384ad290', '0', 'QmUSxy2ZmW4kaGfbVbV7LpbHfzmeyGs9HWr5UMabt9Avp1', '174432e3-9cb3-4e6b-8942-1d9ae4a30896', 'customer_information.csv', '748190', '.csv', '普通商密', '1', '2020-11-22 23:41:30', '15', '2020-12-07 23:41:30', '32032219950429623X', 'youkai2', '', '已过期', '一级审核通过');
INSERT INTO `approval_file` VALUES ('4eaef2ca-4282-4f9b-a9e6-02c335544f4e', '', '', null, 'fabricid', '34924f3c-a89c-4066-9d41-50a680d416bb', '0', 'QmaKcPSyvX8C6GuAqRBwksri8c9JZ8bkC6XfjhNvkTwusr', '174432e3-9cb3-4e6b-8942-1d9ae4a30896', 'build_test.py', '1041', '.py', '普通商密', '1', '2020-11-22 23:46:38', '15', '2020-12-07 23:46:38', '32032219950429623X', 'youxuan', '', '已过期', '一级审核通过');
INSERT INTO `approval_file` VALUES ('b45a33da-4639-40f8-ae4d-b7b5f2d29799', '', '', null, 'fabricid', '6f29b90d-9a6c-41e3-82f6-634a8fef1cea', '0', 'Qma61YHyTA3v6rqgexgP3m3QgNhTUFEaP6rVKfb6r4DH5u', '174432e3-9cb3-4e6b-8942-1d9ae4a30896', 'output2.csv', '827626', '.csv', '普通商密', '1', '2020-11-22 23:39:04', '15', '2020-12-07 23:39:04', 'youxuan2', '32032219950429623X', '', '已过期', '一级审核通过');

-- ----------------------------
-- Table structure for department
-- ----------------------------
DROP TABLE IF EXISTS `department`;
CREATE TABLE `department` (
  `id` varchar(255) NOT NULL,
  `depart_name` varchar(255) NOT NULL,
  `depart_desc` varchar(255) NOT NULL,
  `org_id` varchar(255) NOT NULL,
  `user_send_file` varchar(255) NOT NULL,
  `user_view_file` varchar(255) NOT NULL,
  `depart_order` int(11) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `father_id` varchar(255) DEFAULT NULL,
  `depart_level` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_department_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of department
-- ----------------------------
INSERT INTO `department` VALUES ('21312312321321', '天猫2', '213213', '1', 'open', 'open', '97', '1231', '123123', null, 'cfe36c20-b49d-425a-8203-e21219ca3b4a', '3');
INSERT INTO `department` VALUES ('3ed01695-4156-405f-88da-85d358914e65', '王者荣耀开发部', '123', '', 'open', 'open', '98', '2020-11-22 22:00:22', '2020-11-24 20:02:41.125376', null, 'cfe36c20-b49d-425a-8203-e21219ca3b4a', '3');
INSERT INTO `department` VALUES ('404a85a6-b837-4a1f-b32d-5eb7958ea651', '光子', '1231', '', 'open', 'open', '99', '2020-11-22 21:59:18', '2020-11-24 20:02:41.058077', null, '5afee3da-657b-41bf-a715-c9f01c870e60', '2');
INSERT INTO `department` VALUES ('5afee3da-657b-41bf-a715-c9f01c870e60', '腾讯', '互联网', '', 'open', 'open', '103', '2020-11-22 21:58:39', '2020-11-24 20:02:41.019018', null, '0', '1');
INSERT INTO `department` VALUES ('cfe36c20-b49d-425a-8203-e21219ca3b4a', '天美', '', '', 'open', 'open', '100', '2020-11-22 21:59:03', '2020-11-24 20:02:41.058077', null, '5afee3da-657b-41bf-a715-c9f01c870e60', '2');
INSERT INTO `department` VALUES ('de96b7b7-933a-4a6e-a2c7-b4c9f2557aa9', 'test', 'wetrew', '', 'open', 'open', '100', '2020-11-22 22:01:02', '2020-11-22 22:01:02', '2020-11-22 22:01:14', 'cfe36c20-b49d-425a-8203-e21219ca3b4a', '3');
INSERT INTO `department` VALUES ('edc685c3-77c1-476d-9188-2fe1cb9391d2', '绝地求生开发部', '1234324', '', 'open', 'open', '97', '2020-11-22 22:00:43', '2020-11-24 20:02:41.090395', null, '404a85a6-b837-4a1f-b32d-5eb7958ea651', '3');

-- ----------------------------
-- Table structure for dsfs
-- ----------------------------
DROP TABLE IF EXISTS `dsfs`;
CREATE TABLE `dsfs` (
  `id` varchar(255) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `dsfs_ip` varchar(255) NOT NULL,
  `dsfs_id` varchar(255) NOT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_dsfs_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of dsfs
-- ----------------------------

-- ----------------------------
-- Table structure for file
-- ----------------------------
DROP TABLE IF EXISTS `file`;
CREATE TABLE `file` (
  `id` varchar(255) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `ip_fs_hash` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `size` varchar(255) DEFAULT NULL,
  `type` varchar(255) NOT NULL,
  `upload_date` varchar(255) DEFAULT NULL,
  `classification` varchar(255) NOT NULL,
  `version` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_file_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of file
-- ----------------------------
INSERT INTO `file` VALUES ('3e4ba3fb-d901-46e1-8de2-cb5a35a448ea', '2020-11-22 23:17:11', '', null, 'QmbFMke1KXqnYyBBWxB74N4c5SBnJMVAiMNRcGu6x1AwQH', 'c4e8fcba-3127-40b8-b6b1-0eb2b03f4d13', 'test.py', '0', '.py', '', '公开', '1');
INSERT INTO `file` VALUES ('3e71585c-9b0c-442b-830c-778f54761e56', '2020-11-22 23:41:29', '', null, 'QmeG5dn77zkUz1ZGaNvKuCSWhe7f2269GxGa7TdMhz6BC4', 'ef9f70cb-cb02-4706-a779-8719e652e0eb', 'presentation.csv', '400616158', '.csv', '', '普通商密', '1');
INSERT INTO `file` VALUES ('532985d8-cba9-4a6d-b7e0-d4da7dd2b08e', '2020-11-22 23:14:44', '', null, 'QmYuj3DVGq562nRtQrRTybMNRkVZiAiNJQSj9sTwEJJKQ3', 'ef9f70cb-cb02-4706-a779-8719e652e0eb', 'merge_normal.csv', '4260049', '.csv', '', '公开', '1');
INSERT INTO `file` VALUES ('5c847ee5-7e63-433b-8436-8a0aa950f5ab', '2020-11-22 23:39:03', '', null, 'Qma61YHyTA3v6rqgexgP3m3QgNhTUFEaP6rVKfb6r4DH5u', 'ef9f70cb-cb02-4706-a779-8719e652e0eb', 'output2.csv', '827626', '.csv', '', '普通商密', '1');
INSERT INTO `file` VALUES ('b6ea414a-9f7e-4bcf-8a49-75b1c13abcc4', '2020-11-22 23:13:51', '', null, 'QmTUmXS2b8sqpgjkHNBkHeAqPSYHHzmTwohg59Be5P8HN1', 'ef9f70cb-cb02-4706-a779-8719e652e0eb', 'label.csv', '36998', '.csv', '', '公开', '1');
INSERT INTO `file` VALUES ('ce4291bb-3eae-4d2c-854d-7cc3bc020acc', '2020-11-22 23:41:30', '', null, 'QmUSxy2ZmW4kaGfbVbV7LpbHfzmeyGs9HWr5UMabt9Avp1', 'd24b072a-b988-4784-97c2-7aaea988200a', 'customer_information.csv', '748190', '.csv', '', '普通商密', '1');
INSERT INTO `file` VALUES ('edad0c7a-8cab-4562-b2dd-3037e8f585d3', '2020-11-22 23:46:37', '', null, 'QmaKcPSyvX8C6GuAqRBwksri8c9JZ8bkC6XfjhNvkTwusr', '174432e3-9cb3-4e6b-8942-1d9ae4a30896', 'build_test.py', '1041', '.py', '', '普通商密', '1');
INSERT INTO `file` VALUES ('f751013c-4330-4bc9-afc0-f7b34a399636', '2020-11-22 23:18:34', '', null, 'QmWLFWydB5QxzxC5ztg3wcFETy1NGaK4k2dTCySDvqTDwa', 'c4e8fcba-3127-40b8-b6b1-0eb2b03f4d13', 'task2.ipynb', '38228', '.ipynb', '', '核心商密', '1');

-- ----------------------------
-- Table structure for global_config
-- ----------------------------
DROP TABLE IF EXISTS `global_config`;
CREATE TABLE `global_config` (
  `id` varchar(255) NOT NULL,
  `pwd_len` int(11) NOT NULL,
  `login_num` int(11) NOT NULL,
  `pwd_validity_period` int(11) NOT NULL,
  `validity_start_time` varchar(255) NOT NULL,
  `user_send_file` varchar(255) NOT NULL,
  `default_choose_user` varchar(255) NOT NULL,
  `user_receive_file` varchar(255) NOT NULL,
  `file_max_validity_period` int(11) NOT NULL,
  `user_max_confidentiality` varchar(255) NOT NULL,
  `file_max_confidentiality` varchar(255) NOT NULL,
  `send_approval_level` int(11) NOT NULL,
  `publish_approval_level` int(11) NOT NULL,
  PRIMARY KEY (`id`) 
);

-- ----------------------------
-- Records of global_config
-- ----------------------------
INSERT INTO `global_config` VALUES ('1', '10', '5', '15', '2020-08-07 22:01:11', 'open', 'open', 'open', '20', '核心商密', '普通商密', '2', '19');

-- ----------------------------
-- Table structure for organization
-- ----------------------------
DROP TABLE IF EXISTS `organization`;
CREATE TABLE `organization` (
  `id` varchar(255) NOT NULL,
  `org_father_id` varchar(255) DEFAULT NULL,
  `org_name` varchar(255) NOT NULL,
  `org_level` int(11) NOT NULL,
  `org_order` int(11) NOT NULL,
  `org_desc` varchar(255) DEFAULT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_organization_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of organization
-- ----------------------------

-- ----------------------------
-- Table structure for permission
-- ----------------------------
DROP TABLE IF EXISTS `permission`;
CREATE TABLE `permission` (
  `id` varchar(255) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `permission` varchar(255) NOT NULL,
  `path` varchar(255) NOT NULL,
  `method` varchar(255) NOT NULL,
  `create_by` varchar(255) NOT NULL,
  `update_by` varchar(255) NOT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_permission_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of permission
-- ----------------------------
INSERT INTO `permission` VALUES ('1', '23432', '234324', null, '发送文件', 'send_file', '/sfm/file/upload', 'POST', '1232', '21321');
INSERT INTO `permission` VALUES ('2', '213', '213', null, '发布文件', 'release_file', '/sfm/file/upload2', 'POST', '213', '123');
INSERT INTO `permission` VALUES ('3', 'w3e', 'ewr', null, '接收文件', 'receive_file', '/sfm/file/download', 'GET', 'wer', 'ewr');
INSERT INTO `permission` VALUES ('4', '234', '324', null, '查看文件', 'view_file', '/sfm/file/publish/info', 'GET', 'ewr', 'wer');
INSERT INTO `permission` VALUES ('5', '324', '324', null, '一级审批', 'approval_one', '/sfm/sys/login', 'GET', '324', '232');
INSERT INTO `permission` VALUES ('6', '234', '534', null, '二级审批', 'approval_two', '/sfm/sys/login', 'GET', '213', '543');
INSERT INTO `permission` VALUES ('7', '12312', '123213', null, '审批', 'approval', '/sfm/sys/login', 'GET', '123', '123');

-- ----------------------------
-- Table structure for publish_record
-- ----------------------------
DROP TABLE IF EXISTS `publish_record`;
CREATE TABLE `publish_record` (
  `id` varchar(255) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `file_id` varchar(255) NOT NULL,
  `publish_date` varchar(255) DEFAULT NULL,
  `publish_department_id` varchar(255) DEFAULT NULL,
  `validity_period` varchar(255) DEFAULT NULL,
  `end_date` varchar(255) DEFAULT NULL,
  `approve_result` varchar(255) DEFAULT NULL,
  `approve_his` varchar(255) DEFAULT NULL,
  `approver` varchar(255) DEFAULT NULL,
  `sub_approver` varchar(255) DEFAULT NULL,
  `detail` varchar(255) DEFAULT NULL,
  `file_approval` varchar(255) NOT NULL,
  `status` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_publish_record_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of publish_record
-- ----------------------------
INSERT INTO `publish_record` VALUES ('3a089a61-26d3-4b34-89bb-4c45b3670cba', '', '', null, '3e4ba3fb-d901-46e1-8de2-cb5a35a448ea', '2020-11-22 23:17:11', '3ed01695-4156-405f-88da-85d358914e65', '15', '2020-12-07 23:17:11', '', '', '', '', '', '2', '已发布');
INSERT INTO `publish_record` VALUES ('8f114c73-7db5-4fdb-869f-2628d1c71307', '', '', null, 'f751013c-4330-4bc9-afc0-f7b34a399636', '2020-11-22 23:18:34', 'org', '15', '2020-12-07 23:18:34', '', '', '', '', '', '0', '已发布');

-- ----------------------------
-- Table structure for received_file
-- ----------------------------
DROP TABLE IF EXISTS `received_file`;
CREATE TABLE `received_file` (
  `id` varchar(255) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `ip_fs_hash` varchar(255) NOT NULL,
  `user_id` varchar(255) DEFAULT NULL,
  `file_name` varchar(255) NOT NULL,
  `size` varchar(255) DEFAULT NULL,
  `type` varchar(255) NOT NULL,
  `classification` varchar(255) NOT NULL,
  `approve_his` varchar(255) DEFAULT NULL,
  `sent_account` varchar(255) DEFAULT NULL,
  `receive_name` varchar(255) DEFAULT NULL,
  `sent_date` varchar(255) DEFAULT NULL,
  `validity_period` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `level` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_received_file_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of received_file
-- ----------------------------
INSERT INTO `received_file` VALUES ('06adfc14-9a60-4f22-9263-3ce2e223c973', '', '', null, 'QmWLFWydB5QxzxC5ztg3wcFETy1NGaK4k2dTCySDvqTDwa', '174432e3-9cb3-4e6b-8942-1d9ae4a30896', 'task2.ipynb', '38228', '.ipynb', '核心商密', '', 'youkai', '全体部门', '2020-11-22 23:18:34', '15', '已过期', '2');
INSERT INTO `received_file` VALUES ('07f6d038-0b1e-4a72-9d48-70b3d60ca577', '', '', null, 'QmaKcPSyvX8C6GuAqRBwksri8c9JZ8bkC6XfjhNvkTwusr', 'ef9f70cb-cb02-4706-a779-8719e652e0eb', 'build_test.py', '1041', '.py', '普通商密', '一级审核通过', 'youxuan', '尤旋', '2020-11-22 23:46:51', '15', '已过期', '1');
INSERT INTO `received_file` VALUES ('3e79f743-5798-4921-8063-3d9a731bc1e6', '', '', null, 'QmWLFWydB5QxzxC5ztg3wcFETy1NGaK4k2dTCySDvqTDwa', '2', 'task2.ipynb', '38228', '.ipynb', '核心商密', '', 'youkai', '全体部门', '2020-11-22 23:18:34', '15', '已过期', '2');
INSERT INTO `received_file` VALUES ('878d825d-7f72-41f2-b3c1-cff5d9dcb0b3', '', '', null, 'QmWLFWydB5QxzxC5ztg3wcFETy1NGaK4k2dTCySDvqTDwa', '1', 'task2.ipynb', '38228', '.ipynb', '核心商密', '', 'youkai', '全体部门', '2020-11-22 23:18:34', '15', '已过期', '2');
INSERT INTO `received_file` VALUES ('89740061-cd08-451d-8ecc-3bcec7ac400b', '', '', null, 'QmWLFWydB5QxzxC5ztg3wcFETy1NGaK4k2dTCySDvqTDwa', 'd24b072a-b988-4784-97c2-7aaea988200a', 'task2.ipynb', '38228', '.ipynb', '核心商密', '', 'youkai', '全体部门', '2020-11-22 23:18:34', '15', '已过期', '2');
INSERT INTO `received_file` VALUES ('8ceaabd9-aa34-4960-8444-f47106057933', '', '', null, 'QmbFMke1KXqnYyBBWxB74N4c5SBnJMVAiMNRcGu6x1AwQH', 'ef9f70cb-cb02-4706-a779-8719e652e0eb', 'test.py', '0', '.py', '公开', '', 'youkai', '王者荣耀开发部', '2020-11-22 23:17:11', '15', '已过期', '2');
INSERT INTO `received_file` VALUES ('9333c4d7-27b0-4fd1-b9e0-f6c58e88883b', '', '', null, 'QmUSxy2ZmW4kaGfbVbV7LpbHfzmeyGs9HWr5UMabt9Avp1', 'ef9f70cb-cb02-4706-a779-8719e652e0eb', 'customer_information.csv', '748190', '.csv', '普通商密', '一级审核通过', 'youkai2', '尤旋', '2020-11-22 23:42:01', '15', '已过期', '1');
INSERT INTO `received_file` VALUES ('abb717d6-81a5-4373-a945-184ef9b104d7', '', '', null, 'QmWLFWydB5QxzxC5ztg3wcFETy1NGaK4k2dTCySDvqTDwa', 'ef9f70cb-cb02-4706-a779-8719e652e0eb', 'task2.ipynb', '38228', '.ipynb', '核心商密', '', 'youkai', '全体部门', '2020-11-22 23:18:34', '15', '已过期', '2');
INSERT INTO `received_file` VALUES ('d21bd695-9aca-480f-8602-08d3c9693bfe', '', '', null, 'Qma61YHyTA3v6rqgexgP3m3QgNhTUFEaP6rVKfb6r4DH5u', '136f3148-3f61-4f13-868a-6553c60a93b0', 'output2.csv', '827626', '.csv', '普通商密', '一级审核通过', '32032219950429623X', 'youxuan2', '2020-11-22 23:39:59', '15', '已过期', '1');
INSERT INTO `received_file` VALUES ('d956d633-1169-4984-9d7d-b6cabc9e7b8b', '', '', null, 'QmYuj3DVGq562nRtQrRTybMNRkVZiAiNJQSj9sTwEJJKQ3', 'c4e8fcba-3127-40b8-b6b1-0eb2b03f4d13', 'merge_normal.csv', '4260049', '.csv', '公开', '', '32032219950429623X', 'youkai', '2020-11-22 23:14:45', '15', '已过期', '1');
INSERT INTO `received_file` VALUES ('e11f5bd6-50bf-427c-94f0-9ee327a980ec', '', '', null, 'QmWLFWydB5QxzxC5ztg3wcFETy1NGaK4k2dTCySDvqTDwa', 'c4e8fcba-3127-40b8-b6b1-0eb2b03f4d13', 'task2.ipynb', '38228', '.ipynb', '核心商密', '', 'youkai', '全体部门', '2020-11-22 23:18:34', '15', '已过期', '2');
INSERT INTO `received_file` VALUES ('eab5baf4-6a7e-44f2-8ad5-c99c6646cbac', '', '', null, 'QmWLFWydB5QxzxC5ztg3wcFETy1NGaK4k2dTCySDvqTDwa', '136f3148-3f61-4f13-868a-6553c60a93b0', 'task2.ipynb', '38228', '.ipynb', '核心商密', '', 'youkai', '全体部门', '2020-11-22 23:18:34', '15', '已过期', '2');
INSERT INTO `received_file` VALUES ('f8d9e93a-9fdc-4254-b081-96efb4a937f9', '', '', null, 'QmWLFWydB5QxzxC5ztg3wcFETy1NGaK4k2dTCySDvqTDwa', '3', 'task2.ipynb', '38228', '.ipynb', '核心商密', '', 'youkai', '全体部门', '2020-11-22 23:18:34', '15', '已过期', '2');
INSERT INTO `received_file` VALUES ('fdc3ffa3-0806-4a68-a44f-e40a99c0fc18', '', '', null, 'QmeG5dn77zkUz1ZGaNvKuCSWhe7f2269GxGa7TdMhz6BC4', '136f3148-3f61-4f13-868a-6553c60a93b0', 'presentation.csv', '400616158', '.csv', '普通商密', '一级审核通过', '32032219950429623X', 'youxuan2', '2020-11-22 23:44:42', '15', '已过期', '1');

-- ----------------------------
-- Table structure for role
-- ----------------------------
DROP TABLE IF EXISTS `role`;
CREATE TABLE `role` (
  `id` varchar(255) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `info` varchar(255) NOT NULL,
  `create_by` varchar(255) DEFAULT NULL,
  `update_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_role_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of role
-- ----------------------------
INSERT INTO `role` VALUES ('1', '0000-00-00 00:00:00', '0000-00-00 00:00:00', null, 'secadmin', '安全保密管理员', 'youxuan', 'youxuan');
INSERT INTO `role` VALUES ('2', '000023432', '0234324', null, 'sysadmin', '系统管理员', 'youxuan', 'youxuan');
INSERT INTO `role` VALUES ('3', '234324', '234324', null, 'auditor', '审计员', 'youxuan', 'youxuan');
INSERT INTO `role` VALUES ('4', '234', '32432', null, 'normal', '普通用户', 'youxuan', 'youxuan');
INSERT INTO `role` VALUES ('5', '324', '32432', null, 'departadmin', '管理员', 'youxuan', 'youxuan');
INSERT INTO `role` VALUES ('6', '23234', '23432', null, 'lead', '领导', 'youxuan', 'youxaun');

-- ----------------------------
-- Table structure for role_permission
-- ----------------------------
DROP TABLE IF EXISTS `role_permission`;
CREATE TABLE `role_permission` (
  `permission` varchar(255) NOT NULL,
  `role_id` varchar(255) NOT NULL,
  PRIMARY KEY (`permission`,`role_id`) 
);

-- ----------------------------
-- Records of role_permission
-- ----------------------------
INSERT INTO `role_permission` VALUES ('approval', '6');
INSERT INTO `role_permission` VALUES ('approval_one', '5');
INSERT INTO `role_permission` VALUES ('approval_two', '6');
INSERT INTO `role_permission` VALUES ('receive_file', '4');
INSERT INTO `role_permission` VALUES ('receive_file', '5');
INSERT INTO `role_permission` VALUES ('release\r\n\r\n_file', '5');
INSERT INTO `role_permission` VALUES ('send_file', '4');
INSERT INTO `role_permission` VALUES ('send_file', '5');
INSERT INTO `role_permission` VALUES ('view_file', '4');
INSERT INTO `role_permission` VALUES ('view_file', '5');

-- ----------------------------
-- Table structure for send_record
-- ----------------------------
DROP TABLE IF EXISTS `send_record`;
CREATE TABLE `send_record` (
  `id` varchar(255) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `file_id` varchar(255) DEFAULT NULL,
  `send_date` varchar(255) DEFAULT NULL,
  `validity_period` varchar(255) DEFAULT NULL,
  `end_date` varchar(255) DEFAULT NULL,
  `receiver_account` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `detail` varchar(255) DEFAULT NULL,
  `approve_his` varchar(255) DEFAULT NULL,
  `approver` varchar(255) DEFAULT NULL,
  `sub_approver` varchar(255) DEFAULT NULL,
  `file_approval` varchar(255) NOT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_send_record_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of send_record
-- ----------------------------
INSERT INTO `send_record` VALUES ('24733004-b2c8-4060-ba8d-2d884118b0b3', '', '', null, '3e71585c-9b0c-442b-830c-778f54761e56', '2020-11-22 23:41:30', '15', '2020-12-07 23:41:30', 'youxuan2', '已过期', '2', '2020-11-22 23:44:42审核通过', 'youxuan', '', '2');
INSERT INTO `send_record` VALUES ('34924f3c-a89c-4066-9d41-50a680d416bb', '', '', null, 'edad0c7a-8cab-4562-b2dd-3037e8f585d3', '2020-11-22 23:46:37', '15', '2020-12-07 23:46:37', '32032219950429623X', '已过期', '2', '2020-11-22 23:46:51审核通过', 'youxuan', '', '2');
INSERT INTO `send_record` VALUES ('6f29b90d-9a6c-41e3-82f6-634a8fef1cea', '', '', null, '5c847ee5-7e63-433b-8436-8a0aa950f5ab', '2020-11-22 23:39:04', '15', '2020-12-07 23:39:04', 'youxuan2', '已过期', '2', '2020-11-22 23:39:59审核通过', 'youxuan', '', '2');
INSERT INTO `send_record` VALUES ('9772bdca-62cf-4459-a74b-b16dacfbe690', '', '', null, '532985d8-cba9-4a6d-b7e0-d4da7dd2b08e', '2020-11-22 23:14:45', '15', '2020-12-07 23:14:45', 'youkai', '已过期', '2', '', '', '', '2');
INSERT INTO `send_record` VALUES ('e9c0a824-905b-419f-bec7-9e49384ad290', '', '', null, 'ce4291bb-3eae-4d2c-854d-7cc3bc020acc', '2020-11-22 23:41:30', '15', '2020-12-07 23:41:30', '32032219950429623X', '已过期', '2', '2020-11-22 23:42:01审核通过', 'youxuan', '', '2');

-- ----------------------------
-- Table structure for user
-- ----------------------------
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user` (
  `id` varchar(255) NOT NULL,
  `created_at` varchar(255) DEFAULT NULL,
  `updated_at` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `uuid` varchar(255) NOT NULL,
  `user_name` varchar(255) NOT NULL,
  `user_account` varchar(255) NOT NULL,
  `user_password` varchar(255) NOT NULL,
  `department_id` varchar(255) DEFAULT NULL,
  `user_type` varchar(255) DEFAULT NULL,
  `user_status` varchar(255) NOT NULL,
  `user_confidentiality` varchar(255) NOT NULL,
  `user_order` int(11) NOT NULL,
  `user_ip` varchar(255) NOT NULL,
  `user_space` bigint(20) NOT NULL,
  `user_total_space` bigint(20) NOT NULL,
  `login_failures` int(11) NOT NULL,
  `uppass_time` varchar(255) DEFAULT NULL,
  `publish_level` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`) ,
  KEY `idx_user_deleted_at` (`deleted_at`) 
);

-- ----------------------------
-- Records of user
-- ----------------------------
INSERT INTO `user` VALUES ('1', '2020-08-01 10:00:00', '2020-12-12 13:46:34.876246', null, 'sdfjposdjfpsdfewjfo12', 'sysadmin', 'sysadmin', '8074e0b9e03e4d0f4933', '', '系统管理员', '在线', '核心商密', '100', '', '1073741824', '1073741824', '1', '2020-11-18 17:13:49', null);
INSERT INTO `user` VALUES ('136f3148-3f61-4f13-868a-6553c60a93b0', '2020-11-22 23:10:43', '2020-11-24 19:50:24.548013', null, '136f3148-3f61-4f13-868a-6553c60a93b0', 'youxuan2', 'youxuan2', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '普通用户', '离线', '核心商密', '100', '192.168.43.215', '21474836480', '21474836480', '1', '2020-11-24 19:50:24', null);
INSERT INTO `user` VALUES ('174432e3-9cb3-4e6b-8942-1d9ae4a30896', '2020-11-22 23:10:23', '2020-12-13 14:13:53.441275', null, '174432e3-9cb3-4e6b-8942-1d9ae4a30896', 'youxuan', 'youxuan', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '管理员', '在线', '内部', '100', '192.168.1.173', '21474835439', '21474836480', '1', '2020-11-24 19:50:28', null);
INSERT INTO `user` VALUES ('2', '2020-08-01 10:00:00', '2020-11-24 19:48:47.004906', null, 'sdfjposdjfpsdfewjfo23', 'secadmin', 'secadmin', '8074e0b9e03e4d0f4933', '', '安全保密管理员', '在线', '普通商密', '99', '', '1073741824', '1073741824', '1', '2020-11-18 19:54:15', '0');
INSERT INTO `user` VALUES ('2162fbae-3bd6-4453-877e-d770df4c52e9', '2020-11-24 19:47:10', '', null, '2162fbae-3bd6-4453-877e-d770df4c52e9', '小张8', 'test8', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '普通用户', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:10', null);
INSERT INTO `user` VALUES ('3', '2020-08-01 10:00:00', '2020-11-24 20:06:06.360912', null, 'sdfjposdjfpsdfewjfo213', 'auditor', 'auditor', '8074e0b9e03e4d0f4933', '', '审计员', '在线', '核心商密', '100', '192.168.0.1', '1073741824', '1073741824', '1', '2020-11-18 19:21:14', null);
INSERT INTO `user` VALUES ('4605d8b8-647e-43d8-9b49-8c0f23efa328', '2020-11-24 19:47:10', '2020-12-09 17:07:28.798471', null, '4605d8b8-647e-43d8-9b49-8c0f23efa328', '小张11', 'test11', '8074e0b9e03e4d0f4933', 'edc685c3-77c1-476d-9188-2fe1cb9391d2', '普通用户', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:10', null);
INSERT INTO `user` VALUES ('473e6b31-9a36-41b7-b007-4b22be79e1a8', '2020-11-24 19:47:10', '2020-11-24 19:51:38.939945', null, '473e6b31-9a36-41b7-b007-4b22be79e1a8', '小张9', 'test9', '8074e0b9e03e4d0f4933', 'edc685c3-77c1-476d-9188-2fe1cb9391d2', '普通用户', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:10', null);
INSERT INTO `user` VALUES ('4c6f2615-1344-4ae3-840d-078c88c2570f', '2020-11-24 19:47:09', '2020-12-09 21:14:12.503163', null, '4c6f2615-1344-4ae3-840d-078c88c2570f', '小张1', 'test1', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '管理员', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:09', '3');
INSERT INTO `user` VALUES ('4c7ce316-e59c-41df-9ba3-7ef3cf480ebf', '2020-11-24 19:47:09', '2020-12-09 21:14:17.794133', null, '4c7ce316-e59c-41df-9ba3-7ef3cf480ebf', '小张4', 'test4', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '领导,管理员', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:09', '3');
INSERT INTO `user` VALUES ('5fab2eca-c180-4e65-aafd-10489cb6fb99', '2020-11-24 19:47:09', '2020-12-09 21:15:02.055791', null, '5fab2eca-c180-4e65-aafd-10489cb6fb99', '小张5', 'test5', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '领导,管理员', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:09', '2');
INSERT INTO `user` VALUES ('6fcfad3e-a973-4acb-9262-5f38941b0b66', '2020-11-24 19:47:10', '2020-12-09 21:14:40.681029', null, '6fcfad3e-a973-4acb-9262-5f38941b0b66', '小张12', 'test12', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '领导', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:10', null);
INSERT INTO `user` VALUES ('906825ff-a3ba-4a09-ac12-47a6ba6b6117', '2020-11-24 19:47:10', '2020-11-24 19:52:24.205379', null, '906825ff-a3ba-4a09-ac12-47a6ba6b6117', '小张10', 'test10', '8074e0b9e03e4d0f4933', 'edc685c3-77c1-476d-9188-2fe1cb9391d2', '普通用户', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:10', null);
INSERT INTO `user` VALUES ('c4e8fcba-3127-40b8-b6b1-0eb2b03f4d13', '2020-11-22 23:10:07', '2020-11-24 20:00:39.220165', null, 'c4e8fcba-3127-40b8-b6b1-0eb2b03f4d13', 'youkai', 'youkai', '8074e0b9e03e', '3ed01695-4156-405f-88da-85d358914e65', '普通用户', '在线', '内部', '100', '192.168.43.215', '21474798252', '21474836480', '1', '2020-11-22 23:10:07', null);
INSERT INTO `user` VALUES ('ce82df65-3eda-4960-938d-44d6cfd03eba', '2020-11-24 19:47:09', '', null, 'ce82df65-3eda-4960-938d-44d6cfd03eba', '小张2', 'test2', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '普通用户', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:09', null);
INSERT INTO `user` VALUES ('d24b072a-b988-4784-97c2-7aaea988200a', '2020-11-22 23:10:12', '2020-11-24 19:54:10.005864', null, 'd24b072a-b988-4784-97c2-7aaea988200a', 'youkai2', 'youkai2', '8074e0b9e03e', '3ed01695-4156-405f-88da-85d358914e65', '普通用户', '离线', '内部', '100', '192.168.43.215', '21474088290', '21474836480', '1', '2020-11-22 23:10:12', null);
INSERT INTO `user` VALUES ('d41f4a38-2df0-47c2-a4af-2811d33bda47', '2020-11-24 19:47:10', '', null, 'd41f4a38-2df0-47c2-a4af-2811d33bda47', '小张7', 'test7', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '普通用户', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:10', null);
INSERT INTO `user` VALUES ('d5c55315-71f5-4d5a-9ded-58702cb0b58b', '2020-11-24 19:47:09', '', null, 'd5c55315-71f5-4d5a-9ded-58702cb0b58b', '小张6', 'test6', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '普通用户', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:09', null);
INSERT INTO `user` VALUES ('e9c0083f-f711-4349-8f83-3b96867bb73a', '2020-11-24 19:47:09', '', null, 'e9c0083f-f711-4349-8f83-3b96867bb73a', '小张3', 'test3', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '普通用户', '在线', '核心商密', '100', '127.0.0.1', '21474836480', '21474836480', '1', '2020-11-24 19:47:09', null);
INSERT INTO `user` VALUES ('ef9f70cb-cb02-4706-a779-8719e652e0eb', '2020-11-22 22:07:23', '2020-11-22 23:47:05.614551', null, 'ef9f70cb-cb02-4706-a779-8719e652e0eb', '尤旋', '32032219950429623X', '8074e0b9e03e4d0f4933', '3ed01695-4156-405f-88da-85d358914e65', '普通用户', '在线', '核心商密', '100', '192.168.43.215', '21069095649', '21474836480', '1', '2020-11-22 23:07:50', null);

-- ----------------------------
-- Table structure for user_role
-- ----------------------------
DROP TABLE IF EXISTS `user_role`;
CREATE TABLE `user_role` (
  `role_id` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  PRIMARY KEY (`role_id`,`user_id`) 
);

-- ----------------------------
-- Records of user_role
-- ----------------------------
INSERT INTO `user_role` VALUES ('4', '136f3148-3f61-4f13-868a-6553c60a93b0');
INSERT INTO `user_role` VALUES ('4', '174432e3-9cb3-4e6b-8942-1d9ae4a30896');
INSERT INTO `user_role` VALUES ('4', '2162fbae-3bd6-4453-877e-d770df4c52e9');
INSERT INTO `user_role` VALUES ('4', '4605d8b8-647e-43d8-9b49-8c0f23efa328');
INSERT INTO `user_role` VALUES ('4', '473e6b31-9a36-41b7-b007-4b22be79e1a8');
INSERT INTO `user_role` VALUES ('4', '4c6f2615-1344-4ae3-840d-078c88c2570f');
INSERT INTO `user_role` VALUES ('4', '4c7ce316-e59c-41df-9ba3-7ef3cf480ebf');
INSERT INTO `user_role` VALUES ('4', '5fab2eca-c180-4e65-aafd-10489cb6fb99');
INSERT INTO `user_role` VALUES ('4', '6fcfad3e-a973-4acb-9262-5f38941b0b66');
INSERT INTO `user_role` VALUES ('4', '906825ff-a3ba-4a09-ac12-47a6ba6b6117');
INSERT INTO `user_role` VALUES ('4', 'c4e8fcba-3127-40b8-b6b1-0eb2b03f4d13');
INSERT INTO `user_role` VALUES ('4', 'ce82df65-3eda-4960-938d-44d6cfd03eba');
INSERT INTO `user_role` VALUES ('4', 'd24b072a-b988-4784-97c2-7aaea988200a');
INSERT INTO `user_role` VALUES ('4', 'd41f4a38-2df0-47c2-a4af-2811d33bda47');
INSERT INTO `user_role` VALUES ('4', 'd5c55315-71f5-4d5a-9ded-58702cb0b58b');
INSERT INTO `user_role` VALUES ('4', 'e9c0083f-f711-4349-8f83-3b96867bb73a');
INSERT INTO `user_role` VALUES ('4', 'ef9f70cb-cb02-4706-a779-8719e652e0eb');
INSERT INTO `user_role` VALUES ('5', '4c6f2615-1344-4ae3-840d-078c88c2570f');
INSERT INTO `user_role` VALUES ('5', '4c7ce316-e59c-41df-9ba3-7ef3cf480ebf');
INSERT INTO `user_role` VALUES ('5', '5fab2eca-c180-4e65-aafd-10489cb6fb99');
INSERT INTO `user_role` VALUES ('6', '4c7ce316-e59c-41df-9ba3-7ef3cf480ebf');
INSERT INTO `user_role` VALUES ('6', '5fab2eca-c180-4e65-aafd-10489cb6fb99');
INSERT INTO `user_role` VALUES ('6', '6fcfad3e-a973-4acb-9262-5f38941b0b66');
