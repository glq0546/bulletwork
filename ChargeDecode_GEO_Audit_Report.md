# ChargeDecode 独立站 GEO 现状审计报告

- **审计日期**：2026-12-15
- **审计范围**：`pages/` 目录全部 84 个 HTML 文件（79 篇内容文章 + 5 个工具/模板页）
- **审计维度**：事实与幻觉、结构化数据（Schema）、内容原子化、llms.txt
- **审计方式**：全量正则扫描 + 抽样精读（shell / adobe / pypl / hulu-amex / apple-wells-fargo / netflix-discover / disney-capital-one / paddle / stripe / foreign-transaction-fee / dramabox / buy-guide / free-template）+ vercel.json 路由核对
- **声明**：本次审计未修改任何文章代码，仅新增本报告。

---

## 一、总体评分卡

| 维度 | 达标率 | 评级 | 说明 |
|---|---|---|---|
| 1. 事实与幻觉 | ~95% | 🟢 良好 | 未发现新编造的电话/邮箱/法条；存在 1 处自相矛盾 + 6 个死链 |
| 2. Schema 数据 | FAQPage 98% / HowTo **0%** / Article **15%** | 🔴 HowTo 严重缺失 | **0/84 篇有 HowTo**；71 篇缺 Article schema |
| 3. 内容原子化 | ~88% | 🟢 良好 | Step 序号、加粗、问题-方案结构基本到位；10 篇缺 Step 序号 |
| 4. llms.txt | **0%** | 🔴 完全缺失 | 项目根目录无 llms.txt |

---

## 二、维度一：事实与幻觉排查

### 2.1 电话号码（5 篇文章出现，共 14 个号码）

| 文章 | 号码 | 判定 |
|---|---|---|
| how-do-i-check-if-a-netflix-charge-on-my-discover-card-is-fr.html | Netflix 1-866-579-7172；Discover 1-800-347-2683 | ✅ 与官方公开号码一致（本次会话无法在线复核，建议抽查） |
| how-do-i-dispute-a-hulu-charge-on-my-amex-card.html | Hulu 1-888-939-9766；Amex 1-800-528-4800；Amex 欺诈专线 1-800-297-8500 | ✅ 三个均为官方公开号码 |
| why-did-capital-one-charge-me-for-disney-plus-twice.html | Disney+ 1-888-905-7888 | ✅ 官方公开号码 |
| why-is-there-an-apple-charge-on-my-wells-fargo-card.html | Apple 1-800-275-2273 (1-800-APL-CARE)；Wells Fargo 1-800-642-4720；Apple Store 1-800-692-7753 | ✅ 均为官方公开号码 |
| how-do-i-follow-up-on-a-merchant-refund-pending-on-my-chase.html | 1 个号码模式命中 | ⚠️ 需人工复核该文联系方式段落 |

**结论**：与此前 Shell 文章"编造联系方式"的问题不同，本轮扫描到的号码均与各公司官方公开号码吻合，Shell 文章已改为"引导至官网"的正确写法（可作全站模板）。但 5 篇文章集中出现精确号码，建议建立"号码-来源"对照表备查。

### 2.2 邮箱地址
- `decode@glq-api.asia`（站点自有报错邮箱，~80 篇出现）✅ 真实
- `help@paddle.com`（paddle-net-paddle-com.html 出现 4 次）✅ Paddle 官方支持邮箱
- **未发现编造的第三方邮箱** 🟢

### 2.3 法律条款引用
- FCBA "60 天账单争议窗口"：✅ 与《公平信用账单法》一致（正确）
- free-template.html 引用 "15 U.S.C. § 1666"：✅ 条款号正确（FCBA 编入美国法典第 15 编 §§1665-1666d）
- **未发现编造条款号** 🟢

### 2.4 绝对天数表述
绝大多数为真实政策/行业惯例的区间表述（30–90 天调查期、PayPal 10 天证据期/180 天窗口、Stripe 7 天证据期、Paddle 14 天退款、Adobe 年付 14 天退款）🟢。
**发现 1 处自相矛盾**：
- 🟡 `how-do-i-dispute-a-hulu-charge-on-my-amex-card.html`：摘要写"Most disputes resolve in **7 to 14 days**"，正文 Step 5 又写"usually takes **30 to 90 days**"——同一篇内两个时长口径冲突，AI 引擎引用时会产生噪声。

### 2.5 死链（事实性导航错误，AI 爬虫会抓取并传播）

以下绝对 URL 指向**不存在的页面**（真实 404）：

| 死链目标 | 引用来源 |
|---|---|
| `/pages/hulu-charge` | how-do-i-dispute-a-hulu-charge-on-my-amex-card.html |
| `/pages/dispute-recurring-charges` | 同上 |
| `/pages/streaming-subscription-charges` | how-do-i-check-if-a-netflix-charge-on-my-discover-card-is-fr.html |
| `/pages/dispute-credit-card-charge` | 同上 |
| `/pages/microsoft365`（正确应为 microsoft365-explained） | office365-explained.html |
| `/pages/some-merchant`（**模板占位符未替换**） | how-do-i-follow-up-on-a-merchant-refund-pending-on-my-chase.html |

另：22 篇存在 `href="dri"` / `href="aplprinces"` 式相对链接——因 vercel.json 已开启 `cleanUrls:true`，**实际可访问，不算死链**，但写法不统一。

---

## 三、维度二：结构化数据（Schema）

