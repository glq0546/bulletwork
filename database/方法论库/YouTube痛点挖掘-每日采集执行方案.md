# YouTube痛点挖掘 · 每日采集执行方案

**制定日期**：2026-06-25
**最后更新**：2026-06-25
**用途**：定义每天从YouTube采集视频数据的标准化操作流程
**关联文件**：`方法论库/YouTube痛点挖掘-30天搜索词循环表.md`


## 一、执行流程（每日5步）

### 第1步：清空当天ID列表

```cmd
cd C:\Users\Administrator\Desktop\bulletwork-repo
echo. > C:\Users\Administrator\Desktop\今日视频ID.txt
```

### 第2步：执行5个搜索词（追加）

从30天循环表中取当天对应的5个搜索词，逐个执行：

```cmd
yt-dlp "ytsearch200:搜索词1" --print "%(id)s" --no-download >  C:\Users\Administrator\Desktop\今日视频ID.txt
yt-dlp "ytsearch200:搜索词2" --print "%(id)s" --no-download >> C:\Users\Administrator\Desktop\今日视频ID.txt
yt-dlp "ytsearch200:搜索词3" --print "%(id)s" --no-download >> C:\Users\Administrator\Desktop\今日视频ID.txt
yt-dlp "ytsearch200:搜索词4" --print "%(id)s" --no-download >> C:\Users\Administrator\Desktop\今日视频ID.txt
yt-dlp "ytsearch200:搜索词5" --print "%(id)s" --no-download >> C:\Users\Administrator\Desktop\今日视频ID.txt
```

> 注意：第一个搜索词用 `>`（覆盖），后面4个用 `>>`（追加）。

### 第3步：去重

```cmd
sort C:\Users\Administrator\Desktop\今日视频ID.txt | uniq > C:\Users\Administrator\Desktop\今日视频ID_去重.txt
```

### 第4步：获取完整元数据

```cmd
yt-dlp --print "%(id)s|%(title)s|%(duration)s|%(upload_date)s|%(channel)s|%(channel_follower_count)s|%(view_count)s|%(comment_count)s" --no-download --batch-file C:\Users\Administrator\Desktop\今日视频ID_去重.txt >> C:\Users\Administrator\Desktop\每日采集_全部数据.txt
```

### 第5步：交付克劳扣得筛选

将 `每日采集_全部数据.txt` 发给克劳扣得，附上筛选指令：

```text
请读取桌面文件 C:\Users\Administrator\Desktop\每日采集_全部数据.txt。

格式说明：每一行是 视频ID|标题|时长(秒)|上传日期(YYYYMMDD)|频道|订阅量|播放量|评论数

筛选标准：
1. 时长：600 - 1800秒
2. 订阅量：10,000 - 100,000
3. 互动率：评论数 / 播放量 > 0.3%
4. 上传日期：>= 2025-01-01
5. 同一博主最多保留3个
6. 主题相关：工具替代/成本抱怨/工作流卡点

输出：将符合条件的视频URL写入桌面 视频链接列表_今日筛选.txt
```


## 二、后续步骤

**提取评论**：把筛选出的视频追加到 `视频链接列表.txt`，运行：

```cmd
python C:\Users\Administrator\Desktop\bulletwork-repo\video_extract.py
```

**痛点聚类**：提取完成后，将评论文件发给克劳扣得，使用痛点聚类Prompt进行分析。


## 三、存储结构

| 文件 | 路径 | 说明 |
|------|------|------|
| 今日视频ID.txt | 桌面 | 当天采集的原始ID（临时） |
| 今日视频ID_去重.txt | 桌面 | 去重后的ID（临时） |
| 每日采集_全部数据.txt | 桌面 | 累积全部元数据（永久） |
| 视频链接列表_今日筛选.txt | 桌面 | 当天筛选结果（临时） |
| 视频链接列表.txt | 桌面 | 累积待提取视频列表 |


## 四、筛选标准参考值

| 标准 | 当前值 | 可调整范围 | 说明 |
|------|--------|-----------|------|
| 时长 | 600-1800秒 | 300-3600秒 | 太短无内容，太长难消化 |
| 订阅量 | 10,000-100,000 | 5,000-200,000 | 中腰部博主，评论真实 |
| 互动率 | >0.3% | 0.1%-1.0% | 评论区活跃度 |
| 上传日期 | >=2025-01-01 | >=2024-01-01 | 确保内容时效性 |
| 同博主 | ≤3个 | 1-5个 | 避免单一博主过重 |


## 五、时间预估

| 步骤 | 预估耗时 | 说明 |
|------|---------|------|
| 第1步 | 1分钟 | 清空文件 |
| 第2步 | 5-15分钟 | 5个搜索词，每个1-3分钟 |
| 第3步 | 1分钟 | 去重 |
| 第4步 | 2-5分钟 | 获取元数据 |
| 第5步 | 1分钟 | 交付克劳扣得 |
| 合计 | 10-25分钟 | 每日操作 |


**关联文件**：`方法论库/YouTube痛点挖掘-30天搜索词循环表.md`
