import { head, nav, footer } from '../components/common'

export const htmlDownload = head + nav + `
<!-- 页面头部 -->
<section class="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
            <h1 class="text-4xl font-bold mb-6">资料下载中心</h1>
            <p class="text-xl text-purple-100 max-w-3xl mx-auto">
                免费领取行业干货资料，助力您的投资、创业、生活
            </p>
        </div>
    </div>
</section>

<!-- 资料列表 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <!-- 房产资料 -->
            <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <div class="bg-blue-50 p-4 text-center">
                    <i class="fa fa-home text-4xl text-blue-600"></i>
                    <h3 class="text-xl font-bold mt-4 text-gray-900">房产投资避坑指南</h3>
                </div>
                <div class="p-6">
                    <ul class="space-y-3 mb-6">
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            城市板块选择标准
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            买房砍价实用技巧
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            贷款方案最优配置
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            2026潜力城市名单
                        </li>
                    </ul>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-red-500 line-through">¥ 99</span>
                        <span class="text-green-600 font-bold">免费</span>
                    </div>
                    <button onclick="location.href='/fangchan'" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                        立即领取
                    </button>
                </div>
            </div>

            <!-- 民宿资料 -->
            <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <div class="bg-green-50 p-4 text-center">
                    <i class="fa fa-bed text-4xl text-green-600"></i>
                    <h3 class="text-xl font-bold mt-4 text-gray-900">民宿运营盈利手册</h3>
                </div>
                <div class="p-6">
                    <ul class="space-y-3 mb-6">
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            民宿选址黄金法则
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            装修成本控制方案
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            OTA运营爆单技巧
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            提高复购率的方法
                        </li>
                    </ul>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-red-500 line-through">¥ 199</span>
                        <span class="text-green-600 font-bold">免费</span>
                    </div>
                    <button onclick="location.href='/minsu'" class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                        立即领取
                    </button>
                </div>
            </div>

            <!-- 旅游资料 -->
            <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <div class="bg-orange-50 p-4 text-center">
                    <i class="fa fa-plane text-4xl text-orange-600"></i>
                    <h3 class="text-xl font-bold mt-4 text-gray-900">广西旅游攻略大全</h3>
                </div>
                <div class="p-6">
                    <ul class="space-y-3 mb-6">
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            桂林阳朔最佳路线
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            涠洲岛防坑指南
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            必吃美食清单
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            最佳旅行时间推荐
                        </li>
                    </ul>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-red-500 line-through">¥ 49</span>
                        <span class="text-green-600 font-bold">免费</span>
                    </div>
                    <button onclick="location.href='/travel'" class="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition">
                        立即领取
                    </button>
                </div>
            </div>

            <!-- 金融资料 -->
            <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <div class="bg-purple-50 p-4 text-center">
                    <i class="fa fa-money text-4xl text-purple-600"></i>
                    <h3 class="text-xl font-bold mt-4 text-gray-900">公积金贷款全攻略</h3>
                </div>
                <div class="p-6">
                    <ul class="space-y-3 mb-6">
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            2026最新政策解读
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            贷款额度计算器
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            提取条件和流程
                        </li>
                        <li class="flex items-center text-sm text-gray-600">
                            <i class="fa fa-check text-green-500 mr-2"></i>
                            商转公操作指南
                        </li>
                    </ul>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-red-500 line-through">¥ 99</span>
                        <span class="text-green-600 font-bold">免费</span>
                    </div>
                    <button onclick="location.href='/gongjijin'" class="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
                        立即领取
                    </button>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 更多资源 -->
<section class="bg-gray-100 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">更多资源持续更新中</h2>
            <p class="text-gray-600 max-w-2xl mx-auto">我们会持续更新各行业的干货资料，敬请关注</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white p-8 rounded-xl shadow text-center">
                <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa fa-file-text-o text-2xl text-gray-500"></i>
                </div>
                <h3 class="text-xl font-bold mb-4">行业报告</h3>
                <p class="text-gray-600">各行业最新研究报告，市场分析，趋势预测。</p>
            </div>

            <div class="bg-white p-8 rounded-xl shadow text-center">
                <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa fa-video-camera text-2xl text-gray-500"></i>
                </div>
                <h3 class="text-xl font-bold mb-4">视频课程</h3>
                <p class="text-gray-600">实战操作视频教程，从入门到精通的系统学习。</p>
            </div>

            <div class="bg-white p-8 rounded-xl shadow text-center">
                <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa fa-users text-2xl text-gray-500"></i>
                </div>
                <h3 class="text-xl font-bold mb-4">社群交流</h3>
                <p class="text-gray-600">加入专属交流社群，和同行一起交流学习。</p>
            </div>
        </div>
    </div>
</section>

<!-- 领取说明 -->
<section class="py-20">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
            <h3 class="text-lg font-semibold mb-4 text-yellow-800">
                <i class="fa fa-info-circle mr-2"></i>领取说明
            </h3>
            <ul class="space-y-3 text-yellow-700">
                <li class="flex items-start">
                    <i class="fa fa-check-circle mt-1 mr-2"></i>
                    <span>所有资料都是免费的，不会收取任何费用，请放心填写。</span>
                </li>
                <li class="flex items-start">
                    <i class="fa fa-check-circle mt-1 mr-2"></i>
                    <span>我们承诺保护您的隐私，绝不会泄露您的个人信息。</span>
                </li>
                <li class="flex items-start">
                    <i class="fa fa-check-circle mt-1 mr-2"></i>
                    <span>提交表单后会自动跳转到资料下载页面，也可以添加客服微信获取更多资料。</span>
                </li>
                <li class="flex items-start">
                    <i class="fa fa-check-circle mt-1 mr-2"></i>
                    <span>如果有任何问题，可以添加微信：your-wechat-id 咨询。</span>
                </li>
            </ul>
        </div>
    </div>
</section>

` + footer
