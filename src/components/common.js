/**
 * 公共页面组件
 */

// 页面头部
export const head = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI-Key 专业服务平台 - 房产·民宿·旅游·金融</title>
    <meta name="description" content="提供专业的房产投资咨询、民宿运营指导、旅游定制服务、公积金贷款咨询等一站式服务">
    <meta name="keywords" content="房产投资,民宿运营,旅游攻略,公积金贷款,广西旅游">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/font-awesome@4.7.0/css/font-awesome.min.css" rel="stylesheet">
    <style>
        .hero-gradient {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .card-hover {
            transition: all 0.3s ease;
        }
        .card-hover:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            transition: all 0.3s ease;
        }
        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 15px -3px rgba(102, 126, 234, 0.4);
        }
    </style>
</head>
<body class="bg-gray-50 font-sans">
`

// 导航栏
export const nav = `
<nav class="bg-white shadow-lg sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
            <div class="flex items-center">
                <a href="/" class="flex-shrink-0 flex items-center">
                    <span class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">AI-Key</span>
                </a>
                <div class="hidden sm:ml-6 sm:flex sm:space-x-8">
                    <a href="/" class="border-transparent text-gray-500 hover:border-purple-500 hover:text-purple-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                        首页
                    </a>
                    <a href="/fangchan" class="border-transparent text-gray-500 hover:border-purple-500 hover:text-purple-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                        房产投资
                    </a>
                    <a href="/minsu" class="border-transparent text-gray-500 hover:border-purple-500 hover:text-purple-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                        民宿运营
                    </a>
                    <a href="/travel" class="border-transparent text-gray-500 hover:border-purple-500 hover:text-purple-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                        旅游服务
                    </a>
                    <a href="/gongjijin" class="border-transparent text-gray-500 hover:border-purple-500 hover:text-purple-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                        金融服务
                    </a>
                    <a href="/download" class="border-transparent text-gray-500 hover:border-purple-500 hover:text-purple-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                        资料下载
                    </a>
                </div>
            </div>
            <div class="flex items-center">
                <a href="/contact" class="btn-primary text-white px-4 py-2 rounded-lg text-sm font-medium">
                    <i class="fa fa-phone mr-2"></i>立即咨询
                </a>
            </div>
        </div>
    </div>

    <!-- 移动端菜单 -->
    <div class="sm:hidden">
        <div class="px-2 pt-2 pb-3 space-y-1">
            <a href="/" class="bg-purple-50 text-purple-700 block px-3 py-2 rounded-md text-base font-medium">首页</a>
            <a href="/fangchan" class="text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium">房产投资</a>
            <a href="/minsu" class="text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium">民宿运营</a>
            <a href="/travel" class="text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium">旅游服务</a>
            <a href="/gongjijin" class="text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium">金融服务</a>
            <a href="/download" class="text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium">资料下载</a>
        </div>
    </div>
</nav>
`

// 页脚
export const footer = `
<footer class="bg-gray-800 text-white mt-20">
    <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
                <h3 class="text-xl font-bold mb-4">AI-Key 专业服务</h3>
                <p class="text-gray-300 text-sm">
                    专注为中青年群体提供房产投资、民宿运营、旅游定制、金融咨询等一站式专业服务。
                </p>
            </div>
            <div>
                <h4 class="text-lg font-semibold mb-4">业务板块</h4>
                <ul class="space-y-2 text-gray-300 text-sm">
                    <li><a href="/fangchan" class="hover:text-purple-400">房产投资</a></li>
                    <li><a href="/minsu" class="hover:text-purple-400">民宿运营</a></li>
                    <li><a href="/travel" class="hover:text-purple-400">旅游服务</a></li>
                    <li><a href="/gongjijin" class="hover:text-purple-400">金融服务</a></li>
                </ul>
            </div>
            <div>
                <h4 class="text-lg font-semibold mb-4">资源中心</h4>
                <ul class="space-y-2 text-gray-300 text-sm">
                    <li><a href="/download" class="hover:text-purple-400">资料下载</a></li>
                    <li><a href="#" class="hover:text-purple-400">行业资讯</a></li>
                    <li><a href="#" class="hover:text-purple-400">成功案例</a></li>
                    <li><a href="/contact" class="hover:text-purple-400">联系我们</a></li>
                </ul>
            </div>
            <div>
                <h4 class="text-lg font-semibold mb-4">联系方式</h4>
                <ul class="space-y-2 text-gray-300 text-sm">
                    <li class="flex items-center">
                        <i class="fa fa-weixin mr-2"></i>
                        <span>微信：your-wechat-id</span>
                    </li>
                    <li class="flex items-center">
                        <i class="fa fa-phone mr-2"></i>
                        <span>电话：138-xxxx-xxxx</span>
                    </li>
                    <li class="flex items-center">
                        <i class="fa fa-envelope mr-2"></i>
                        <span>邮箱：contact@ai-key.top</span>
                    </li>
                </ul>
            </div>
        </div>
        <div class="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
            <p>© 2026 AI-Key.top 版权所有 | 专业服务平台</p>
        </div>
    </div>
</footer>

<!-- 表单提交JS -->
<script>
async function submitForm(type, source) {
    const name = document.getElementById('name').value
    const phone = document.getElementById('phone').value
    const wechat = document.getElementById('wechat').value

    if (!name || !phone) {
        alert('请填写姓名和手机号')
        return
    }

    const submitBtn = document.getElementById('submitBtn')
    submitBtn.disabled = true
    submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i>提交中...'

    try {
        const response = await fetch('/api/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                phone,
                wechat,
                type,
                source
            })
        })

        const data = await response.json()

        if (data.success) {
            alert('提交成功！即将跳转到资料下载页')
            window.location.href = data.downloadUrl || '/success'
        } else {
            alert('提交失败：' + data.error)
        }
    } catch (error) {
        alert('网络错误，请稍后重试')
    } finally {
        submitBtn.disabled = false
        submitBtn.innerHTML = '<i class="fa fa-download mr-2"></i>立即获取资料'
    }
}
</script>
</body>
</html>
`

// 通用表单组件
export const downloadForm = (type, source) => `
<div class="bg-white p-6 rounded-xl shadow-lg">
    <h3 class="text-xl font-bold text-center mb-6 text-gray-800">
        <i class="fa fa-gift text-purple-500 mr-2"></i>免费领取资料
    </h3>
    <div class="space-y-4">
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">姓名</label>
            <input type="text" id="name" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="请输入您的姓名" required>
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">手机号</label>
            <input type="tel" id="phone" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="请输入您的手机号" required>
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">微信号（选填）</label>
            <input type="text" id="wechat" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="方便我们更快联系您">
        </div>
        <button id="submitBtn" onclick="submitForm('${type}', '${source}')" class="w-full btn-primary text-white py-3 rounded-lg font-medium">
            <i class="fa fa-download mr-2"></i>立即获取资料
        </button>
        <p class="text-xs text-gray-500 text-center mt-3">
            我们承诺保护您的隐私，绝不会泄露您的个人信息
        </p>
    </div>
</div>
`
