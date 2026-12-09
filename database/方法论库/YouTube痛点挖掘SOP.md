# YouTube痛点挖掘SOP（合并版）

**制定日期**：2026-06-24
**最后更新**：2026-06-24
**适用场景**：从YouTube视频中挖掘用户需求和痛点，为一人公司/独立开发者提供产品方向验证
**关联工具**：video_extract.py、克劳扣得/口听普蓝
**版本说明**：本SOP融合了两份方法论（质朴版 + 谷歌版），以谷歌版为主干，补充了搜索词组合和痛点指数

---

## 一、核心理念

**不猜测需求，只从用户的“抱怨、提问和替代方案寻找”中提取高纯度痛点，并用AI规模化清洗。**

一人公司时间有限，核心逻辑是：**先找到有真实付费意愿的痛点，再决定做什么产品。**

---

## 二、搜索策略：精准定位目标用户聚集区

### 2.1 搜索词组合公式（三类策略并行）

**策略A：逆向搜索（谷歌版）**

| 类型 | 搜索公式 | 示例 |
|------|---------|------|
| 替代方案型 | `[主流工具] alternative` / `cheaper alternative to [主流工具]` | `Ahrefs alternative` / `Zapier alternative for small business` |
| 痛点与局限型 | `How to bypass [限制]` / `[工具名] limits` / `[工具名] fails` | `How to bypass OpenAI rate limits` / `Make alternative for webhooks` |
| 工作流卡顿型 | `How to [动作] without [昂贵工具]` | `How to scrape Google Maps without paid tools` |

**策略B：痛点场景搜索（质朴版）**

| 类型 | 搜索公式 | 示例 |
|------|---------|------|
| 抱怨型 | `"how to fix" + [工具名]` / `"why is" + [工具名] + "so slow"` | `how to fix Zapier slow` / `why is Ahrefs so expensive` |
| 教程型（找卡点） | `"how to" + [核心动作] + "without coding"` | `how to scrape websites without coding` |
| 对比型 | `[工具A] vs [工具B]` | `Make vs Zapier`（评论区必有站队和嫌弃） |

### 2.2 频道与视频筛选标准

| 筛选维度 | 标准 | 原因 |
|---------|------|------|
| 订阅量 | **1万-10万** 的中腰部博主 | 头部博主噪音大（多为“Great video”），中腰部观众更垂直、讨论更具体 |
| 播放/评论比 | 播放量/评论数 > 1.5% | 10,000播放有150+评论说明触及真实讨论 |
| 发布时间 | **1年以内（最好6个月以内）** | 确保痛点尚未被市场新工具完全解决 |
| 时长 | 10-30分钟 | 太短没干货，太长拖沓 |
| 互动比 | 评论数/播放量 > 0.5% | 高评论率意味着该话题极具争议或用户卡点极多 |
| 频道规模 | 1万-10万订阅的垂直领域中小博主 | 粉丝粘性高，博主互动多，真实痛点最密集 |

---

## 三、评论区分析：快速识别“需求信号”

### 3.1 黄金信号（真需求，四个类型）

| 信号类型 | 典型话术特征 | 背后代表的机会 |
|---------|-------------|--------------|
| **未满足的局限** | `"Is there a way to do X with Y?"` / `"Does this support [特定场景]?"` | 产品功能加餐 / 微型工具 (Micro-SaaS) |
| **迁移/替代寻找** | `"I'm looking for a cheaper way to..."` / `"I used to use X, but now..."` | 价格脱水版 / 极简版替代品 |
| **实操卡点** | `"I tried this but got stuck at..."` / `"It says error [代码]..."` | 自动化脚本 / 专项解决方案 / 咨询服务 |
| **组合需求** | `"Can I connect [工具A] directly to [工具B]?"` | 新型集成/连接器 (Connector) |

### 3.2 话术提炼模板

示例评论：*“I spent 3 hours trying to parse this PDF, wish there was a one-click solution like ChargeDecode but for [新领域]”*

→ 这不是抱怨，是明确的 **“需求招标”** 。

### 3.3 噪音（直接过滤）

- 情绪输出：`"Nice video!"` / `"This is amazing!"` / `"Thanks for sharing!"`
- 引流/广告：`"Check my channel for..."` / `"I found a tool that..."`
- 宏观提问：`"What do you think of the future of AI?"`（太宽泛，无痛点）
- 机器人评论、纯表情包、`"First"`、`"Great video bro"`

---

## 四、定量判断：判断一个痛点“值得做”

### 4.1 方法A：3-5-2原则（谷歌版，推荐）

| 标准 | 要求 | 说明 |
|------|------|------|
| **频次 (Frequency)** | ≥ 3 | 同品类不同视频下，同一卡点被不同用户提及≥3次 |
| **赞同度 (Upvotes)** | ≥ 5 | 表达该痛点的单条评论点赞数≥5（5个赞背后往往有几百个相同疑问） |
| **深度 (Thread Depth)** | ≥ 2 | 该评论下有≥2条跟帖讨论（说明不是个案，是共鸣课题） |

