# StarValley · 星谷

一个纯静态的个人浏览器起始页 / 新标签页，附带 API 合集、开发工具箱、二维码生成与解析、全屏时钟等子应用。

无需后端、无需构建、无需 API Key。所有偏好数据保存在浏览器 `localStorage`。

## 运行

直接双击 `index.html` 即可浏览大部分功能。涉及定位、剪贴板、Web Crypto 的功能建议通过 HTTP(S) 访问：

```powershell
# 任选一种静态服务器
python -m http.server 8080
# 或
npx serve .
```

然后打开 `http://localhost:8080/`。线上部署需要 HTTPS 才能稳定使用定位与剪贴板能力。

## 功能

- **起始页**：星空壁纸、动态星点、鼠标视差、时间/日期/问候、入场动画
- **搜索**：Bing / 百度 / 360 切换，搜索历史（本地缓存 150 条，显示 11 条）
- **快捷栏**：磁贴分页、滚轮翻页、添加/排序、JSON 导入导出
- **个性化**：内置壁纸、自定义壁纸 API、主题色、背景跟随幅度
- **天气**：浏览器定位 + Open-Meteo，当前天气、日出日落、5 天预报
- **星相**：本地 astronomy-engine 推算头顶星座、月相、可见行星（按需加载）
- **Live2D**：sandbox iframe 隔离加载，鼠标目光跟随，点击模型打开“关于”
- **API 合集**：约 20 个免费接口，分类/搜索/复制
- **工具箱**：JSON、时间戳、URL、UUID、文本统计、进制、颜色、正则测试、Base64、JWT、哈希、AES-GCM、摩斯；左侧搜索、`/` 快捷聚焦、`#工具名` 深链
- **二维码**：自定义码点/码眼/颜色/背景/Logo/旋转/纠错，PNG 下载，图片解析
- **时钟**：全屏数字时钟

## 目录

```text
index.html              起始页入口
css/style.css           主站样式
js/main.js              主站逻辑
js/bg-parallax.js       背景视差引擎
js/bgfx-ui.js           子页面视差设置浮层
live2d-frame.html       Live2D 独立 iframe
apps/api-collect/       免费 API 合集
apps/tools/             本地开发/编码工具
apps/qrcode/            二维码生成与解析
apps/clock/             全屏数字时钟
assets/                 壁纸、截图、Live2D 模型源文件
js/vendor/              本地第三方依赖
```

## 数据与隐私

- 主题、壁纸、搜索历史、快捷栏等偏好只写入本地 `localStorage`。
- 天气功能会把经纬度发送给 Open-Meteo（免 Key 公共接口）；定位可拒绝，拒绝后使用默认城市。
- 二维码“解析”功能在识别出 URL 后，会通过 `api.allorigins.win` 请求网页标题/描述；如不需要可删除 `fetchUrlMetadata` 调用。
- 自定义壁纸 API 会按填写的地址请求远端资源。
- 页面使用 Google Fonts；网络不可用时会回退到系统字体。

## 第三方与许可

- `astronomy-engine`：MIT，版权归 Don Cross。
- `easy-live2d` / Pixi.js / Live2D Cubism Core：遵循各自许可；Live2D 示例模型版权归原作者所有。
- 发布或再分发前，请确认 Live2D Cubism Core 与模型的使用许可，并保留对应版权声明。

## 已知待办

- `js/vendor/live2d-model.js`、`js/vendor/easy-live2d.bundle.js`、`js/vendor/live2dcubismcore.min.js`、`js/live2d.js` 目前未被页面引用；`live2d-frame.html` 内联了同一套运行时。确认后可删除重复副本，或改为 iframe 引用外部文件。
- 根目录的 `_l2dbuild/`、`_src*.txt`、`_mf.txt`、`_params.txt`、`_q.txt`、`shot-*.png`、`bu_*.png` 等为调试残留，可移至 `docs/` 或删除。
- 尚无自动化测试；建议为进制转换、UUID、MD5、颜色、月相等纯函数补充测试向量。
