# 首批外链执行 SOP（Resource Page + 死链替换）

- **制定日期**：2026-11-28
- **依据**：《外链实操指南》（`database/内容资产库/外链实操指南.md`）§1.3 第 7 条 Resource pages、§2.3 资源页搜索串、§3 邮件模板
- **今日目标**：30 个目标站进表 → 筛出 10 个 A 级 → 发出 10 封
- **前置条件**：Chrome + Gmail + Hunter.io 免费额度 + Broken Link Checker 扩展（无付费工具）

---

## 0. 今天只推这 2 个资产（先固定，中间不要换）

| 代号 | 资产 URL | 为什么可链接（exceptional value） | 主用策略 |
|:--:|:---|:---|:---|
| **A** | `https://glq-api.asia/free-template` | 免费、无需注册、可直接打印的信用卡账单争议信模板，解决"不会写 dispute letter"的具体问题 | 资源页 / 死链替换 |
| **B** | `https://glq-api.asia/blog/how-to-write-weekly-report-with-ai` | 非商业实操指南，不是产品页，符合"non-commercial + high utility" | 资源页 |

> 两个 URL 已实测返回 200。**对老外一律称 "free tool / free template / guide"，不提交费、不提 PDF 售价。**

关键词替换表（跑完 6 条 dork 就换词再跑一轮）：

| 资产 | `[keyword]` 主词 | 备用词 |
|:--:|:---|:---|
| A | `credit card dispute` / `billing dispute` | `chargeback`、`unauthorized charges`、`consumer protection` |
| B | `weekly report` / `scrum status update` | `standup`、`remote team management`、`project status report` |

---

## 1. 为什么是这 2 个策略（今天能出结果的原因）

| 策略 | 对方为什么愿意给链接 | 我们付出的成本 |
|:---|:---|:---|
| **资源页（Resource Page）** | 页面本来就在"推荐资源"，我们只是补一条，对方改一行 HTML 即可 | 1 封邮件 |
| **死链替换（Broken Link）** | 对方页面有一条 404 旧资源，我们补位等于帮对方修页面 | 1 封邮件 + 1 次 404 验证 |

两者都不需要写新内容、不需要给对方免费稿子，所以**当天就能发完**。

---

## 2. Google Dorks（直接复制粘贴，`-site:` 排除已污染渠道）

### 策略 A：Resource Page（资源页求收录）3 条

```text
intitle:"resources" ("credit card dispute" OR "billing dispute") -site:reddit.com -site:pinterest.com -site:quora.com
```

```text
inurl:resources ("unauthorized charges" OR "chargeback") ("helpful resources" OR "useful links")
```

```text
"consumer protection" ("recommended resources" OR "further reading") "dispute" -site:.gov -site:reddit.com
```

### 策略 B：Broken Link（死链替换）3 条

```text
intitle:links ("dispute letter" OR "billing dispute template") -site:reddit.com -site:pinterest.com
```

```text
inurl:links ("credit card dispute" OR "chargeback") "resources" -site:.gov
```

```text
"useful links" ("consumer rights" OR "billing dispute") inurl:resources -site:reddit.com
```

**用法**：每条只看前 3 页（约 30 个结果），打开的页面一律丢进 `外链目标表`。跑完 6 条换 `[keyword]` 再跑 1 轮，凑够 30 个目标即停。
**提速**：Google 结果页 URL 末尾加 `&num=50`；`tools` 页型可再补一条 `intitle:"tools" "credit card"`。

---

## 3. SOP 六步（45 分钟走完一轮）

### Step 1｜Google 搜索（15 min）
1. 按顺序粘贴上面 6 条 dork。
2. 只判断一件事：**这页是不是"资源/链接/工具清单"页**。是 → 复制 URL 进表；不是 → 跳过。
3. 每条 dork 收 5 个 URL，30 个收满停手。**不要在这一步点进站内乱逛。**

