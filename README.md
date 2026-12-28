# 康复病程助手 · Rehab Notes

康复病程助手是一款面向康复科医生的 Windows 离线病历书写工具。查房后，医生可以把当天的观察整理成病程记录草稿，对照历次康复评定量表，核实变化后再保存。首程、每日病程和出院小结可以一起导出为 Word 文档。

*Rehab Notes is an offline Windows app for rehabilitation physicians. Draft progress notes from ward rounds, compare assessments over time and export clinical notes to Word.*

**[观看操作演示 · 2 分 36 秒](https://liuyilab.github.io/rehab-notes/)**　·　[下载 Windows 版 v5.5.7](https://github.com/LiuyiLab/rehab-notes/releases/download/v5.5.7/RehabNotes-Archive-Universal-v5.5.7-Setup.exe)　·　[版本说明与校验](https://github.com/LiuyiLab/rehab-notes/releases/tag/v5.5.7)

**同行个人及公立医院科室内部使用免费，商用须事先取得作者本人的书面授权。** [使用许可](#使用许可) · [反馈问题](https://github.com/LiuyiLab/rehab-notes/issues/new?template=feedback.yml) · [参与共建](https://github.com/LiuyiLab/rehab-notes/issues/new?template=contribute.yml)

[![康复病程助手 v5.5.5 实操，点击播放](docs/media/cover.jpg)](https://liuyilab.github.io/rehab-notes/#demo)

演示使用 v5.5.5 的虚构病例，覆盖 11 个功能页，可按章节选看。[跟着 18 床练习查房和出院归档](https://liuyilab.github.io/rehab-notes/#screens) · [下载中文字幕](https://liuyilab.github.io/rehab-notes/media/RehabNotes.zh-Hans.srt?v=555tour1)

## v5.5.7 更新

- **工伤治疗清单**　从治疗单提取项目时，带分组标记的项目也会纳入核对。仍跳过标有「拟·」「仅计划」或仅供临床参考的条目。实做次数需要另行核实。
- **工伤五单打印与导出**　复制、打印和导出的单据标题移除「草稿」字样。调整 A4 打印留白，打印前请核对项目、日期和签名。
- **档案通用版标识**　桌面快捷方式和 Windows 应用列表显示「康复病程助手（档案通用版）」。安装目录和档案存储位置沿用上一版。

升级前，请先导出档案备份并验证能否恢复。 [下载本版源码 ZIP](https://github.com/LiuyiLab/rehab-notes/archive/refs/tags/v5.5.7.zip) · [查看历史版本](https://github.com/LiuyiLab/rehab-notes/releases)

## 用示范病例试写一条病程

1. 打开「示范库」，选择脑卒中恢复期的 18 床患者，核对模拟档案。
2. 进入「每日病程」。在「本次查房」输入“床椅转移仍需一人协助。今日左上肢近端肌力3级，左下肢肌力4级。”点击「整理并生成」。
3. 在「对照与复核」查看左下肢肌力从 3+ 级到 4 级所对应的记录和日期。人工核实并修改草稿后再保存。
4. 重新打开，进入「连续」并选择「倒序」。确认刚保存的内容在第一条。

在「连续」中点击「导出 Word」可得到 .doc 文件。需要包含首程、每日病程和已归档出院小结的标准 .docx 文件，请在「患者管理」点击「导出完整 .docx」。

| 患者档案 | 书写草稿 |
|---|---|
| [![18 床模拟档案](docs/media/overview.png)](docs/media/overview.png) | [![查房记录与草稿](docs/media/draft.png)](docs/media/draft.png) |
| **对照与复核** | **连续阅读** |
| [![按日期对照肌力](docs/media/review.png)](docs/media/review.png) | [![按倒序核对已保存的病程](docs/media/desc.png)](docs/media/desc.png) |

## 安装和数据

建议使用 Windows 10/11 和新版 Microsoft Edge 或 Google Chrome。安装包未进行代码签名。请从本仓库的 Releases 下载，核对 SHA-256，并遵循单位的软件安装规定。

安装包附带 BGE 本地检索模型。启动器用 Edge 或 Chrome 的独立应用窗口打开本机 HTML，程序目录为 `%LOCALAPPDATA%\Programs\RehabNotes`，独立浏览器资料目录为 `%LOCALAPPDATA%\RehabNotesData`。卸载会保留后者。换电脑、换浏览器、清理资料或升级前请先备份并验证恢复。请勿将备份、病历或私密信息上传到 GitHub。

[单文件源码](app/康复病程助手.html) 可下载到固定目录并用浏览器直接打开，使用该浏览器的本地存储。缺少模型资源时可用普通检索。发布页提供演示、下载与协作入口，不收集病历。

## 构建 Windows 版

从相同版本的安装包用 7-Zip 解出 `assets` 目录放至 `app/assets`，内含 31 个模型分片和一个索引。准备 Python 3 和 Unicode NSIS 3，确保 makensis 可用，执行 `python windows/build.py`。脚本会验证模型和索引摘要，再生成启动器与安装程序。程序源码、打包脚本和模型许可分别见 [app](app)、[windows](windows) 和 [LICENSE-BGE.txt](LICENSE-BGE.txt)。

## 使用范围

公开版移除了机构标识、院内历史分组及运营统计，部分依赖本地参数的试算不提供。示范资料均为虚构。草稿、质控和评定提示须由医生核实，不能直接作为诊疗或收费依据。使用真实数据前请完成所在机构的数据安全、临床与信息系统验收。

## 使用许可

**医疗卫生同行个人日常工作免费，公立医院科室内部使用免费，均无需单独申请。** 正常收取诊疗费、医保结算或同行领取工作报酬，不影响上述免费使用。公立医院可以由本院信息部门为多个科室统一安装、维护和修改。

收费部署、付费定制或运维、商业 HIS 集成、转售及其他商业使用，均须事先取得作者 LiuyiLab 本人的明确书面授权。向公立医院提供商业服务的厂商也须单独取得授权。发送洽询不代表获得授权。

[阅读使用许可 1.1](https://github.com/LiuyiLab/rehab-notes/blob/main/LICENSE) · [许可文本](https://liuyilab.github.io/rehab-notes/license-1.1.txt) · [商业授权洽询](https://github.com/LiuyiLab/rehab-notes/issues/new?template=commercial.yml)

v5.5.7 的 [ZIP 源码包](https://github.com/LiuyiLab/rehab-notes/archive/refs/tags/v5.5.7.zip) 和 [TAR.GZ 源码包](https://github.com/LiuyiLab/rehab-notes/archive/refs/tags/v5.5.7.tar.gz) 根目录的 `LICENSE`、Windows 安装向导及安装目录中的 `LICENSE.txt` 均采用 1.1 版协议。此前下载的旧包也可按 1.1 版使用，无需重装。

## 邀请同行共建

欢迎医生、治疗师、护士和开发者一起完善这款工具。不用写代码，一条具体的反馈也很有帮助。

- [反馈问题或建议](https://github.com/LiuyiLab/rehab-notes/issues/new?template=feedback.yml)　告诉我们在哪一步遇到了什么问题，或者希望怎样改。
- [参与同行共建](https://github.com/LiuyiLab/rehab-notes/issues/new?template=contribute.yml)　一起打磨专科模板、核对评定、试用新流程、补充文档或参与开发。
- [查看共建指南](https://github.com/LiuyiLab/rehab-notes/blob/main/CONTRIBUTING.md) · [浏览已有讨论](https://github.com/LiuyiLab/rehab-notes/issues)

**GitHub 讨论公开可见。** 请只使用虚构示例，不要上传病历、患者截图、备份、日志、联系方式或院内资料。

BGE 模型适用[独立许可](LICENSE-BGE.txt)。
