# 故宫博物院 · 六百年紫禁城

一个面向故宫博物院官方展示的静态网站，纯 HTML / CSS / JavaScript 实现，无任何构建工具依赖。

## 功能概览

- 顶部固定导航栏（桌面 + 移动端汉堡菜单），含搜索框
- 首页 Hero 区：开放时间卡片、在线订票、联系电话、交通/须知/导览入口
- 资讯与公告区
- 藏品展示区（网格卡片）
- 展览区：常设展览、临时展览、数字展览三类
- 图片轮播（自动播放 + 手动切换 + 指示点）
- 🎯 知识问答小游戏弹窗
- 页脚

## 目录结构

```
gugong-website/
├── index.html          # 页面主入口
├── css/
│   └── style.css       # 全部样式
├── js/
│   └── main.js         # 轮播、问答、搜索、问候、响应式等交互
├── images/
│   ├── hero-bg.jpg
│   ├── badge.jpg
│   ├── carousel-*.jpg
│   ├── collections/    # 藏品图片
│   └── exhibitions/    # 展览图片（permanent / temporary / digital）
└── README.md
```

## 本地预览

任选其一：

```powershell
# 方式一：Python 内置服务器
python -m http.server 8080

# 方式二：Node.js http-server（需先 npm i -g http-server）
http-server -p 8080

# 方式三：直接双击 index.html（部分功能如 tel: 链接仍可正常工作）
```

然后浏览器访问 `http://localhost:8080`。

## 技术栈

| 类别 | 选型 |
| ---- | ---- |
| 结构 | 原生 HTML5 |
| 样式 | 原生 CSS3（响应式、Flex/Grid、CSS 变量、无框架） |
| 交互 | 原生 ES5 JavaScript（IIFE 封装，无外部依赖） |
| 图片 | 本地静态资源，按业务分子目录 |

## 设计要点

- 主色 `#8B1A1A`（宫墙红）+ `#FFD700`（琉璃黄），整体风格庄重典雅
- 字体优先 PingFang SC / Microsoft YaHei，保证中文可读性
- 断点覆盖桌面（≥1024px）、平板（768–1023px）、手机（<768px）
- 所有交互逻辑集中在 `js/main.js`，按功能划分为 `initCarousel` / `initQuiz` / `initSearch` / `initGreeting` / `initMobileNav`

## 后续可扩展方向

- 接入真实票务接口与藏品检索 API
- 图片延迟加载与 WebP 格式替换，优化加载速度
- 增加多语言（中/英）切换
- 改为组件化（Vue / React）或接入 CMS（如 Hugo、Jekyll）以方便非技术人员维护内容
