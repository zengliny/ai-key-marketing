# 🚀 AI-Key 多业务获客系统

基于 Cloudflare Workers + 飞书免费功能搭建的零成本获客系统，支持房产投资、民宿运营、旅游服务、金融咨询四大业务板块，自动收集客户线索，实时同步到飞书。

## ✨ 功能特性
### 🎯 四大业务板块
- 🏠 **房产投资** - 房产投资咨询、政策解读、风险评估
- 🏡 **民宿运营** - 民宿选址、装修、运营、推广一站式指导
- ✈️ **旅游服务** - 小众目的地推荐、定制旅行方案
- 💰 **金融服务** - 公积金贷款、提现技巧、资金规划指导

### 🔧 核心功能
- ✅ 响应式页面设计，完美适配移动端
- ✅ 资料下载留资功能，自动收集客户线索
- ✅ 表单数据自动同步到飞书多维表格
- ✅ 新线索实时推送到飞书群机器人，第一时间跟进
- ✅ 提交后自动返回资料下载链接
- ✅ 完整的联系我们和在线留言功能
- ✅ 完全基于 Cloudflare 免费额度，零成本运行

### 🛠️ 技术栈
- **前端**：HTML + Tailwind CSS + 原生 JavaScript
- **后端**：Cloudflare Workers (Serverless)
- **数据存储**：飞书多维表格（免费）
- **通知**：飞书群机器人（免费）
- **文件存储**：飞书云盘/Cloudflare Pages（免费）

## 🚀 快速部署

### 1. 环境准备
- 注册 Cloudflare 账号：https://dash.cloudflare.com/
- 安装 Wrangler CLI：`npm install -g wrangler`
- 登录 Wrangler：`wrangler login`

### 2. 飞书配置（全免费）
#### 2.1 创建飞书多维表格
1. 打开飞书，新建多维表格
2. 添加列：姓名、手机号、微信、需求类型、来源页面、提交时间
3. 记录下：`App ID` 和 `Table ID`（在表格URL中可以找到）

#### 2.2 创建飞书应用
1. 访问飞书开放平台：https://open.feishu.cn/
2. 创建企业自建应用，开通「多维表格」权限
3. 记录下 `App Token`

#### 2.3 创建飞书群机器人
1. 新建飞书群 → 群设置 → 添加机器人 → 自定义机器人
2. 复制 Webhook 地址

### 3. 项目配置
修改 `wrangler.toml` 文件中的环境变量：
```toml
[vars]
FEISHU_BOT_WEBHOOK = "你的飞书机器人Webhook地址"
FEISHU_APP_TOKEN = "你的飞书应用Token"
FEISHU_TABLE_APP_ID = "你的飞书多维表格App ID"
FEISHU_TABLE_ID = "你的飞书多维表格ID"
```

### 4. 安装依赖
```bash
npm install
```

### 5. 本地开发调试
```bash
npm run dev
```
访问 http://localhost:8787 查看效果

### 6. 部署到 Cloudflare
```bash
npm run deploy
```

### 7. 绑定自定义域名
在 Cloudflare Workers 控制台中，绑定你的域名 `ai-key.top`，自动开启SSL。

## 📁 项目结构
```
ai-key-marketing/
├── src/
│   ├── index.js              # 主入口，路由配置
│   ├── api/
│   │   └── submit-form.js    # 表单提交API，飞书集成
│   ├── components/
│   │   └── common.js         # 公共组件：头部、导航、页脚、表单
│   └── pages/
│       ├── home.js           # 首页
│       ├── fangchan.js       # 房产投资页面
│       ├── minsu.js          # 民宿运营页面
│       ├── travel.js         # 旅游服务页面
│       ├── gongjijin.js      # 金融服务页面
│       ├── download.js       # 资料下载中心
│       ├── contact.js        # 联系我们页面
│       └── success.js        # 提交成功页面
├── public/                   # 静态资源（图片、PDF等）
├── wrangler.toml             # Cloudflare Workers 配置
└── package.json              # 项目配置
```

## ⚙️ 自定义配置
### 修改资料下载链接
编辑 `src/api/submit-form.js` 中的 `getDownloadUrl` 函数，替换为你的飞书文档/云盘链接：
```javascript
function getDownloadUrl(type) {
  const downloadMap = {
    'fangchan': '你的房产资料飞书链接',
    'minsu': '你的民宿资料飞书链接',
    'travel': '你的旅游资料飞书链接',
    'gongjijin': '你的公积金资料飞书链接',
  }
  return downloadMap[type] || '/success'
}
```

### 修改联系方式
编辑 `src/components/common.js` 中的页脚部分，替换为你的真实联系方式。

### 添加静态资源
把图片、PDF等静态资源放到 `public` 目录，部署后可以通过 `/static/xxx` 访问。

## 💰 成本测算
**完全零成本！**
- Cloudflare Workers 免费版：10万次请求/天
- Cloudflare Pages 免费版：100GB流量/月
- 飞书免费版：多维表格无限行、机器人免费、5GB云盘
- 仅需要支付域名年费（约30元/年）

## 📊 运营建议
1. **内容更新**：每周更新2-3篇行业干货，优化SEO，获取自然流量
2. **资料钩子**：每个页面设置对应的资料下载点，提高留资转化率
3. **及时跟进**：收到新线索提醒后，24小时内添加客户微信跟进
4. **数据优化**：定期查看飞书表格，分析哪个渠道/页面转化率最高，重点优化

## 📞 技术支持
如果部署过程中有问题，可以参考 Cloudflare 官方文档，或者联系开发者。
