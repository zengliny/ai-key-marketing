import { head, nav, footer, downloadForm } from '../components/common'

export const htmlHome = head + nav + `
<!-- Hero 区域 -->
<section class="hero-gradient text-white py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <h1 class="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                    专业服务平台<br>
                    <span class="text-yellow-300">房产·民宿·旅游·金融</span>
                </h1>
                <p class="text-xl mb-8 text-gray-100">
                    为中青年群体提供一站式专业服务，助您实现财富增长、品质生活。
                </p>
                <div class="flex flex-wrap gap-4">
                    <a href="/contact" class="bg-white text-purple-700 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition">
                        <i class="fa fa-handshake-o mr-2"></i>免费咨询
                    </a>
                    <a href="/download" class="bg-yellow-500 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-600 transition">
                        <i class="fa fa-download mr-2"></i>领取资料
                    </a>
                </div>
            </div>
            <div class="hidden md:block">
                <img src="https://picsum.photos/id/1068/600/400" alt="专业服务" class="rounded-2xl shadow-2xl">
            </div>
        </div>
    </div>
</section>

<!-- 业务板块 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">我们的核心业务</h2>
            <p class="text-gray-600 max-w-2xl mx-auto">四大业务板块，全方位满足您的投资、生活、出行、金融需求</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <!-- 房产投资 -->
            <div class="bg-white rounded-xl shadow-lg p-8 card-hover">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <i class="fa fa-home text-2xl text-blue-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4 text-gray-900">房产投资</h3>
                <p class="text-gray-600 mb-6">专业的房产投资分析，政策解读，帮您规避投资风险，实现资产增值。</p>
                <a href="/fangchan" class="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center">
                    了解更多 <i class="fa fa-arrow-right ml-2"></i>
                </a>
            </div>

            <!-- 民宿运营 -->
            <div class="bg-white rounded-xl shadow-lg p-8 card-hover">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <i class="fa fa-bed text-2xl text-green-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4 text-gray-900">民宿运营</h3>
                <p class="text-gray-600 mb-6">从选址、装修到运营、推广，一站式民宿运营指导，让您的投资更有保障。</p>
                <a href="/minsu" class="text-green-600 font-medium hover:text-green-800 inline-flex items-center">
                    了解更多 <i class="fa fa-arrow-right ml-2"></i>
                </a>
            </div>

            <!-- 旅游服务 -->
            <div class="bg-white rounded-xl shadow-lg p-8 card-hover">
                <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                    <i class="fa fa-plane text-2xl text-orange-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4 text-gray-900">旅游服务</h3>
                <p class="text-gray-600 mb-6">定制化旅游方案，小众目的地推荐，高性价比的品质旅游体验。</p>
                <a href="/travel" class="text-orange-600 font-medium hover:text-orange-800 inline-flex items-center">
                    了解更多 <i class="fa fa-arrow-right ml-2"></i>
                </a>
            </div>

            <!-- 金融服务 -->
            <div class="bg-white rounded-xl shadow-lg p-8 card-hover">
                <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                    <i class="fa fa-money text-2xl text-purple-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4 text-gray-900">金融服务</h3>
                <p class="text-gray-600 mb-6">公积金贷款政策解读，提现技巧指导，帮您合理规划资金，最大化收益。</p>
                <a href="/gongjijin" class="text-purple-600 font-medium hover:text-purple-800 inline-flex items-center">
                    了解更多 <i class="fa fa-arrow-right ml-2"></i>
                </a>
            </div>
        </div>
    </div>
</section>

<!-- 优势 -->
<section class="bg-gray-100 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">为什么选择我们</h2>
            <p class="text-gray-600 max-w-2xl mx-auto">专业团队、丰富经验、用心服务，为您的每一步决策保驾护航</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="text-center">
                <div class="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa fa-users text-3xl text-purple-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4 text-gray-900">专业团队</h3>
                <p class="text-gray-600">各领域资深专家组成的顾问团队，平均从业经验10年以上。</p>
            </div>

            <div class="text-center">
                <div class="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa fa-check-circle text-3xl text-purple-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4 text-gray-900">实战经验</h3>
                <p class="text-gray-600">已帮助上千位客户实现投资增值，大量成功案例可查。</p>
            </div>

            <div class="text-center">
                <div class="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa fa-heart text-3xl text-purple-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-4 text-gray-900">贴心服务</h3>
                <p class="text-gray-600">一对一专属顾问，7*24小时响应，全程跟进服务。</p>
            </div>
        </div>
    </div>
</section>

<!-- 资料下载CTA -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl shadow-2xl overflow-hidden">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-12">
                <div class="text-white">
                    <h2 class="text-3xl font-bold mb-6">免费领取行业干货资料包</h2>
                    <ul class="space-y-4 text-lg">
                        <li class="flex items-center">
                            <i class="fa fa-check-circle text-yellow-300 mr-3"></i>
                            《2026房产投资避坑指南》
                        </li>
                        <li class="flex items-center">
                            <i class="fa fa-check-circle text-yellow-300 mr-3"></i>
                            《民宿运营盈利手册》
                        </li>
                        <li class="flex items-center">
                            <i class="fa fa-check-circle text-yellow-300 mr-3"></i>
                            《广西旅游攻略大全》
                        </li>
                        <li class="flex items-center">
                            <i class="fa fa-check-circle text-yellow-300 mr-3"></i>
                            《公积金贷款全攻略》
                        </li>
                    </ul>
                    <p class="mt-6 text-purple-100">总价值超过299元，现在填写表单即可免费领取！</p>
                </div>
                <div>
                    ${downloadForm('other', '首页CTA')}
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 客户案例 -->
<section class="bg-gray-100 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">成功案例</h2>
            <p class="text-gray-600 max-w-2xl mx-auto">上千位客户的共同选择，看看他们如何通过我们的服务实现目标</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white rounded-xl shadow-lg p-8">
                <div class="flex items-center mb-6">
                    <img src="https://picsum.photos/id/1005/60/60" alt="客户头像" class="w-12 h-12 rounded-full mr-4">
                    <div>
                        <h4 class="font-bold text-gray-900">李先生</h4>
                        <p class="text-sm text-gray-500">房产投资客户</p>
                    </div>
                </div>
                <p class="text-gray-600">
                    "在专业团队的指导下，我去年投资的房产已经升值了30%，非常感谢他们的专业建议，帮我避开了很多坑。"
                </p>
                <div class="mt-4 text-yellow-400">
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-8">
                <div class="flex items-center mb-6">
                    <img src="https://picsum.photos/id/1006/60/60" alt="客户头像" class="w-12 h-12 rounded-full mr-4">
                    <div>
                        <h4 class="font-bold text-gray-900">王女士</h4>
                        <p class="text-sm text-gray-500">民宿业主</p>
                    </div>
                </div>
                <p class="text-gray-600">
                    "我的民宿在阳朔，之前运营一直不太好，在专业团队的指导下，优化了定价和推广策略，现在入住率稳定在80%以上。"
                </p>
                <div class="mt-4 text-yellow-400">
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-8">
                <div class="flex items-center mb-6">
                    <img src="https://picsum.photos/id/1012/60/60" alt="客户头像" class="w-12 h-12 rounded-full mr-4">
                    <div>
                        <h4 class="font-bold text-gray-900">张先生</h4>
                        <p class="text-sm text-gray-500">企业白领</p>
                    </div>
                </div>
                <p class="text-gray-600">
                    "之前公积金一直不知道怎么用最划算，在专业指导下，不仅成功申请了低息贷款，还学会了合理提取使用，省了很多钱。"
                </p>
                <div class="mt-4 text-yellow-400">
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star-half-o"></i>
                </div>
            </div>
        </div>
    </div>
</section>

` + footer
