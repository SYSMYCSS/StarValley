/* StarValley · API 合集 数据（纯前端内嵌，离线可用） */
window.SV_API_DATA = [
  // ========== 图片 ==========
  { id: 'sv-furry', name: 'Furry 随机图 API', desc: 'furry.ist 提供的兽图随机接口，返回随机动物与兽人图片。', url: 'https://api.furry.ist/furry-img/', docs: 'https://api.furry.ist/', category: '图片' },
  { id: 'sv-picsum', name: 'Lorem Picsum 随机图', desc: '免费随机占位图接口，可指定宽高、种子和灰度，适合开发调试。', url: 'https://picsum.photos/400/300', docs: 'https://picsum.photos/', category: '图片' },
  { id: 'sv-dogceo', name: 'Dog CEO 狗狗图', desc: '基于斯坦福狗狗数据集的免费接口，130+ 犬种、2 万+ 高清图片，无需 key。', url: 'https://dog.ceo/api/breeds/image/random', docs: 'https://dog.ceo/dog-api/', category: '图片' },
  { id: 'sv-randomfox', name: 'RandomFox 随机狐狸', desc: '返回随机狐狸照片的 JSON 接口，简单好用，无需鉴权。', url: 'https://randomfox.ca/floof/', docs: 'https://randomfox.ca/', category: '图片' },
  { id: 'sv-cataas', name: 'Cataas 猫咪图', desc: 'Cat as a Service，可返回随机猫咪图片，支持在图上叠加自定义文字。', url: 'https://cataas.com/cat', docs: 'https://cataas.com/', category: '图片' },
  // ========== 壁纸 ==========
  { id: 'sv-yumus', name: '俞木声壁纸 API', desc: '免 key 壁纸随机接口，可按品牌与分类获取高清壁纸。', url: 'https://www.yumus.cn/api/?brand=360&type=3', docs: 'https://www.yumus.cn/apidoc', category: '壁纸' },
  { id: 'sv-bing', name: 'Bing 每日壁纸', desc: '微软必应官方每日一图接口，无鉴权免费，可获取近 7 天壁纸元数据。', url: 'https://cn.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1', docs: 'https://github.com/TimothyYe/bing-wallpaper/', category: '壁纸' },
  { id: 'sv-bimg', name: 'bimg.cc 随机壁纸', desc: '基于 Bing 壁纸的随机接口，支持指定宽高、地区和 4K，直接返回图片。', url: 'https://api.bimg.cc/random?w=1920&h=1080&mkt=zh-CN', docs: 'https://github.com/flow2000/bing-wallpaper-api', category: '壁纸' },
  // ========== 工具 ==========
  { id: 'sv-qrserver', name: 'QRServer 二维码生成', desc: 'goqr.me 提供的免费二维码接口，无需注册，支持 PNG/SVG，可调尺寸和颜色。', url: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Hello', docs: 'https://goqr.me/api/', category: '工具' },
  { id: 'sv-qrtool', name: 'qrtool.cn 二维码生成', desc: '国内稳定的免费二维码生成接口，支持 HTTPS 跨域，直接返回 PNG 图片流。', url: 'https://api.qrtool.cn/?text=Hello&size=200', docs: 'https://qrtool.cn/open/', category: '工具' },
  // ========== 音乐 ==========
  { id: 'sv-uomg-music', name: 'Uomg 随机音乐', desc: '随机返回网易云音乐歌曲信息，支持热歌榜/新歌榜等分类，可输出 JSON 或 MP3。', url: 'https://api.uomg.com/api/rand.music?sort=热歌榜&format=json', docs: 'https://api.uomg.com/', category: '音乐' },
  // ========== 开发 ==========
  { id: 'sv-jsonplaceholder', name: 'JSONPlaceholder 假数据', desc: '免费在线 REST API，提供用户、帖子、评论等假数据，适合前端开发调试。', url: 'https://jsonplaceholder.typicode.com/posts/1', docs: 'https://jsonplaceholder.typicode.com/', category: '开发' },
  { id: 'sv-openmeteo', name: 'Open-Meteo 天气', desc: '开源免费天气 API，无需 API Key，支持全球天气预报、历史数据和空气质量。', url: 'https://api.open-meteo.com/v1/forecast?latitude=32.06&longitude=118.8&current=temperature_2m,weather_code', docs: 'https://open-meteo.com/en/docs', category: '开发' },
  { id: 'sv-randomuser', name: 'Random User 随机用户', desc: '随机生成用户数据（姓名、头像、邮箱、电话等），支持多国籍和格式，免费无限制。', url: 'https://randomuser.me/api/', docs: 'https://randomuser.me/', category: '开发' },
  { id: 'sv-ipapi', name: 'IP-API IP 信息查询', desc: '免费 IP 地理位置查询接口，返回国家、省份、城市、经纬度和运营商等信息。', url: 'https://ip-api.com/json/8.8.8.8?lang=zh-CN', docs: 'https://ip-api.com/docs/', category: '开发' },
  { id: 'sv-hitokoto', name: '一言 Hitokoto', desc: '免费随机一言 API，返回动漫、诗词、歌词、小说、网络语等精选句子，支持按类型筛选，无需鉴权。', url: 'https://v1.hitokoto.cn/', docs: 'https://developer.hitokoto.cn/sentence/', category: '开发' },
  { id: 'sv-github', name: 'GitHub API', desc: 'GitHub 官方 REST API，可查询仓库、用户、issue、release 等信息，公共数据免 key。', url: 'https://api.github.com/repos/octocat/Hello-World', docs: 'https://docs.github.com/rest', category: '开发' },
  { id: 'sv-astronomy', name: 'Astronomy Engine 天文', desc: '高精度天文计算引擎，用于推算头顶星座、日月位置、星历等（本页星相功能同款）。', url: 'https://unpkg.com/astronomy-engine/astronomy.browser.js', docs: 'https://github.com/cosinekitty/astronomy', category: '开发' },
  // ========== 其他 ==========
  { id: 'sv-bored', name: 'Bored API 无聊建议', desc: '随机返回一件可以做的事，帮你打发无聊时间，无鉴权免费。', url: 'https://www.boredapi.com/api/activity', docs: 'https://www.boredapi.com/', category: '其他' },
  { id: 'sv-agify', name: 'Agify 年龄预测', desc: '根据姓名预测年龄，支持全球姓名，返回 JSON，简单有趣。', url: 'https://api.agify.io/?name=meili', docs: 'https://agify.io/', category: '其他' }
];
