import { head, nav, footer, downloadForm } from '../components/common'

export const htmlFangchan = head + nav + `
<!-- 页面头部 -->
<section class="bg-blue-600 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
            <h1 class="text-4xl font-bold mb-6">房产投资服务</h1>
            <p class="text-xl text-blue-100 max-w-3xl mx-auto">
                专业的房产投资分析、政策解读、风险评估，帮您实现资产稳健增值
            </p>
        </div>
    </div>
</section>

<!-- 服务内容 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
                <img src="https://picsum.photos/id/1048/600/400" alt="房产投资" class="rounded-xl shadow-lg">
            </div>
            <div>
                <h2 class="text-3xl font-bold mb-8 text-gray-900">我们提供的房产投资服务</h2>
                <ul class="space-y-6">
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-blue-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">城市板块分析</h3>
                            <p class="text-gray-600">深度分析各城市发展潜力，热门板块投资价值评估，帮您选对投资区域。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-blue-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">楼盘筛选评估</h3>
                            <p class="text-gray-600">从区位、配套、品质、性价比等多维度评估楼盘，筛选最具投资价值的项目。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-blue-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">政策解读</h3>
                            <p class="text-gray-600">最新政策解读，限购、限贷、税收政策分析，提前规避政策风险。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-blue-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">投资回报测算</h3>
                            <p class="text-gray-600">专业的投资回报模型，测算租金收益、升值空间，帮您做出最优决策。</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</section>

<!-- 核心优势 -->
<section class="bg-gray-100 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">我们的优势</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white p-8 rounded-xl shadow-lg text-center">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa fa-line-chart text-2xl text-blue-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4">10年+行业经验</h3>
                <p class="text-gray-600">深耕房产行业10余年，熟悉市场规律，精准把握投资时机。</p>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg text-center">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa fa-shield text-2xl text-blue-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4">风险控制体系</h3>
                <p class="text-gray-600">完善的风险评估体系，帮您避开90%以上的投资陷阱。</p>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg text-center">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa fa-users text-2xl text-blue-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4">全程陪伴服务</h3>
                <p class="text-gray-600">从选房、谈判到贷款、收房，专业顾问全程陪同，省心省力。</p>
            </div>
        </div>
    </div>
</section>

<!-- 资料下载 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 class="text-3xl font-bold mb-8 text-gray-900">免费领取《房产投资避坑指南》</h2>
                <p class="text-gray-600 mb-6 text-lg">
                    这本指南凝聚了我们10余年的房产投资经验，总结了最常见的28个投资陷阱，帮您避开上百万的损失。
                </p>
                <div class="space-y-4 mb-8">
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">城市板块选择的3个核心标准</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">买房砍价的5个实用技巧</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">贷款方案最优配置方法</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">2026年最具投资潜力的城市名单</span>
                    </div>
                </div>
                <p class="text-red-500 font-medium">现在填写表单，立即免费领取，仅限前100名！</p>
            </div>
            <div>
                ${downloadForm('fangchan', '房产投资页面')}
            </div>
        </div>
    </div>
</section>

` + footer