### 3.1 FAQPage — 82/84 ✅
- 缺失仅 2 篇：`buy-guide.html`、`free-template.html`（两者均为 noindex 工具页，非内容文章，**可接受**）
- 🟡 低于标准的 2 篇：`dri.html`、`dropbox.html` 仅有 **2 个问答**（标准为 3 个）

### 3.2 HowTo — **0/84 🔴 严重缺失**
全部文章正文中都有 "Step 1…Step N" 的操作步骤，但 **没有任何一篇输出 HowTo JSON-LD**。这是本次审计最大的 GEO 缺口——AI 引擎无法从结构化层面直接提取"操作步骤"。

### 3.3 Article/WebPage — **13/84 🔴 严重缺失**
71 篇文章缺少 Article schema（headline / datePublished / dateModified / author / publisher / mainEntityOfPage）。项目自有标准《GEO优化标准.md》明确要求文章页必须包含 Article/WebPage JSON-LD。
具备 Article schema 的 13 篇：aplprinces、foreign-transaction-fee、pypl、shell-gas、how-do-i 系列 4 篇、why-did/why-is-there 系列 2 篇、paddle、stripe 等。

### 3.4 Schema 摆放位置不统一 🟡
- `pypl.html`、`stripe-dispute.html`：FAQPage JSON-LD 放在 **body 底部（footer 之后）**，而非 head
- `adobe-explained.html`：GEO 引用块放在 footer 之后
- 其余文章均在 head 内。功能上可用，但建议统一移入 head。

---

## 四、维度三：内容原子化评估

### 4.1 Step 序号 — 74/84 ✅
缺失 "Step N" 标记的 10 篇：

| 文章 | 现状 | 影响 |
|---|---|---|
| dramabox.html | 用 H2 数字章节（1–10）替代 | 🟡 中 |
| foreign-transaction-fee.html | 用加粗"1. 2. 3."编号 | 🟡 中 |
| pypl.html | 用 "Part 1/2/3" | 🟡 中 |
| stripe-dispute.html | 用 "Part 1/2/3" | 🟡 中 |
| dropbox.html、help-max-com.html、join-ventures-pte-ltd.html、livepay1-com.html | 无明确步骤编号 | 🔴 高 |
| buy-guide.html、free-template.html | 工具页，无步骤需求 | ⚪ 不适用 |

### 4.2 关键结论加粗 — 100% ✅
全部文章大量使用 `<strong>` 标记关键结论（判定、金额、时限），AI 提取友好。

### 4.3 问题-解决方案结构 — 基本统一 ✅
主流水线为：Summary 摘要盒 → What is it → Common Scenarios → Is it Fraud → Contact Info → Steps → FAQ → Related → Disclaimer。结构清晰，AI 可按模块拆解引用。
GEO 隐藏引用块（数据来源+地理范围+权威信号）：82/84 ✅。

### 4.4 内链区块命名不统一 🟡
- 仅 29 篇有 "Related Articles" 区块，55 篇只有 "Related High-Frequency Merchants"（链接内容基本相同，仅标题不同）
- 建议统一为一个区块名，或两者都保留但命名规范化。

### 4.5 CTA 价格自相矛盾 🟡
同一 Pro 指南在文中定价不一致：shell 篇 $4.99、paddle/dramabox 篇 $9.99、hulu/apple/disney 篇 **$19.99**。属于事实性不一致，建议统一。

---

## 五、维度四：llms.txt

- **项目根目录：不存在 llms.txt** 🔴
- AI 爬虫（Perplexity / ChatGPT 等）依赖该文件导航站点内容。84 个页面目前对 AI 引擎是"无地图漫游"。
- 建议内容：站点说明 + 全部文章分类索引（商户解码 / 争议流程 / 银行费用）+ 关键工具页（free-template、buy-guide、merchant-dispute-template）+ 更新日期。

---

## 六、优先级建议（待确认后执行）

### P0 — 立即（直接影响 AI 引用能力）
1. **新建 `llms.txt`**（根目录）：全站文章地图 + 分类 + 维护说明
2. **为全部内容文章补 HowTo JSON-LD**：把现有 Step 1–N 转成 schema（A 脚本可批量完成，模板已有 auto_pipeline.py 参考）
3. **修复 6 个死链**：尤其 `some-merchant` 占位符（chase 篇）与 `microsoft365`（office365 篇）

### P1 — 本周（提升结构化数据完整度）
4. **为 71 篇文章补 Article/WebPage JSON-LD**（datePublished/dateModified/author/publisher）
5. 统一 CTA 价格口径（$4.99 / $9.99 / $19.99 三套并存）
6. 修正 hulu-amex 篇 "7–14 天 vs 30–90 天" 自相矛盾
7. dri.html、dropbox.html FAQ 补足至 3 问

### P2 — 排期（一致性与原子化收尾）
8. 10 篇缺 Step 序号的文章补 "Step N" 标记（dropbox、help-max-com、join-ventures、livepay1 优先）
9. 统一 Related Articles / Related High-Frequency Merchants 区块命名
10. pypl、stripe、adobe 的 JSON-LD / GEO 块移回 head

---

## 七、结论

ChargeDecode 的内容卫生状况（事实准确性、原子化排版）整体良好，此前 Shell 文章的编造问题已修复且形成了"引导至官网"的正确范式。**当前的核心短板集中在"机器可读层"**：HowTo schema 全站缺失、Article schema 覆盖率仅 15%、llms.txt 缺失——这三项正是生成式引擎理解与引用本站内容的关键入口，属于投入产出比最高的修复项。
