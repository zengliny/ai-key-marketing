/**
 * ai-key.top 多业务获客系统
 * 基于 Cloudflare Workers 开发，完全免费
 */

import { Router } from 'itty-router'
import { htmlHome } from './pages/home'
import { htmlFangchan } from './pages/fangchan'
import { htmlMinsu } from './pages/minsu'
import { htmlTravel } from './pages/travel'
import { htmlGongjijin } from './pages/gongjijin'
import { htmlDownload } from './pages/download'
import { htmlContact } from './pages/contact'
import { htmlSuccess } from './pages/success'
import { handleSubmitForm } from './api/submit-form'

const router = Router()

// 静态资源 MIME 类型
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
}

// 页面路由
router.get('/', () => new Response(htmlHome, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' }
}))

router.get('/fangchan', () => new Response(htmlFangchan, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' }
}))

router.get('/minsu', () => new Response(htmlMinsu, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' }
}))

router.get('/travel', () => new Response(htmlTravel, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' }
}))

router.get('/gongjijin', () => new Response(htmlGongjijin, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' }
}))

router.get('/download', () => new Response(htmlDownload, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' }
}))

router.get('/contact', () => new Response(htmlContact, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' }
}))

router.get('/success', () => new Response(htmlSuccess, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' }
}))

// API 路由
router.post('/api/submit', async (request, env) => {
  return await handleSubmitForm(request, env)
})

// 静态资源路由
router.get('/static/*', async (request) => {
  const url = new URL(request.url)
  const path = url.pathname

  // 安全检查，防止目录遍历
  if (path.includes('..')) {
    return new Response('Forbidden', { status: 403 })
  }

  // 这里的静态资源直接返回（实际部署时可以放在 public 目录，用 Pages 托管更方便）
  // 小文件可以直接嵌入，大文件建议放在飞书云盘
  const ext = path.slice(path.lastIndexOf('.'))
  const contentType = mimeTypes[ext] || 'application/octet-stream'

  return new Response('Static file', {
    headers: { 'Content-Type': contentType }
  })
})

// 404 页面
router.all('*', () => new Response('404 Not Found', {
  status: 404,
  headers: { 'Content-Type': 'text/plain; charset=utf-8' }
}))

export default {
  fetch: router.handle
}
