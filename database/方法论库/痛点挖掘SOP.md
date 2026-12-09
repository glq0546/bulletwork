# YouTube 评论区痛点挖掘 SOP

**制定日期**：2026-06-19
**最后更新**：2026-06-19
**核心流程**：

1. **目标频道筛选**
   - 搜索关键词：credit card dispute denied / bank won't refund me / hidden fee credit card / chargeback help / mysterious charge statement
   - 筛选标准：视频时长 > 5 分钟，评论区互动活跃，发布时间 < 6 个月

2. **批量提取评论区**
   - 获取频道全部视频链接：`yt-dlp --flat-playlist --print "%(url)s" "频道URL" > 视频链接列表.txt`
   - 批量提取字幕+评论：`python C:\Users\Administrator\Desktop\bulletwork-repo\video_extract.py`
   - 安全限速：每天上限 50 个视频，间隔 15-45 秒

3. **痛点提炼**
   - 将提取的评论数据（字幕+评论）投喂给龙猫
   - Prompt 模板："请从以下评论中提炼出用户的核心痛点、高频抱怨、未满足的需求，按频率排序输出。"

4. **归档与应用**
   - 每周跑一次，数据积累后打包成付费报告
   - 提炼出的痛点直接用于：新文章选题、Pro版PDF内容补充、推广话术优化

**适用场景**：内容方向验证、新文章选题、产品迭代方向参考
**前置条件**：Python 环境、yt-dlp 已安装、YouTube Data API v3 密钥已配置
