# WLai

**把镜头讲清楚，不让模型猜。**

WLai 是一个本地优先的 AI 视频导演工作台。它把故事、分镜、视觉锚点、生成画布和时间线放在同一个上下文里，也可以让 Claude Code、Codex、Cursor 等 AI 助手通过 MCP 和 Skills 调用 WLai，把一句话推进成可编辑的初稿。最终画面和成片仍由你决定。

这个仓库提供**安装包下载**和**产品主页**。

- [WLai 官网](https://duanjuju.github.io/WLaiRelease/)
- [下载 v0.0.1-beta.2](https://duanjuju.github.io/WLaiRelease/#download) · [分享二维码卡片](https://duanjuju.github.io/WLaiRelease/assets/wlai-share-card.png)

## 下载

| 系统 | GitHub 源站 | 国内镜像 |
| --- | --- | --- |
| Windows x64 | [下载](https://github.com/duanjuju/WLaiRelease/releases/download/v0.0.1-beta.2/WLai-win-x64-v0.0.1-beta.2.exe) | [下载](https://ghproxy.net/https://github.com/duanjuju/WLaiRelease/releases/download/v0.0.1-beta.2/WLai-win-x64-v0.0.1-beta.2.exe) |
| macOS Apple Silicon（M 系列） | [下载](https://github.com/duanjuju/WLaiRelease/releases/download/v0.0.1-beta.2/WLai-mac-arm64-v0.0.1-beta.2.dmg) | [下载](https://ghproxy.net/https://github.com/duanjuju/WLaiRelease/releases/download/v0.0.1-beta.2/WLai-mac-arm64-v0.0.1-beta.2.dmg) |
| macOS Intel | [下载](https://github.com/duanjuju/WLaiRelease/releases/download/v0.0.1-beta.2/WLai-mac-x64-v0.0.1-beta.2.dmg) | [下载](https://ghproxy.net/https://github.com/duanjuju/WLaiRelease/releases/download/v0.0.1-beta.2/WLai-mac-x64-v0.0.1-beta.2.dmg) |

升级时请先退出 WLai，再下载对应系统的安装包并按提示安装。每个安装包的 SHA-256 校验值可在 [GitHub Release](https://github.com/duanjuju/WLaiRelease/releases/tag/v0.0.1-beta.2) 查看。

发布新版本时，更新 `index.html` 中的版本号、三个平台的实际文件名及 GitHub/CDN 下载链接，并同步本页；官网地址和二维码指向固定 Pages 主页，不随版本变化。国内镜像是第三方服务，不保证持续可用，失效时使用 GitHub 源站链接。

```bash
# macOS / Linux
shasum -a 256 WLai-mac-arm64-v0.0.1-beta.2.dmg
```

```powershell
# Windows
Get-FileHash .\WLai-win-x64-v0.0.1-beta.2.exe -Algorithm SHA256
```

将输出值与 GitHub Release 页面对应安装包的 SHA-256 摘要比较。

## 主要能力

- **上下文持续连接**：故事、角色、分镜和生成记录在一起，每一步都知道前面发生过什么。
- **先锁定世界**：先固定人物、场景、道具、构图和风格，后续镜头继承同一组视觉锚点，减少人物和空间漂移。
- **在画布上导演**：在全局序列里摆素材、写提示词、调用生成，参考、结果和下一镜头放在同一张画布上。
- **一句话推进初稿**：AI 助手通过 WLai MCP 调用 Skills，建立项目、生成分镜、连接参考并推进初稿。
- **本地优先**：项目与素材保存在你的电脑上，无需网站账户。

## 数据与隐私

WLai 不把项目素材上传到自己的服务器。使用在线模型生成时，相关内容会发送到你自己配置的模型服务，请按所选服务商的条款使用。

## 反馈

请在本仓库的 [Issues](https://github.com/duanjuju/WLaiRelease/issues) 提交问题，并写明系统版本、WLai 版本和复现步骤。不要在 Issue 中贴账号、API Key 或 Cookie。