### 4.2 方法B：痛点指数（质朴版，备选）

**痛点指数 = (关键词命中次数 × 2) + (评论点赞数 × 3) + (博主回复次数 × 5)**

| 门槛 | 标准 |
|------|------|
| 频次门槛 | 同类痛点在≥3个不相关视频的评论区被独立提及 |
| 点赞门槛 | 提出该痛点的单条评论点赞数 > 10（证明共鸣度） |
| 支付意愿信号 | 评论中出现`"willing to pay"` / `"shut up and take my money"` / `"would subscribe instantly if..."` → 直接列为 **S级痛点** |

### 4.3 可行性判断

- 你作为个人开发者/运营者，能否在 **1周内** 做出该痛点的MVP？
- 如果不能 → 果断放弃或寻找更小的切片
- 如果能 → 进入下一阶段

---

## 五、工具与工作流：AI辅助批量挖掘

### 5.1 标准化工作流
[1. YouTube搜索筛选] → 导出10-20个高意向视频URL
↓
[2. video_extract.py] → 批量导出字幕+评论
↓
[3. LLM结构化清洗] → 自动筛选与评分
↓
[4. 痛点库沉淀] → database/数据资产库/痛点提炼数据.json

text

### 5.2 LLM清洗Prompt模板（直接复制使用）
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

### 5.3 与现有工具链的衔接

| 环节 | 工具 | 状态 |
|------|------|:---:|
| 视频提取 | `video_extract.py` | ✅ 已具备（每天50个配额） |
| AI清洗 | 克劳扣得/口听普蓝 | ✅ 可调用 |
| 本地沉淀 | `database/数据资产库/痛点提炼数据.json` | ✅ 已建立 |
| 痛点分类 | 按“3-5-2原则”或“痛点指数”手动标注 | ⏳ 待执行 |

---

## 六、转化路径：从痛点到落地执行

一人公司最忌讳“先造产品，后找客户”。拿到痛点后，按以下路径**逆向落地**：

### 步1：用原话写落地页（Landing Page）

不要自创文案。直接将评论区点赞最高的原话，作为新项目/新文章的 **Header（主标题）**。

**示例：**
- 用户抱怨：*“I hate that Zapier charges me for every single step just to format a date.”*
- 你的落地页标题：*“Stop paying Zapier per step. Format your dates and text for free.”*

### 步2：极简验证（MVP）

不写复杂代码。先做：
- 一个 Notion Template
- 一段 Python 脚本 / Make.com 工作流
- 一篇保姆级解决该痛点的 Substack 文章（顺便收集邮箱）

### 步3：回帖引流（冷启动）

回到你提取出该评论的 YouTube 视频下，在原评论者的下方回复：

**回复话术模板：**
> *“Hey @username, I ran into the exact same issue with [工具名] limit last week. I built a simple script/tool to solve this (completely free/open-source). Here is how you can bypass it: [链接]. Hope it helps!”*

这种回复极易被置顶，且能源源不断带来精准流量。

---

## 七、时间分配：每周5小时极简分配法

| 时间 | 模块 | 具体动作 | 输出物 |
|:---:|:---:|---|:---:|
| **第1小时** | 定位与搜索 | 设定3组搜索词，在YouTube锁定15个符合标准的中腰部视频URL | 15个精准视频URL |
| **第2小时** | 数据提取 | 使用`video_extract.py`跑完这15个视频的字幕和评论 | 原始文本数据集 |
| **第3小时** | AI清洗与评分 | 将数据投给克劳扣得/口听普蓝，运行Prompt，筛选出≥3个符合“3-5-2原则”的痛点群 | 3个高纯度痛点报告 |
| **第4小时** | 方案设计 | 针对这3个痛点设计极简MVP（开源脚本/表格模板/解决方案文章） | 1个验证方案原型 |
| **第5小时** | 冷启动与投放 | 在对应YouTube评论区回帖，或在Reddit/Quora相关板块发帖 | 初始种子用户/反馈 |

---

## 八、与ChargeDecode的衔接

当前解码站的35篇文章和GEO表格，可以直接作为**第一批痛点挖掘素材**：

1. **用本SOP分析已有视频评论**：Vasco和Jesse的视频评论已经提取，但尚未按本SOP的“3-5-2原则”做系统性痛点聚类
2. **结果直接复用**：聚类出的痛点可转化为：
   - 新文章选题（已有35篇基础上扩展）
   - 产品功能方向（Pro版PDF的内容补充）
   - 推广话术（直接引用用户原话）

---

**关联文件**：
- `database/方法论库/视频预处理SOP.md`（提取流程）
- `database/数据资产库/痛点提炼数据.json`（痛点存储）
- `database/视频文案库/按价值分类/高价值/`（视频提炼报告）
