# 网页实验室

[打开实验室](https://curforever.github.io/web-lab/) · [稳步学习](https://curforever.github.io/web-lab/steady-study/) · [周末探索](https://curforever.github.io/weekend-explorer/)

这里收集能在浏览器里直接体验的小工具。首页可跳转到周末探索，旅行作品在 [独立仓库](https://github.com/curforever/weekend-explorer) 维护。

## 稳步学习

一份按周练习的入门学习站。可以从 12 周课程开始，写周记、做小测、制作观察卡，再到模拟实战台记录假设。首次打开时进度为空，模拟账户使用 100,000 个虚拟资金单位。

练习和收益路径都是示例，仅供学习使用。页面不提供交易功能，未连接账户或实时行情。请勿填写真实资产、账号或身份信息。

## 换浏览器

1. 保存正在编辑的内容。在「隐私与本地设置」中选择「备份与恢复 → 导出备份」。
2. 备份含课程、周记、测验、速记、实战台笔记和模拟账户日志。金额设置与资金边界说明仅留在原浏览器。
3. 在新设备打开同一作品，选择「导入预览」。文件按作品和版本校验，大小不超过 8 MB。完成项合并，笔记、答案和模拟记录有冲突时逐项选择保留本机或使用文件。模拟账户按整组保留，避免将两套账目混在一起。
4. 确认后选中的内容会被替换，页面自动刷新。程序会先保存一份本机还原副本，空间不足时取消写入。如需撤销，请在下次导入前选择「恢复副本」。

浏览器存储只适用于当前设备和当前网站来源。清除站点数据会删除本机副本。导出的 JSON 是明文，请妥善保管。同一来源上的脚本也可以读取浏览器存储。

## 本地运行与核对

进入仓库根目录运行 `python -m http.server 8080 --bind 127.0.0.1`，访问 [本机页面](http://127.0.0.1:8080/)。要在本地跨站预览，可在同一父目录下并排放置 `web-lab` 和 `weekend-explorer` 两个仓库，在父目录启动服务。运行 `node tests/check.mjs` 核对课程、示例状态、站内资源与导航。

## 许可与来源

本人有权授权的原创代码按 [MIT](LICENSE) 许可。标题插画为页面内嵌 SVG，字体使用设备字体。插画、文案、课程内容、示例数据和第三方内容不在代码许可范围内。旅行作品的图片和出处见 [周末探索的素材说明](https://github.com/curforever/weekend-explorer/blob/main/SOURCES.md)。

## English

[Web Lab](https://curforever.github.io/web-lab/) is a collection of small browser apps in Chinese. [Steady Study](https://curforever.github.io/web-lab/steady-study/) offers twelve weeks of exercises and a fictional practice account. Saved work stays in the browser and can be exported as JSON. [Weekend Explorer](https://curforever.github.io/weekend-explorer/) lives in its own repository. The MIT license covers eligible original code only.
