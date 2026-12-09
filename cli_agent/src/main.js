import { getSettingsFiles , saveApiKey , getApiKey } from "./utils/files.utils.js";
import rl from "./utils/readline.js";

async function main (){
    const settings = await getSettingsFiles()
    if(!settings.apiKey){
       
        const apiKey = await rl.question("please enter you apikey: ")
        await saveApiKey(apiKey)
    }
    const apiKey = await getApiKey()

 
    console.log("api yhi h aapki dekhlo ek baar - ",apiKey)
     rl.close()
}


export default main