import {ChatGroq} from "@langchain/groq"
import dotenv from "dotenv"
import rl from "readline/promises"

const readline = rl.createInterface({
    input :process.stdin,
    output: process.stdout
})

dotenv.config()


const model = new ChatGroq({
    model:"openai/gpt-oss-120b",
    apikey:process.env.GROQ_API_KEY     
})


while(true){
    const userInput = readline.question("enter your question: ")

    const stream = model.stream([
        {
            role:"user",
            content:userInput
        }
    ])

    for (const chunk of stream){
        process.stdout.write(chunk.content)
    }

    process.stdout.write("\n")
}

