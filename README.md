# 安全文件管理系统 server + tracker部分

## 启动项目

0. 确保已安装`fibos`、`Node.js`
1. 安装 server 依赖
    ```
    npm install
    ```
2. 安装 tracker 依赖
    ```
    cd tracker/
    fibos --install
    ```
3. 启动 tracker
    ```
    npm run tracker
    ```
4. 启动 server
    ```
    npm run start
    ```

## 重启项目
0. 清空 fibos 链上数据 （在 sfm-fibos 目录下）
    ```
    npm run fibos:clear
    ```
1. 清空 tracker 链下数据（在 sfm-server 目录下）
    ```
    npm run tracker:clear
    ```
2. 启动 tracker
    ```
    npm run tracker
    ```
3. 启动 server
    ```
    npm run start
    ```

## 项目目录

```
fibos-server/
    ├── db                          // 数据库及SQL脚本
    ├── src                         
    │   ├── controller              // 封装`service`，处理业务逻辑
    │   ├── middleware              // 中间件，进行身份认证、权限检测等
    │   ├── service                 // 封装`model`，实现对数据的增删查改等操作
    │   ├── models                  // 模型与数据库的表一一对应
    │   ├── routers                 // 路由处理
    │   ├── rpc                     // fibos rpc文件
    │   └── util                    // 工具方法
    └── tracker                     // fibos tracker
        ├── defs                    // fibos 链下数据库表结构
        └── hooks                   // hook fibos 事件
```


## 提交过程

0. 克隆项目后，切换到自己分支：`git checkout -b dev-xxx`
1. 提交到本地：`git commit -m xxxx`
2. 提交到github： `git push origin dev-xxx` 

## 提交格式

- \[+\]： 添加新功能
- \[!\]：修复bug
- \[*\]：常规调整与更改，如重构代码、注释的增删改等

