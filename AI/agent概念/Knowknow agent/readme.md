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


## 总结
 1. 模型吊桶：streamtext+ model 
 2. 消息管理： message数组
 3. 交互循环： ask 递归 readline -》streamtext -》push（到message数组里面）-》realine的循环




 
# 从能聊天到能干活
 - 差一个循环 ：模型不只跑一次，而是跑一个循环，这个循环是先想，然后做，最后出结果
 - think -》act -》 observer





 ## 工具组成
  1. description 
  2. inputSchema
  3. execute 


  ## streamtext + whentop
   - 导致AIsdk，会自动创建一个循环，知道stopwhen条件不满足的时候停止，但是这个循环是英藏起来的，我们无法干预

   - 生产级别的agent都需要自己能控制循环，每次循环中间做一些其他的操作，比如：token追踪，超时处理，错误处理等


   ## 自己动手开发agentloop
    1. 定义了工具：（description + inputSchema + execute ）
    2. streamText 加了tools参数
    3. 用fullstream 替换了textstream ，处理工具调用和鸡国返回
    4. 加了个while 循环。每次循环处理个消息。

    # 给agent装 保险丝
     1. 死循环检测：
     2. Token预算
     3. api容错
  