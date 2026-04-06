import { head, nav, footer, downloadForm } from '../components/common'

export const htmlTravel = head + nav + `
<!-- 页面头部 -->
<section class="bg-orange-600 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
            <h1 class="text-4xl font-bold mb-6">旅游定制服务</h1>
            <p class="text-xl text-orange-100 max-w-3xl mx-auto">
                小众目的地推荐，定制化旅游方案，带给您不一样的旅行体验
            </p>
        </div>
    </div>
</section>

<!-- 服务内容 -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
                <img src="https://picsum.photos/id/1036/600/400" alt="旅游服务" class="rounded-xl shadow-lg">
            </div>
            <div>
                <h2 class="text-3xl font-bold mb-8 text-gray-900">我们提供的旅游服务</h2>
                <ul class="space-y-6">
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-orange-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">小众目的地推荐</h3>
                            <p class="text-gray-600">挖掘人少景美的小众目的地，避开人流，享受真正的旅行乐趣。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-orange-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">定制旅行方案</h3>
                            <p class="text-gray-600">根据您的时间、预算、兴趣爱好，定制专属的旅行方案，省心省力。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-orange-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">本地深度体验</h3>
                            <p class="text-gray-600">深入当地文化，体验特色活动，品尝地道美食，不走寻常游客路线。</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mt-1">
                            <i class="fa fa-check text-orange-600"></i>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-xl font-semibold mb-2 text-gray-900">高性价比服务</h3>
                            <p class="text-gray-600">一手资源对接，比传统旅行社节省30%以上费用，体验更好。</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</section>

<!-- 热门目的地 -->
<section class="bg-gray-100 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">热门目的地</h2>
            <p class="text-gray-600 max-w-2xl mx-auto">精选广西及周边最美的旅行目的地，给您最美的旅行体验</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <img src="https://picsum.photos/id/1015/400/250" alt="桂林阳朔" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2">桂林阳朔</h3>
                    <div class="flex items-center text-yellow-400 mb-4">
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <span class="ml-2 text-gray-600">4.9分</span>
                    </div>
                    <p class="text-gray-600 mb-4">
                        桂林山水甲天下，阳朔山水甲桂林。遇龙河漂流、西街、兴坪古镇，体验最美的喀斯特风光。
                    </p>
                    <div class="flex justify-between items-center">
                        <span class="text-orange-600 font-bold">¥ 1280元/人起</span>
                        <span class="text-sm text-gray-500">3天2晚</span>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <img src="https://picsum.photos/id/1039/400/250" alt="北海涠洲岛" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2">北海涠洲岛</h3>
                    <div class="flex items-center text-yellow-400 mb-4">
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star-half-o"></i>
                        <span class="ml-2 text-gray-600">4.7分</span>
                    </div>
                    <p class="text-gray-600 mb-4">
                        中国最美的火山岛，洁白的沙滩，清澈的海水，新鲜的海鲜，是度假的绝佳选择。
                    </p>
                    <div class="flex justify-between items-center">
                        <span class="text-orange-600 font-bold">¥ 1680元/人起</span>
                        <span class="text-sm text-gray-500">4天3晚</span>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <img src="https://picsum.photos/id/1037/400/250" alt="贺州黄姚古镇" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2">贺州黄姚古镇</h3>
                    <div class="flex items-center text-yellow-400 mb-4">
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <i class="fa fa-star"></i>
                        <span class="ml-2 text-gray-600">4.8分</span>
                    </div>
                    <p class="text-gray-600 mb-4">
                        千年古镇，石板街，古戏台，百年榕树，让您体验慢时光的宁静与美好。
                    </p>
                    <div class="flex justify-between items-center">
                        <span class="text-orange-600 font-bold">¥ 680元/人起</span>
                        <span class="text-sm text-gray-500">2天1晚</span>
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
                <h2 class="text-3xl font-bold mb-8 text-gray-900">免费领取《广西旅游攻略大全》</h2>
                <p class="text-gray-600 mb-6 text-lg">
                    这本攻略包含了广西所有值得去的景点，详细的路线规划，美食推荐，住宿指南，帮您玩转广西。
                </p>
                <div class="space-y-4 mb-8">
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">桂林+阳朔3天2晚最佳路线</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">北海涠洲岛防坑指南</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">广西必吃的50种美食清单</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fa fa-check-circle text-green-500 mr-3 text-lg"></i>
                        <span class="text-gray-700">各景点最佳旅行时间推荐</span>
                    </div>
                </div>
                <p class="text-red-500 font-medium">现在填写表单，立即免费领取，还有专属优惠等你来拿！</p>
            </div>
            <div>
                ${downloadForm('travel', '旅游服务页面')}
            </div>
        </div>
    </div>
</section>

` + footer
