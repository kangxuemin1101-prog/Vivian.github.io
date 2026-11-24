# Vivian — 康雪敏的个人网站

一个可以像操作系统一样探索的个人主页：打开窗口、浏览作品、记笔记、看任务板、切换设备和风格。

基于 [OSWebsite](https://github.com/AIPMAndy/OSWebsite)（MIT）定制，内容已全部换成我自己的经历与项目，并修掉了原版的几个小 bug（项目筛选无效、终端裸 `open` 报错、配置容错）。

## 访问

https://kangxuemin1101-prog.github.io/Vivian.github.io/

打开就是访客模式。设计工作台在 `?mode=studio`。

## 改内容

编辑 `src/config.js` 里的 `SITE` 对象：名字、介绍、时间线、项目和链接都在那。改完提交，GitHub Pages 会自动更新。

## 部署

纯静态文件，零构建、零后端。GitHub Pages 直接从 `main` 分支根目录发布。
