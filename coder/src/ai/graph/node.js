import {ChatGroq} from "@langchain/groq"
import { getApiKey } from "../../utils/file.utils.js"
import {AIMessage} from "langchain"
import {upsertFileTool} from "../ai/file.tool.js"

export async function LLMNode(state){

    const model = new ChatGroq({
        model:"openai/gpt-oss-120b",
        apiKey:(await getApiKey()).apiKey
    })
   
    const modelWithTools = model.bindTools([upsertFileTool]) 

    const stream = await modelWithTools.stream(state.messages)
    
    process.stdout.write("[ai]: ")

    let aiMessage = ""
    
    for await (const chunk of stream){
        process.stdout.write(chunk.text)
        console.log(chunk)
        aiMessage += chunk.text
    
    }
   
     process.stdout.write("\n")

     return{
        messages:[
            ...state.messages,
            new AIMessage(aiMessage)
        ]
     }

}