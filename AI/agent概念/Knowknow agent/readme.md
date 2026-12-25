# 开发一个智能体

## 首先初始化
 1. pnpm add ai @ai-sdk/openai dotenv
    - ai：是一个VERCEL的AI sdk：没有它也能干活就用fetch发请求，有了它就不需要自己处理SSE流式解析，错误重试，请求格式等基本工作
    - @ai-sdk/openai ：是openai兼容模式的适配器
    - dotenv ：是一个环境变量解析工具（读取环境文件）

 2.  配置 tsconfig.json 
     

## 进程持久化
 1. readline：读取用户输入
 2. 消息历史：把之前的对话继续传给模型
 3. 