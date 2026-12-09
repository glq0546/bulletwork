# YouTube痛点挖掘 · 30天搜索词循环表

**制定日期**：2026-06-25
**最后更新**：2026-06-25
**用途**：每天轮换一组搜索词，确保采集方向多样化，避免重复和疲劳
**执行方式**：每天选对应天数的5个搜索词，逐个执行 yt-dlp 采集


## 使用说明

1. 每天从下方清单中，找对应天数的5个搜索词
2. 每个搜索词执行一次采集：`yt-dlp "ytsearch200:搜索词" --print "%(id)s|%(title)s|%(duration)s|%(upload_date)s|%(channel)s|%(channel_follower_count)s|%(view_count)s|%(comment_count)s" --no-download >> 今日视频ID.txt`
3. 当天5个词全部执行完后，去重、获取完整元数据、交付克劳扣得筛选
4. 30天一个循环，到期后从第1天重新开始


## 第1-10天：替代型

### 第1天
1. "Ahrefs alternative"
2. "Zapier alternative"
3. "best alternative to Make"
4. "cheaper than Notion"
5. "Webflow alternative"

### 第2天
1. "Semrush alternative"
2. "Figma alternative"
3. "Airtable alternative"
4. "Notion alternative"
5. "Canva alternative"

### 第3天
1. "Stripe alternative"
2. "HubSpot alternative"
3. "ClickUp alternative"
4. "Monday alternative"
5. "Jira alternative"

### 第4天
1. "Slack alternative"
2. "Zoom alternative"
3. "Calendly alternative"
4. "Loom alternative"
5. "Typeform alternative"

### 第5天
1. "Asana alternative"
2. "Trello alternative"
3. "Basecamp alternative"
4. "Wrike alternative"
5. "Smartsheet alternative"

### 第6天
1. "Photoshop alternative"
2. "Lightroom alternative"
3. "Premiere alternative"
4. "Illustrator alternative"
5. "InDesign alternative"

### 第7天
1. "QuickBooks alternative"
2. "Xero alternative"
3. "FreshBooks alternative"
4. "Wave alternative"
5. "Zoho Books alternative"

### 第8天
1. "Mailchimp alternative"
2. "ConvertKit alternative"
3. "ActiveCampaign alternative"
4. "Klaviyo alternative"
5. "SendGrid alternative"

### 第9天
1. "Shopify alternative"
2. "WooCommerce alternative"
3. "BigCommerce alternative"
4. "Squarespace alternative"
5. "Wix alternative"

### 第10天
1. "Grammarly alternative"
2. "Hemingway alternative"
3. "ProWritingAid alternative"
4. "QuillBot alternative"
5. "Jasper alternative"


## 第11-20天：抱怨/退出型

### 第11天
1. "why I quit using"
2. "I stopped using"
3. "why I switched to"
4. "I'm done with"
5. "too expensive"

### 第12天
1. "why I left"
2. "why I uninstalled"
3. "why I canceled"
4. "why I refunded"
5. "why I sold"

### 第13天
1. "I hate"
2. "frustrated with"
3. "tired of"
4. "annoyed by"
5. "fed up with"

### 第14天
1. "not worth it"
2. "waste of money"
3. "overpriced"
4. "scam"
5. "rip off"

### 第15天
1. "why is"
2. "so slow"
3. "so buggy"
4. "so expensive"
5. "so bad"

### 第16天
1. "I regret buying"
2. "I regret switching"
3. "I regret subscribing"
4. "I regret paying"
5. "I regret using"

### 第17天
1. "worst part about"
2. "biggest problem with"
3. "biggest flaw"
4. "major downside"
5. "deal breaker"

### 第18天
1. "why I went back to"
2. "why I returned to"
3. "why I came back to"
4. "why I rejoined"
5. "why I never left"

### 第19天
1. "I wish I knew"
2. "I wish someone told me"
3. "I wish I had"
4. "I wish I didn't"
5. "I wish I could"

### 第20天
1. "how to cancel"
2. "how to unsubscribe"
3. "how to delete"
4. "how to refund"
5. "how to get out of"


## 第21-30天：对比/卡点/混合型

### 第21天
1. "vs"（工具对比1）
2. "vs"（工具对比2）
3. "vs"（工具对比3）
4. "vs"（工具对比4）
5. "vs"（工具对比5）

### 第22天
1. "workaround for"
2. "how to bypass"
3. "how to fix"
4. "how to solve"
5. "how to get around"

### 第23天
1. "alternative to"
2. "open source alternative to"
3. "self-hosted alternative to"
4. "free alternative to"
5. "cheap alternative to"

### 第24天
1. "is it worth it"
2. "is it worth paying for"
3. "is it worth upgrading"
4. "is it worth switching"
5. "is it worth buying"

### 第25天
1. "the problem with"
2. "the issue with"
3. "the trouble with"
4. "the downside of"
5. "the dark side of"

### 第26天
1. "why I don't use"
2. "why I avoid"
3. "why I refuse to"
4. "why I won't"
5. "why I stopped recommending"

### 第27天
1. "how I saved money on"
2. "how I cut costs on"
3. "how I reduced spending on"
4. "how I got a discount on"
5. "how I hacked"

### 第28天
1. "better than"
2. "cheaper than"
3. "faster than"
4. "easier than"
5. "lighter than"

### 第29天
1. "I switched"
2. "I moved to"
3. "I migrated"
4. "I transferred"
5. "I ported"

### 第30天
1. "what I wish I knew"
2. "what no one tells you"
3. "what they don't tell you"
4. "what I learned"
5. "what I discovered"


## 执行规则

| 规则 | 说明 |
|------|------|
| 每天一组 | 从清单中取当天对应的5个搜索词 |
| 顺序执行 | 先执行第1个，完成后执行第2个，以此类推 |
| 数据追加 | 每个搜索词用 `>>` 追加到 `今日视频ID.txt` |
| 去重处理 | 全部5个词执行完后，对 `今日视频ID.txt` 去重 |
| 元数据获取 | 去重后获取完整字段，追加到 `每日采集_全部数据.txt` |
| 30天循环 | 第31天回到第1天重新开始 |


**关联文件**：`方法论库/YouTube痛点挖掘-每日采集执行方案.md`
