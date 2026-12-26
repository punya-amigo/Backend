import initGraph from "./ai/graph/graph.js";
import { getApiKey, getSettingFiles, saveApiKey } from "./utils/file.utils.js";
import rl from "./utils/readline.js";

async function main(){
    const settings = await getSettingFiles()
    if(!settings.apiKey){
        const apiKey = await rl.question("Enter your OpenAI API Key: ")
        await saveApiKey(apiKey)
    }

    const response= await getApiKey()

    if(response.error){
        console.error("invalid api key h ye")
        const apiKey = await rl.question("Enter your OpenAI API Key: ")
        await saveApiKey(apiKey)
        
        return main()
    }

    const apiKey = response.apiKey

    await initGraph()

    rl.close()
}

export default main