### Step 2｜筛选目标站（15 min）5 条硬标准，全过才留
| # | 标准 | 判定动作 |
|:--:|:---|:---|
| 1 | 主题强相关（同一细分，不是泛泛"finance"） | 看页面标题 + 顶部 H1 |
| 2 | 页面活着 | 有 2024 年后的更新痕迹 / 版权年份 / 近期文章 |
| 3 | 页面已在推荐同类资源 | 列表里已有 ≥3 条外部链接 |
| 4 | 不是垃圾站 | 无"$50 guest post"、无赌博/成人/纯目录、无 PBN 痕迹 |
| 5 | 我们真能补位 | 清单里没有免费争议信模板 / 无周报指南 |

- **死链策略额外一步**：装 Broken Link Checker 扩展 → 在该页跑一次 → 找到 404/410 → **再 Google 搜 `"原资源标题"` 确认它不是搬家**（搬家了就跳过，别去问）。
- 分层：A = 5 条全过 + 404 命中；B = 5 条全过但无死链；C = 相关但页面弱（本周不发）。

### Step 3｜找站长邮箱（10 min，每个站 ≤2 min，找不到就标 C 跳过）
按优先级依次试，**命中即停**：
1. `/contact`、`/about` 页面上的邮箱（右键复制，不要用表单先）。
2. 页面署名作者 → 点作者页 → 作者 bio 里的邮箱 / Twitter。
3. `site:domain.com "@domain.com"` 在 Google 里搜公开邮箱。
4. Hunter.io 免费查询（每月 25 次，优先给 A 级站用）。
5. LinkedIn / X 搜 "domain.com + editor / content manager / founder" → DM。
6. 兜底：站内 contact form（只在 A 级站用）。

记录格式：`姓名 | 职位 | 邮箱 | 来源(About/Hunter/X)`。**邮箱必须是真人，`info@`/`admin@` 只作兜底。**

### Step 4｜匹配模板 + 30 秒个性化（5 min/封）
按第 4 节映射表选模板，然后**只改 3 个地方**（这三处决定回复率）：
1. 对方页面真实标题（`[Page Title]`）；
2. 对方页面里一个具体段落/具体推荐项（`[specific point]`）；
3. 我们的具体价值（`free printable template` / `step-by-step guide`），不写"great resource"这种空话。

**禁用**：同一封邮件群发、开头不提对方页面、一次塞两个链接。

### Step 5｜发送（10 min）
- 节奏：**每天 10 封封顶**，同一域名只发 1 封。
- 时间：对方时区周二~周四 08:00–10:00（美国站 = 北京时间 21:00–23:00）。
- 主题行不加 emoji、不加"Free"大写、不带附件、首封不放链接以外的 CTA。

### Step 6｜跟进与关单（第 4 天 / 第 12 天）
- 第 4 天：回复原邮件线程，用 **指南 视频2 §3.6 Template 5 Follow-Up**，只发 1 次。
- 第 12 天：无回复 → 状态改 `Closed-No`，进 C 池，3 个月后再触达。
- 对方要付费/互换 → 用 **指南 视频2 §3.8 Template 9** 一句话拒绝，不解释、不还价。
- 上线后：记录锚文本 + 链接位置（正文 > 页脚），页脚链接也算达成。

---

## 4. 模板映射表（只用指南里现成的）

| 场景 | 用《外链实操指南》哪套 | 说明 |
|:---|:---|:---|
| 资源页 / 链接页（主用） | **视频1 §3.3 Resource Page Outreach** | 首批 80% 用这套 |
| 页面是"工具/计算器清单" | **视频2 §3.4 Template 3 Tool / Calculator Recommendation** | 强调 free + non-commercial |
| 死链替换 | **视频2 §3.2 Template 1 General Resource Link Request** + 首句死链说明 | 唯一自造句，见下方模板 |
| 关系型软开场（怕太硬） | **视频1 §3.1 Similar Content Outreach** | 先夸内容再给角度 |
| 未回复跟进（第 4 天） | **视频2 §3.6 Template 5 Follow-Up** | 只发 1 次 |
| 要付费 / 要互换 | **视频2 §3.8 Template 9** | 直接引用 Google 指南拒绝 |
| 只能走社交平台 | **视频1 §3.9 Resource Page Short Note** | LinkedIn / X DM 用 |

