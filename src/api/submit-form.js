/**
 * 表单提交处理接口
 * 集成飞书多维表格和机器人通知
 */

export async function handleSubmitForm(request, env) {
  try {
    const data = await request.json()
    const { name, phone, wechat, type, source } = data

    // 基本参数验证
    if (!name || !phone) {
      return new Response(JSON.stringify({
        success: false,
        error: '姓名和手机号不能为空'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    // 1. 保存到飞书多维表格
    await saveToFeishuTable(data, env)

    // 2. 发送通知到飞书群机器人
    await sendFeishuNotification(data, env)

    // 3. 返回对应资料的下载链接
    const downloadUrl = getDownloadUrl(type)

    return new Response(JSON.stringify({
      success: true,
      message: '提交成功！',
      downloadUrl: downloadUrl
    }), {
      headers: { 'Content-Type': 'application/json' }
    })

  } catch (error) {
    console.error('表单提交失败:', error)
    return new Response(JSON.stringify({
      success: false,
      error: '提交失败，请稍后重试'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

/**
 * 保存数据到飞书多维表格
 */
async function saveToFeishuTable(data, env) {
  try {
    const { name, phone, wechat, type, source = '未知' } = data

    const response = await fetch(`https://open.feishu.cn/open-apis/bitable/v1/apps/${env.FEISHU_TABLE_APP_ID}/tables/${env.FEISHU_TABLE_ID}/records`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.FEISHU_APP_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fields: {
          "姓名": name,
          "手机号": phone,
          "微信": wechat || '',
          "需求类型": getTypeName(type),
          "来源页面": source,
          "提交时间": new Date().toISOString()
        }
      })
    })

    if (!response.ok) {
      console.error('保存到飞书表格失败:', await response.text())
    }
  } catch (error) {
    console.error('调用飞书API失败:', error)
  }
}

/**
 * 发送通知到飞书群机器人
 */
async function sendFeishuNotification(data, env) {
  try {
    const { name, phone, wechat, type, source = '未知' } = data

    const message = {
      msg_type: 'interactive',
      card: {
        header: {
          title: {
            tag: 'plain_text',
            content: '🎉 新客户线索通知'
          },
          template: 'green'
        },
        elements: [
          {
            tag: 'div',
            text: {
              tag: 'lark_md',
              content: `**👤 客户信息**\n姓名：${name}\n手机：${phone}\n微信：${wechat || '未填写'}\n\n**📋 需求信息**\n类型：${getTypeName(type)}\n来源：${source}`
            }
          },
          {
            tag: 'action',
            actions: [
              {
                tag: 'button',
                text: {
                  tag: 'plain_text',
                  content: '立即跟进'
                },
                type: 'primary',
                url: `https://www.feishu.cn/base/${env.FEISHU_TABLE_APP_ID}?table=${env.FEISHU_TABLE_ID}`
              }
            ]
          }
        ]
      }
    }

    await fetch(env.FEISHU_BOT_WEBHOOK, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(message)
    })
  } catch (error) {
    console.error('发送飞书通知失败:', error)
  }
}

/**
 * 获取需求类型名称
 */
function getTypeName(type) {
  const typeMap = {
    'fangchan': '房产投资',
    'minsu': '民宿运营',
    'travel': '旅游服务',
    'gongjijin': '公积金贷款',
    'other': '其他咨询'
  }
  return typeMap[type] || '未知类型'
}

/**
 * 获取对应资料的下载链接
 */
function getDownloadUrl(type) {
  // 小文件用 Pages 静态资源，大文件用飞书云盘链接
  const downloadMap = {
    'fangchan': '/static/download/房产投资避坑指南.pdf',
    'minsu': 'https://www.feishu.cn/docx/abc123def456', // 替换为你的飞书文档链接
    'travel': '/static/download/广西旅游攻略大全.pdf',
    'gongjijin': 'https://www.feishu.cn/docx/ghi789jkl012', // 替换为你的飞书文档链接
    'other': '/static/download/综合资料包.zip'
  }

  return downloadMap[type] || '/success'
}
