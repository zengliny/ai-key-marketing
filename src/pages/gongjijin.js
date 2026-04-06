import { head, nav, footer, downloadForm } from '../components/common'

export const htmlGongjijin = head + nav + `
<!-- 页面头部 -->
<section class="bg-purple-600 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
            <h1 class="text-4xl font-bold mb-6">金融服务</h1>
            <p class="text-xl text-purple-100 max-w-3xl mx-auto">
                公积金贷款政策解读、提现技巧指导，帮您合理规划资金，最大化收益
            </p>
        </div>
    </div>
</section>

<!-- 服务内容 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
                <h2 class="text-3xl font-bold mb-8 text-gray-900">我们提供的金融服务</h2>
                <ul class="space-y-6">
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-purple-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">公积金贷款政策解读</h3>
                            <p class="text-gray-600">最新政策解读，贷款条件、额度计算、利率优惠，帮您用好用足公积金。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-purple-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">贷款方案优化</h3>
                            <p class="text-gray-600">商业贷款vs公积金贷款对比，组合贷最优配置，帮您省下几十万利息。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-purple-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">公积金提取指导</h3>
                            <p class="text-gray-600">租房提取、装修提取、购房提取等多种提取方式指导，合理盘活公积金。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-purple-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">资金规划咨询</h3>
                            <p class="text-gray-600">个人/家庭资产配置建议，稳健投资理财指导，实现资产保值增值。</p>
                        </div>
                    </li>
                </ul>
            </div>
            <div>
                <img src="https://picsum.photos/id/180/600/400" alt="金融服务" class="rounded-xl shadow-lg">
            </div>
        </div>
    </div>
</section>

<!-- 常见问题 -->
<section class="bg-gray-100 py-20">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">常见问题</h2>
        </div>

        <div class="space-y-6">
            <div class="bg-white p-6 rounded-xl shadow">
                <h3 class="text-lg font-semibold mb-3 text-gray-900">Q: 公积金贷款最高能贷多少钱？</h3>
                <p class="text-gray-600">
                    A: 不同城市政策不同，一般个人最高可贷40-60万，夫妻双方最高可贷60-100万，具体额度和您的公积金余额、缴存年限、收入水平等因素相关。我们可以帮您免费测算可贷额度。
                </p>
            </div>

            <div class="bg-white p-6 rounded-xl shadow">
                <h3 class="text-lg font-semibold mb-3 text-gray-900">Q: 公积金贷款比商业贷款能省多少钱？</h3>
                <p class="text-gray-600">
                    A: 以贷款100万30年为例，公积金贷款利率3.1%，商业贷款利率4.2%，总利息差约26万，相当于省出一辆中级轿车的钱。
                </p>
            </div>

            <div class="bg-white p-6 rounded-xl shadow">
                <h3 class="text-lg font-semibold mb-3 text-gray-900">Q: 公积金可以提取出来付首付吗？</h3>
                <p class="text-gray-600">
                    A: 大部分城市支持购房后提取公积金余额用于支付首付或偿还贷款，部分城市支持首付提取。具体要看当地政策，我们可以帮您查询当地最新政策。
                </p>
            </div>

            <div class="bg-white p-6 rounded-xl shadow">
                <h3 class="text-lg font-semibold mb-3 text-gray-900">Q: 公积金贷款有次数限制吗？</h3>
                <p class="text-gray-600">
                    A: 一般最多可以使用2次公积金贷款，首套房和二套房可以使用，三套房不能使用。第二次使用需要先还清第一次的公积金贷款。
                </p>
            </div>

            <div class="bg-white p-6 rounded-xl shadow">
                <h3 class="text-lg font-semibold mb-3 text-gray-900">Q: 公积金可以异地贷款吗？</h3>
                <p class="text-gray-600">
                    A: 现在全国大部分城市已经支持公积金异地贷款，但具体政策需要看购房城市的规定。我们可以帮您确认异地贷款政策和办理流程。
                </p>
            </div>
        </div>
    </div>
</section>

<!-- 资料下载 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 class="text-3xl font-bold mb-8 text-gray-900">免费领取《公积金贷款全攻略》</h2>
                <p class="text-gray-600 mb-6 text-lg">
                    这本攻略包含了公积金贷款的所有知识，从贷款条件、申请流程、额度计算到提取技巧，应有尽有。
                </p>
                <div class="space-y-4 mb-8">
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">2026年最新公积金政策解读</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">公积金贷款额度计算器</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">各种提取方式的条件和流程</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">商业贷款转公积金贷款攻略</span>
                    </div>
                </div>
                <p class="text-red-500 font-medium">现在填写表单，立即免费领取，还可以获得免费1对1咨询！</p>
            </div>
            <div>
                ${downloadForm('gongjijin', '金融服务页面')}
            </div>
        </div>
    </div>
</section>

` + footer