---

## 5. 外链目标表（新建一个 Google Sheet，字段照抄）

`Website | Target Page URL | Page Topic | 策略(资源页/死链) | 死链 URL(如有) | Contact Name | Role | Email | Email Source | Relevance Reason | Our Asset URL | 模板编号 | 首封日期 | 跟进日期 | 状态 | 链接上线? | 锚文本 | 备注`

状态枚举：`To-Send / Sent / Replied / Won / Closed-No / Skip-C`

---

## 6. 红线（照《指南》§4 执行，一条都不破）

1. 不买链接、不做链接互换、不送产品换链接。
2. 不群发同一封模板、不改标题只改名字。
3. 不追 DR/DA 数字，只看相关性（"Relevance is king"）。
4. 不拿产品页/售价页去要链接，只拿 free template 和 guide。
5. 一个域名最多 2 封（首封 + 1 次跟进），不骚扰。
6. 不在邮件里承诺排名、流量、曝光数据。

---

## 7. 两封可直接发送的邮件（改 3 处方括号即可）

### 7.1 资源页（对应指南 视频1 §3.3）

```text
Subject: Resource suggestion for [Page Title]

Hi [First Name],

I came across your resource page about [Topic] — the section on [specific section/list item] is genuinely the clearest explanation I've found.

I maintain a free resource that may fit the list: Free Billing Dispute Letter Template — https://glq-api.asia/free-template

It gives readers a printable, plainly worded dispute letter they can fill in and mail to their card issuer, with no signup and no product pitch. If you think it adds value for your audience, I'd appreciate being considered. Either way, thanks for maintaining this page.

Best,
[Your Name]
[Your Title]
glq-api.asia
```

### 7.2 死链替换（对应指南 视频2 §3.2 Template 1）

```text
Subject: Broken link on your [Topic] resources page

Hi [First Name],

I was going through your page "[Page Title]" and noticed the link to [dead resource name] now returns a 404.

If you're fixing that section, here's a free replacement you're welcome to use: Free Billing Dispute Letter Template — https://glq-api.asia/free-template

It's a non-commercial, printable dispute letter template (no signup, no upsell) that covers the same need as the old link. If you'd rather just remove the dead link, that works too — either way, thanks for keeping this page useful.

Best,
[Your Name]
glq-api.asia
```

> 资产换成周报时，把 `Free Billing Dispute Letter Template — https://glq-api.asia/free-template` 换成
> `How to Write a Weekly Report with AI (free guide) — https://glq-api.asia/blog/how-to-write-weekly-report-with-ai`，
> 并把 `dispute letter / card issuer` 改为 `weekly report / status update`。

---

## 8. 首批 2 个目标（2026-11-28 实抓，可直接发送）

### 8.1 目标 1｜seattlefaircredit.com/resources

| 项目 | 实抓结果 |
|:---|:---|
| `<title>` | `Resources - seattlefaircredit.com` |
| 可见 H1 | `Resources` |
| 站主 | SaraEllen Hutchison（Law Office of SaraEllen Hutchison, PLLC），2005 年执业，WA / AK 执照 |
| 页内 dispute 相关条目 | `Sample "chargeback" credit card dispute letter`（2025/03/07，实测 200）、`Sample Credit Report Dispute Letter for Inaccurate Account Status`、`Sample debt collection dispute letter – FDCPA` |
| 可引用原句 | "Dear [credit card bank], I am writing to dispute the charge of $____ on [date] from [name of merchant]." |
| 公开邮箱 | **无**（全站无 mailto）→ 只能走 `https://seattlefaircredit.com/contact` 表单；电话 `206 529 5195`；地址 1102 A St. Ste. 300 PMB 66, Tacoma, WA 98402 |
| 策略判定 | 资源页 B 级（页面已有 chargeback 信，我方须定位"互补"而非"替代"） |
| 风险 | 律师站，受律师广告规则约束 → 邮件里明确写 "not legal advice"，不要求背书 |

