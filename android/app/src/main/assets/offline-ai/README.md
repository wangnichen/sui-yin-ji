# offline-ai 资产说明

端侧离线 AI 的运行时与小体积模型随仓库分发；LLM 主权重因体积过大（约 470MB）不入库，需按下述步骤手动放置。

## 随仓库分发（无需操作）

| 路径 | 说明 |
| --- | --- |
| `llm/wasm/wllama.wasm` | wllama 运行时（llama.cpp 的 WASM 移植） |
| `ocr/models/PP-OCRv6_tiny_det.tar` | PaddleOCR PP-OCRv6 tiny 检测模型 |
| `ocr/models/PP-OCRv6_tiny_rec.tar` | PaddleOCR PP-OCRv6 tiny 识别模型 |
| `ocr/ort/ort-wasm-simd-threaded.jsep.mjs/.wasm` | ONNX Runtime Web（SIMD / 多线程 / JSEP） |
| `offline-ai.mjs` | 端侧 AI 编排层（模型加载 / 推理调度 / OCR 管线） |

## 需手动放置：`llm/model.gguf`

1. 下载 **Qwen3.5-0.8B-IQ4_XS.gguf**（Unsloth 量化）：
   - HuggingFace：`https://huggingface.co/unsloth/Qwen3.5-0.8B-GGUF/resolve/main/Qwen3.5-0.8B-IQ4_XS.gguf`
   - 镜像：`https://hf-mirror.com/unsloth/Qwen3.5-0.8B-GGUF/resolve/main/Qwen3.5-0.8B-IQ4_XS.gguf`
   - ModelScope 搜索 `Qwen3.5-0.8B-GGUF`
2. 下载后放置为 `android/app/src/main/assets/offline-ai/llm/model.gguf`；
3. 校验：文件大小 `492605696` 字节（约 470MB），SHA-256 为
   `619917ae92f61eb6515a7070e944a0a7c2b198a2cf6536386f475485188a36ff`；同时与 [MainActivity.java](../../java/com/xiaozhangben/app/MainActivity.java)
   的 `MODEL_ASSET_SIZE` 常量一致；
4. 重新执行 `./build_apk.sh`，模型会随 APK 打包，首次启动由 Native 释放到应用私有目录。

> 模型架构为 `qwen35`，wllama 运行时已内置 `qwen35.cpp` 支持；调用时需传 `chat_template_kwargs:{enable_thinking:false}` 关闭思考模式（否则会先输出很长的 reasoning 内容）。

> 说明：模型不随仓库分发是出于仓库体积与分发许可考虑；本应用所有推理均在端侧完成，无任何网络请求。
