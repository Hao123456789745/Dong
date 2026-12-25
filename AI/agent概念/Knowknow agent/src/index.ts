import 'dotenv/config'
import { streamText ,type ModelMessage} from 'ai'
import {createOpenAI} from '@ai-sdk/openai'
import { createMockModel } from './mock-model.ts'
import  { createInterface } from 'readline'  

const qwen = createOpenAI({
    baseURL:'https://dashscope.aliyuncs.com/compatible-mode/v1',
    apiKey:process.env.DASHSCOPE_API_KEY,
})

const model = process.env.DASHSCOPE_API_KEY ? qwen.chat('qwen4-max') : createMockModel()
const rl = createInterface({
    input: process.stdin,//读取输入标准
    output: process.stdout,//输出到标准的输出
})

const messages:ModelMessage[] = []

function ask(){
    rl.question('\nYou:',async(input)=>{
        const trimmed=input.trim()
        if(!trimmed || trimmed==='exit'){
            rl.close()
            return
        }
        messages.push({role:'user',content:trimmed})
        const result = streamText({
            model: model as any,
            system:'你是Knowknow agent，一个专注于代码开发的AI助手。你说话简介直接，喜欢用代码实例来解决问题。如果用户的问题不够清析，你会反问，而不是瞎猜',
            messages,
        })
        process.stdout.write('assistant: ')
        let fullResponse = ''
        for await (const chunk of result.textStream) {
            fullResponse += chunk
            process.stdout.write(chunk)
        }
        // console.log()
        // messages.push({role:'assistant',content:fullResponse})
        ask()
    })
}
ask()
 
