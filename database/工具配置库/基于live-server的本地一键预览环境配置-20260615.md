# 基于 live-server 的本地一键预览环境配置

- **日期**：2026-06-15
- **用途**：在本地修改 HTML 代码或进行 AI 润色后，实现 0 秒延迟的浏览器实时热重载预览，无需每次部署至 Vercel 线上看效果。
- **配置项**：基于 Node.js 环境的 `live-server` 轻量开发服务器。
- **运行命令**：
  npx --yes live-server "C:/Users/Administrator/Desktop/bulletwork-repo" --host=127.0.0.1 --port=5500
- **本地预览地址**：
  - 子弹项目：http://127.0.0.1:5500/
  - 解码项目：http://127.0.0.1:5500/charge-decode/
- **注意事项**：运行命令时，终端窗口需保持开启。保存代码文件（Ctrl + S）时，浏览器会自动刷新展现最新页面样式。