```text
Subject: Resource suggestion for your Resources page

Hi SaraEllen,

I came across your Resources page and read through the letter templates there — the Sample "chargeback" credit card dispute letter that opens "Dear [credit card bank], I am writing to dispute the charge of $____ on [date] from [name of merchant]," alongside the FDCPA collection letter and the inaccurate-account-status version. Publishing those in full is unusually generous.

I maintain a free, non-commercial resource that may complement that set: Free Billing Dispute Letter Template — https://glq-api.asia/free-template

What might make it additive rather than duplicative: it cites the Fair Credit Billing Act (15 U.S.C. § 1666) on the face of the letter, asks the issuer to suspend interest and late fees and to hold off on credit-bureau reporting while the investigation is pending, and includes a "Disputed Merchant Name" field built around unrecognized billing descriptors — the NYTIMES.COM / DRI*ADOBE-style strings people see on a statement and cannot place. That identification step usually comes before anyone writes the letter you already publish.

If you think it adds value for your readers, I'd appreciate being considered. There is no link swap or payment involved, and I'm not asking you to endorse anything — it's a plain-language fill-in form, not legal advice. Either way, thanks for maintaining this page.

Best,
[Your Name]
glq-api.asia
```

### 8.2 目标 2｜engagepsychotherapy.com/private-practice-resources

| 项目 | 实抓结果 |
|:---|:---|
| `<title>` | `Private Practice Resources — West Nyack NY and Montvale NJ - Engage Psychotherapy` |
| 可见标题（页内 h4，无 h1） | `Credit Card Dispute Response Template` |
| 页内仅 2 个下载 | ① Credit Card Dispute Response Template（Word，`/s/Sample-Credit-Card-Dispute.docx`，实测 200）② Out of Network Session Fee Calculator（Excel） |
| 可引用原句 | "For use when you are doing out of network (OON) billing and accepting assignment from the insurance company. The calculator allows you to enter the remaining OON deductible, allowed amount, coinsurance and your session fee." |
| 公开邮箱 | **info@engagepsychotherapy.com**（/contact 页公开）；电话 845-328-0926；传真 845-512-8923；NY/NJ 两个地址 |
| 策略判定 | 资源页 A 级（页面极薄、只有 2 条下载，加第 3 条无版面压力） |
| 个性化注意 | 站长姓名未公开标注 → 用 "Hi Engage Psychotherapy team"，**不要**猜 Stephanie Blum 是创始人 |

```text
Subject: Resource suggestion for your Private Practice Resources page

Hi Engage Psychotherapy team,

I was going through your Private Practice Resources page — the Credit Card Dispute Response Template (Word file) for answering a client's card dispute, and the Out of Network Session Fee Calculator, described as taking the remaining OON deductible, allowed amount, coinsurance and session fee and projecting client responsibility for the next 52 sessions. Both are the same money-ops problem approached from the practice side.

I maintain a free, non-commercial resource that may be the client-side counterpart: Free Billing Dispute Letter Template — https://glq-api.asia/free-template

It's a printable FCBA (15 U.S.C. § 1666) dispute letter with a "Disputed Merchant Name" field built for descriptor strings clients see on their statements — the "SQ *" or abbreviated practice names they don't recognize. That unrecognized-descriptor moment is the usual trigger for a friendly-fraud dispute, so a page clients can be pointed to before they call their bank may preempt some of the chargebacks your Word template is designed to answer.

If it fits the page, I'd appreciate being considered. If you'd rather keep the page limited to your own downloads, that is completely fine too. Either way, thanks for publishing these — the OON calculator is more practical than most paid practice resources I've seen.

Best,
[Your Name]
glq-api.asia
```

### 8.3 发送记录

| 目标 | 邮箱来源 | 模板 | 首封 | 跟进(第4天) | 状态 |
|:---|:---|:---|:--:|:--:|:--:|
| seattlefaircredit.com | 仅表单（无公开邮箱） | 视频1 §3.3 | | | To-Send |
| engagepsychotherapy.com | /contact 页 info@ | 视频1 §3.3 | | | To-Send |

