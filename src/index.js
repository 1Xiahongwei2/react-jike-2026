import React from 'react';
import ReactDOM from 'react-dom/client';

import router from './router';
import { RouterProvider } from 'react-router-dom';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <RouterProvider router={router} />
)

//src目录 
/**
 * apis   接口
 * asset  静态资源  图片+样式
 * components  通用组件
 * pages     页面级别组件
 * router   路由Router
 * store     store Redux状态
 * utils    工具函数
 * 
 */


/*
scss

ant Design 是蚂蚁金服出版的在社区使用最刚翻1的React PC端的组件库内置了常用的现成组件 可以帮助我们快速开发


*/