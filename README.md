# sfm-server

## 项目目录
`db`：数据库及SQL脚本

`src`：
- `models`：模型与数据库的表一一对应
- `service`：封装`model`，实现对数据的增删查改等操作
- `controller`：封装`service`，处理业务逻辑
- `routers`：路由处理
- `middleware`：中间件，进行身份认证等

## 项目运行

0. 确保已安装`sqlite3`、`Node.js`
1. 快速开始
    ```
    npm install
    npm run start
    ```
## RPC更新后的项目运行
0. 确保已经安装 `sfm-fibos` 和 `sfm-server`在同一级目录
1. `sfm-fibos`需安装相应的依赖，具体可以查询<https://github.com/dfpp/sfm-fibos>
2. `sfm-server`通过npm安装相关以依赖，
    ```
    su  //进入root
    npm install
    npm install sqlite3
    npm install sleep
    ```
3. 先进入`sfm-fibos/fibos`输入命令`sudo fibos start_fibos/node.js`启动fibos
4. 再另一个终端中进入`sfm-server/db`输入命令`sudo fibos ../../sfm-fibos/fibos/tracker/index.js`启动tracker
5. 在`sfm-server`目录下通过 `npm run start`启动本项目

## 提交过程

0. 克隆项目后，切换到自己分支：`git checkout -b dev-xxx`
1. 提交到本地：`git commit -m xxxx`
2. 提交到github： `git push origin dev-xxx` 

## 提交格式

- \[+\]： 添加新功能
- \[!\]：修复bug
- \[*\]：常规调整与更改，如重构代码、注释的增删改等

