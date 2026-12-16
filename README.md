# Thor AI

Thor AI 的第一阶段：蓝白风格 PWA 外壳，可通过 GitHub Pages 发布，并缓存应用界面以支持离线打开。

## 重要说明

- 当前版本**不是完整 AI**：它有聊天界面和本地聊天记录，但尚未集成真正的本地语言模型推理引擎。
- 不会调用远程 AI API，也不会把聊天内容发送到服务器。
- PWA 外壳首次打开需要联网加载；Service Worker 缓存成功后可离线重新打开。
- 模型文件需要另行下载并存储在设备本地；iPhone Safari 的内存、存储配额和后台回收会影响可用性。
- 不需要 Apple ID、Apple Developer 账户、证书、描述文件或签名。

## 发布到 GitHub Pages

1. 在 GitHub 创建一个空仓库，例如 `thor-ai`。
2. 上传本项目所有文件，保持 `.github/workflows/pages.yml` 路径不变。
3. 打开仓库 Settings -> Pages，将 Build and deployment 的 Source 设为 GitHub Actions。
4. 推送到 `main` 分支后，等待 Actions 工作流完成。
5. 打开 Actions 输出的 Pages 地址。

## 添加到 iPhone 12 主屏幕

1. 用 Safari 打开 GitHub Pages 地址。
2. 点击分享按钮。
3. 选择“添加到主屏幕”。
4. 保持“作为网页 App 打开”开启，然后添加。

## 下一阶段：接入本地模型

需要先做 iOS 26 Safari 运行时兼容性验证，再选择 WebAssembly/WebGPU 推理方案和小型量化模型。不要在没有测试的情况下假设 Qwen3-0.6B GGUF 可直接被 Safari 加载。iPhone 12 的内存较紧张，应先用更小模型和短上下文验证稳定性。
