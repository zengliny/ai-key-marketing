import { head, nav, footer, downloadForm } from '../components/common'

export const htmlMinsu = head + nav + `
<!-- 页面头部 -->
<section class="bg-green-600 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
            <h1 class="text-4xl font-bold mb-6">民宿运营服务</h1>
            <p class="text-xl text-green-100 max-w-3xl mx-auto">
                从选址、装修到运营、推广，一站式民宿运营指导，让您的投资收益最大化
            </p>
        </div>
    </div>
</section>

<!-- 服务内容 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
                <h2 class="text-3xl font-bold mb-8 text-gray-900">我们提供的民宿运营服务</h2>
                <ul class="space-y-6">
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-green-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">选址评估</h3>
                            <p class="text-gray-600">专业的选址分析，人流测算，竞争环境评估，帮您选到最合适的物业。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-green-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">装修设计指导</h3>
                            <p class="text-gray-600">符合目标客群审美的装修设计方案，控制装修成本，提升入住体验。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-green-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">OTA运营优化</h3>
                            <p class="text-gray-600">美团、携程、Airbnb等平台运营优化，提升排名，提高转化率。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-green-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">定价策略指导</h3>
                            <p class="text-gray-600">动态定价策略，节假日定价方案，最大化收益的同时保证入住率。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-green-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">供应链对接</h3>
                            <p class="text-gray-600">对接优质布草、耗材供应商，降低运营成本，提高服务品质。</p>
                        </div>
                    </li>
                </ul>
            </div>
            <div>
                <img src="https://picsum.photos/id/1040/600/400" alt="民宿运营" class="rounded-xl shadow-lg">
            </div>
        </div>
    </div>
</section>

<!-- 成功案例 -->
<section class="bg-gray-100 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">成功案例</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                <img src="https://picsum.photos/id/1031/400/250" alt="阳朔民宿案例" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2">桂林阳朔 · 山景民宿</h3>
                    <div class="flex items-center text-yellow-400 mb-4">
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <span class="ml-2 text-gray-600">4.9分</span>
                    </div>
                    <p class="text-gray-600 mb-4">
                        运营3个月，入住率从30%提升到85%，RevPAR提升120%，半年收回投资成本。
                    </p>
                    <div class="text-green-600 font-medium">
                        年投资回报率：45%
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                <img src="https://picsum.photos/id/1039/400/250" alt="北海民宿案例" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2">广西北海 · 海景民宿</h3>
                    <div class="flex items-center text-yellow-400 mb-4">
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star-half-o"></i>
                        <span class="ml-2 text-gray-600">4.7分</span>
                    </div>
                    <p class="text-gray-600 mb-4">
                        重新装修和运营优化后，旺季均价从280元提升到480元，全年入住率稳定75%以上。
                    </p>
                    <div class="text-green-600 font-medium">
                        年投资回报率：38%
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                <img src="https://picsum.photos/id/1036/400/250" alt="黄姚古镇民宿案例" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2">贺州黄姚 · 古镇民宿</h3>
                    <div class="flex items-center text-yellow-400 mb-4">
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <span class="ml-2 text-gray-600">4.8分</span>
                    </div>
                    <p class="text-gray-600 mb-4">
                        从传统客栈升级为民宿，客单价从150元提升到380元，客户满意度98%以上。
                    </p>
                    <div class="text-green-600 font-medium">
                        年投资回报率：42%
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 资料下载 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 class="text-3xl font-bold mb-8 text-gray-900">免费领取《民宿运营盈利手册》</h2>
                <p class="text-gray-600 mb-6 text-lg">
                    这本手册包含了我们运营过的上百家民宿的成功经验，从0到1教您打造盈利的民宿项目。
                </p>
                <div class="space-y-4 mb-8">
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">民宿选址的5个黄金法则</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">装修成本控制方案（省30%成本）</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">OTA平台运营爆单技巧</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">10个提高复购率的运营方法</span>
                    </div>
                </div>
                <p class="text-red-500 font-medium">现在填写表单，立即免费领取，附送30分钟免费咨询！</p>
            </div>
            <div>
                ${downloadForm('minsu', '民宿运营页面')}
            </div>
        </div>
    </div>
</section>

` + footer
