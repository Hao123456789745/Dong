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
      - 通用重复：重复调用同一个工具参数相同结果也相同‘
      - pingpong循环：重复调用两个工具，结果一样参数也一样
      * 工具指纹：工具名+参数做一次确定新的json序列化，让后哈希加密，
      * 同样的输入＋同样的输出：就说明是没有进展
      * 滑动窗口：设置一个窗口，窗口大小为X个消息，如果窗口内有重复的消息，就说明是死循环了
      * 五次提醒模型，八次阻断工具调用，强制结束循环，10次强制结束循环
     2. Token预算
      - 模型的过度生成 
      - 用户直接方便查看

      * 输入＋输出等于总token数

     3. api容错
      - 做错武分类
      - 值得重试的错误就采用指数退避+随即抖动
      - 在每一次循环中都要检查模型返回的内容 如果存在错误信息就重试




# tools system
 1. ToolRegistry 打造一个工具注册表 （解耦工具的定义和调用）
 2. 打造真实工具
 3. 工具的并发问题：同时执行写入和读取操作，会导致数据不一致
    - 解决：打造一个读写锁，允许并发的工具就获得一个共享锁，不允许并发的工具比如写入工具：那就给他一个独占锁


## 打造的工具列表
 1. 读取文件 readFile
 2. 写入文件 writeFile
 3. 读取目录下的所有文件 readDir
 4. 精确替换 editFile
 5. 按模式找文件 glob
 6. 精准搜索内容  grep
 7. 命令执行工具 bash ( 最重要的工具)
 8. 抓取网页 fetchUrl 
 9. 搜索网网络 search（tavily 搜索引擎：内容提取很准确的操作）
 
    
 