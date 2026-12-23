import {ChatGroq} from "@langchain/groq"
import dotenv from "dotenv "
import rl from "readline/promises"

dotenv.config()

const readline = new rl.createInterface({
    output:process.stdout,
    input:process.stdin
})

const model = new ChatGroq({
    model:"meta-llama/llama-4-maverick-17b-128e-instruct",
    apikey:process.env.GROQ_API_KEY
})

let messages = []

while(true){
    const userInput =await readline.question("please enter your prasannnn :")
    messages.push({
        role:"user",
        content:userInput
    })    

    let aiMessage = ""
    const stream = await model.stream(messages)

    for (const chunk of stream){
        aiMessage+=chunk.content
        process.stdout.write(chunk.content)
    }

    messages.push({
        role:"assistant",
        content:aiMessage
    })

    process.stdout.write("\n")
}