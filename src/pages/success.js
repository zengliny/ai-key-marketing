import { head, nav, footer } from '../components/common'

export const htmlSuccess = head + nav + `
<!-- 成功提示 -->
<section class="py-20">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
            <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <i class="fa fa-check text-4xl text-green-500"></i>
            </div>
            <h1 class="text-3xl font-bold mb-4 text-gray-900">提交成功！</h1>
            <p class="text-xl text-gray-600 mb-8">
                感谢您的信任，我们的顾问会在24小时内联系您，请保持电话畅通。
            </p>

            <!-- 资料下载区域 -->
            <div class="bg-white rounded-xl shadow-lg p-8 mb-8 text-left">
                <h3 class="text-2xl font-bold mb-6 text-center text-gray-900">📦 您的资料已经准备好</h3>
                <div class="space-y-6">
                    <div class="flex items-start p-4 bg-gray-50 rounded-lg">
                        <div class="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-file-pdf-o text-blue-600"></i>
                        </div>
                        <div class="ml-4 flex-1">
                            <h4 class="font-semibold text-gray-900 mb-1">《房产投资避坑指南》</h4>
                            <p class="text-sm text-gray-600 mb-2">包含房产投资的核心逻辑、避坑技巧、城市分析等内容</p>
                            <a href="https://www.feishu.cn/docx/xxx" target="_blank" class="text-blue-600 hover:text-blue-800 text-sm font-medium inline-flex items-center">
                                <i class="fa fa-download mr-1"></i> 立即下载
                            </a>
                        </div>
                    </div>

                    <div class="flex items-start p-4 bg-gray-50 rounded-lg">
                        <div class="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-file-pdf-o text-green-600"></i>
                        </div>
                        <div class="ml-4 flex-1">
                            <h4 class="font-semibold text-gray-900 mb-1">《民宿运营盈利手册》</h4>
                            <p class="text-sm text-gray-600 mb-2">从选址、装修到运营的全流程指导，手把手教你开民宿</p>
                            <a href="https://www.feishu.cn/docx/yyy" target="_blank" class="text-green-600 hover:text-green-800 text-sm font-medium inline-flex items-center">
                                <i class="fa fa-download mr-1"></i> 立即下载
                            </a>
                        </div>
                    </div>

                    <div class="flex items-start p-4 bg-gray-50 rounded-lg">
                        <div class="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-file-pdf-o text-orange-600"></i>
                        </div>
                        <div class="ml-4 flex-1">
                            <h4 class="font-semibold text-gray-900 mb-1">《广西旅游攻略大全》</h4>
                            <p class="text-sm text-gray-600 mb-2">广西各景点详细攻略，路线规划，美食推荐，防坑指南</p>
                            <a href="https://www.feishu.cn/docx/zzz" target="_blank" class="text-orange-600 hover:text-orange-800 text-sm font-medium inline-flex items-center">
                                <i class="fa fa-download mr-1"></i> 立即下载
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 下一步操作 -->
            <div class="space-y-4">
                <h3 class="text-xl font-semibold text-gray-900 mb-4">接下来您可以：</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a href="/" class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                        <i class="fa fa-home text-2xl text-purple-600 mb-3"></i>
                        <h4 class="font-semibold mb-2">返回首页</h4>
                        <p class="text-sm text-gray-600">了解更多我们的服务内容</p>
                    </a>
                    <a href="/download" class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                        <i class="fa fa-download text-2xl text-purple-600 mb-3"></i>
                        <h4 class="font-semibold mb-2">下载更多资料</h4>
                        <p class="text-sm text-gray-600">获取更多行业干货资料</p>
                    </a>
                </div>
            </div>

            <!-- 联系方式 -->
            <div class="mt-12 p-6 bg-purple-50 rounded-lg">
                <h4 class="font-semibold mb-4 text-purple-900">📞 紧急联系</h4>
                <p class="text-gray-700 mb-2">如果您有紧急问题，可以直接添加我们的微信：</p>
                <div class="inline-flex items-center bg-white px-4 py-2 rounded-lg border border-purple-200">
                    <i class="fa fa-weixin text-green-600 mr-2"></i>
                    <span class="font-medium">your-wechat-id</span>
                </div>
                <p class="mt-4 text-sm text-purple-700">
                    <i class="fa fa-clock-o mr-1"></i> 工作时间：9:00 - 21:00
                </p>
            </div>
        </div>
    </div>
</section>

` + footer
