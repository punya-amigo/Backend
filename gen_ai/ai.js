import {ChatGroq} from "@langchain/groq"
import dotenv from "dotenv"
import rl from "readline/promises"

dotenv.config()

const readline = rl.createInterface({
    input:process.stdin,
    output:process.stdout
})


const model = new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY,
})

let messages = []
while(true){

    const userInput = await readline.question("please enter your input: ")
    messages.push({
        role:"user",
        content:userInput
    })
    let aiMessage=""
    const stream = await model.stream(messages)

    for await (const chunk of stream){
        aiMessage+=chunk.content
        process.stdout.write(chunk.content)
    }

    aiMessage.push({
        role:"assistant",
        content:aiMessage
    })

    process.stdout.write("\n")

}

