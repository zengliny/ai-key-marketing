import { head, nav, footer } from '../components/common'

export const htmlContact = head + nav + `
<!-- 页面头部 -->
<section class="bg-gray-800 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
            <h1 class="text-4xl font-bold mb-6">联系我们</h1>
            <p class="text-xl text-gray-300 max-w-3xl mx-auto">
                有任何问题或需求，欢迎随时联系我们，我们将竭诚为您服务
            </p>
        </div>
    </div>
</section>

<!-- 联系方式 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
                <h2 class="text-3xl font-bold mb-8 text-gray-900">联系方式</h2>
                <div class="space-y-8">
                    <div class="flex items-start">
                        <div class="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-weixin text-2xl text-purple-600"></i>
                        </div>
                        <div class="ml-6">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">微信咨询</h3>
                            <p class="text-gray-600 mb-2">扫描下方二维码添加微信，快速咨询</p>
                            <div class="bg-gray-100 w-48 h-48 rounded-lg flex items-center justify-center">
                                <span class="text-gray-500">微信二维码</span>
                            </div>
                            <p class="mt-2 text-sm text-gray-500">微信号：your-wechat-id</p>
                        </div>
                    </div>

                    <div class="flex items-start">
                        <div class="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-phone text-2xl text-blue-600"></i>
                        </div>
                        <div class="ml-6">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">电话咨询</h3>
                            <p class="text-gray-600 mb-2">工作时间：9:00 - 21:00</p>
                            <p class="text-2xl font-bold text-blue-600">138-xxxx-xxxx</p>
                        </div>
                    </div>

                    <div class="flex items-start">
                        <div class="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-envelope text-2xl text-green-600"></i>
                        </div>
                        <div class="ml-6">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">邮箱咨询</h3>
                            <p class="text-gray-600 mb-2">24小时内回复</p>
                            <p class="text-lg text-green-600">contact@ai-key.top</p>
                        </div>
                    </div>

                    <div class="flex items-start">
                        <div class="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-map-marker text-2xl text-orange-600"></i>
                        </div>
                        <div class="ml-6">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">办公地址</h3>
                            <p class="text-gray-600">
                                广西南宁市青秀区xxxx路xxxx号<br>
                                欢迎预约上门洽谈
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <div class="bg-white rounded-xl shadow-lg p-8">
                    <h3 class="text-2xl font-bold mb-6 text-gray-900">在线留言</h3>
                    <form id="contactForm" class="space-y-6">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                            <input type="text" id="name" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="请输入您的姓名" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">手机号/微信</label>
                            <input type="text" id="contact" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="请输入您的联系方式" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">咨询类型</label>
                            <select id="type" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                                <option value="fangchan">房产投资咨询</option>
                                <option value="minsu">民宿运营咨询</option>
                                <option value="travel">旅游服务咨询</option>
                                <option value="gongjijin">金融服务咨询</option>
                                <option value="other">其他咨询</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">咨询内容</label>
                            <textarea id="content" rows="4" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="请简要描述您的需求，我们会尽快回复您"></textarea>
                        </div>
                        <button type="submit" class="w-full btn-primary text-white py-3 rounded-lg font-medium">
                            <i class="fa fa-paper-plane mr-2"></i>提交留言
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 服务时间 -->
<section class="bg-gray-100 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
            <h2 class="text-2xl font-bold mb-8 text-gray-900">服务时间</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                <div class="bg-white p-6 rounded-lg shadow">
                    <h3 class="font-semibold mb-2 text-gray-900">工作日</h3>
                    <p class="text-gray-600">周一至周五</p>
                    <p class="text-lg font-medium text-purple-600 mt-2">9:00 - 21:00</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow">
                    <h3 class="font-semibold mb-2 text-gray-900">周末</h3>
                    <p class="text-gray-600">周六至周日</p>
                    <p class="text-lg font-medium text-purple-600 mt-2">10:00 - 18:00</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow">
                    <h3 class="font-semibold mb-2 text-gray-900">节假日</h3>
                    <p class="text-gray-600">法定节假日</p>
                    <p class="text-lg font-medium text-purple-600 mt-2">10:00 - 16:00</p>
                </div>
            </div>
            <p class="mt-8 text-gray-600">
                <i class="fa fa-info-circle mr-2"></i>紧急问题可以随时拨打微信/电话，我们会尽快回复您
            </p>
        </div>
    </div>
</section>

<script>
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault()

    const name = document.getElementById('name').value
    const contact = document.getElementById('contact').value
    const type = document.getElementById('type').value
    const content = document.getElementById('content').value

    if (!name || !contact) {
        alert('请填写姓名和联系方式')
        return
    }

    const submitBtn = this.querySelector('button[type="submit"]')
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
                phone: contact,
                type,
                source: '联系我们页面',
                remark: content
            })
        })

        const data = await response.json()

        if (data.success) {
            alert('提交成功！我们会尽快联系您')
            this.reset()
        } else {
            alert('提交失败：' + data.error)
        }
    } catch (error) {
        alert('网络错误，请稍后重试')
    } finally {
        submitBtn.disabled = false
        submitBtn.innerHTML = '<i class="fa fa-paper-plane mr-2"></i>提交留言'
    }
})
</script>

` + footer
