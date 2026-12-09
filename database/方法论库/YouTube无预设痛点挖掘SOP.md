# YouTube无预设痛点挖掘SOP（合并版）

**制定日期**：2026-06-24
**最后更新**：2026-06-24
**适用场景**：在YouTube上进行"无预设"痛点挖掘（不预设行业/产品/人群），为下一产品方向寻找真实需求
**关联工具**：video_extract.py、克劳扣得/口听普蓝


## 一、核心理念

**不猜测需求，只从用户的"抱怨、提问和替代方案寻找"中提取高纯度痛点，并用AI规模化清洗。**

核心逻辑是：**先找到有真实付费意愿的痛点，再决定做什么产品。**


## 二、搜索策略

### 2.1 不搜行业词，搜"情绪结构词"

以下搜索词组合可直接在YouTube搜索框使用：

| 类型 | 搜索句式 | 示例 | 挖掘目标 |
|------|---------|------|---------|
| **替代与对比型** | `"alternative to"` | `"alternative to" SaaS` | 用户对现有方案不满 |
| | `"why I quit"` | `"why I quit" agency` | 用户放弃某工具/模式的原因 |
| | `[工具A] vs [工具B]` | `Make vs Zapier` | 用户在比较中暴露痛点 |
| | `"cheaper alternative to"` | `"cheaper alternative to" Ahrefs` | 用户觉得太贵 |
| **卡点与限制型** | `"how to bypass"` | `"how to bypass" OpenAI limits` | 用户想绕过限制 |
| | `"workaround for"` | `"workaround for" Stripe` | 用户在找临时解决方案 |
| | `"is there a way to"` | `"is there a way to" automate without coding` | 用户想要的功能不存在 |
| | `"how to connect * to * without"` | `"how to connect" Notion to Google Sheets` | 工具集成卡点 |
| **情绪与踩坑型** | `"honest review"` | `"honest review" AI writing tool` | 用户真实评价中的缺陷 |
| | `"why is [工具名] so expensive"` | `"why is" Notion so expensive` | 用户对定价不满 |
| | `"waste of money"` | `"waste of money" SEO tool` | 用户觉得不值 |
| | `"I hate that"` | `"I hate that" subscription` | 用户情绪表达 |

### 2.2 视频筛选标准

| 筛选维度 | 标准 | 原因 |
|---------|------|------|
| 博主订阅量 | **1万-10万** | 中腰部博主，观众垂直、评论真实 |
| 互动率 | 评论数/播放量 > 1.5% | 有真实讨论，非娱乐内容 |
| 发布时间 | **近3个月内** | 确保痛点未过时 |
| 时长 | 10-30分钟 | 有深度操作卡点讨论 |


## 三、评论区信号识别

### 3.1 黄金信号（真需求，四类）

| 信号类型 | 话术特征 | 背后机会 |
|---------|---------|----------|
| **未满足的局限** | `"Is there a way to..."` / `"Does this support..."` | 产品功能加餐 / Micro-SaaS |
| **迁移/替代寻找** | `"I'm looking for a cheaper way..."` / `"I used to use X, but now..."` | 价格脱水版 / 极简替代品 |
| **实操卡点** | `"I tried this but got stuck..."` / `"It says error..."` | 自动化脚本 / 专项解决方案 |
| **组合需求** | `"Can I connect A directly to B?"` | 新型集成/连接器 |

### 3.2 噪音（直接过滤）

- 情绪输出：`"Nice video!"` / `"Great!"` / `"Thanks!"`
- 引流/广告：`"Check my channel..."` / `"I found a tool..."`
- 宏观提问：`"What do you think of AI?"`（太宽泛）


## 四、定量过滤：3-5-2原则

| 标准 | 要求 | 说明 |
|------|------|------|
| **频次 (Frequency)** | ≥ 3 | 同品类不同视频下，同一卡点被不同用户提及≥3次 |
| **赞同度 (Upvotes)** | ≥ 5 | 表达该痛点的单条评论点赞数≥5 |
| **深度 (Thread Depth)** | ≥ 2 | 该评论下有≥2条跟帖讨论 |


## 五、工作流与AI清洗

### 5.1 标准工作流
[1. YouTube搜索筛选] → 导出10-20个高意向视频URL
↓
[2. video_extract.py] → 批量导出字幕+评论
↓
[3. LLM结构化清洗] → 自动筛选与评分
↓
[4. 痛点库沉淀] → database/数据资产库/痛点提炼数据.json

text

### 5.2 AI清洗Prompt模板

将提取出的评论投给克劳扣得，使用以下Prompt：
Role: Solopreneur Market Researcher
Task: Analyze the provided YouTube comments and extract actionable pain points.

Rules:

Filter out all compliments, spams, and generic questions.

Group the remaining comments into "Pain Point Clusters".

For each cluster, output the following format:

Pain Point: (Describe the specific problem in 1 sentence)

Raw Quotes: (Copy 2-3 most representative comments with usernames and upvotes)

Urgency Score: (High/Medium/Low - based on whether users are actively losing money/time)

MVP Idea: (Suggest a micro-product, script, or content angle that can be built in 3 days)

text


## 六、转化路径：从痛点到落地

### 步1：用原话写Landing Page
不要自创文案。直接将评论区点赞最高的原话作为主标题。

**示例：**
- 用户抱怨：*"I hate that Zapier charges me for every single step..."*
- 你的标题：*"Stop paying Zapier per step. Format your dates for free."*

### 步2：极简MVP
不写复杂代码。先做：
- Notion Template / Python脚本 / Make.com工作流
- 或一篇解决该痛点的文章（顺便收集邮箱）

### 步3：回帖引流（冷启动）
回到原视频评论区，在原评论下方回复：

> *"Hey @username, I ran into the exact same issue last week. I built a simple script to solve this (free). Here's how: [链接]"*


## 七、每周5小时时间分配

| 时间 | 模块 | 具体动作 | 输出物 |
|:---:|:---:|---|:---:|
| **第1小时** | 定位与搜索 | 设定3组搜索词，锁定15个符合标准的视频URL | 15个精准URL |
| **第2小时** | 数据提取 | 运行`video_extract.py`提取字幕+评论 | 原始文本数据集 |
| **第3小时** | AI清洗 | 投给克劳扣得，运行Prompt，筛选出≥3个痛点群 | 3个高纯度痛点 |
| **第4小时** | 方案设计 | 针对痛点设计极简MVP | 1个验证方案原型 |
| **第5小时** | 冷启动 | 在评论区回帖或Reddit发帖 | 初始种子用户 |


**关联文件**：
- `database/方法论库/视频预处理SOP.md`（提取流程）
- `database/方法论库/多平台痛点挖掘搜索词方案.md`（多平台扩展）
- `database/数据资产库/痛点提炼数据.json`（痛点存储）