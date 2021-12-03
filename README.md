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

## 提交过程

0. 克隆项目后，切换到自己分支：`git checkout -b dev-xxx`
1. 提交到本地：`git commit -m xxxx`
2. 提交到github： `git push origin dev-xxx` 

## 提交格式

- \[+\]： 添加新功能
- \[!\]：修复bug
- \[*\]：常规调整与更改，如重构代码、注释的增删改等