import fs from "fs/promises";
import { CONFIG_DIR } from "./constant.js";
import path from "path"

export async function getSettingsFiles (){
     try {
        await fs.access(CONFIG_DIR)
     } catch (error) {
        await fs.mkdir(CONFIG_DIR ,{recursive:true})
     }

     const settingFilesPath = path.join(CONFIG_DIR , "settings.json")

     try {
        await fs.access(settingFilesPath)
        const content = await fs.readFile(settingFilesPath , "utf-8")
        return JSON.parse(content)
     } catch (error) {
        await fs.writeFile(settingFilesPath ,JSON.stringify({}))
        return {}
     }
} 


export async function saveApiKey (apiKey){
       const settingsFilePath = path.join(CONFIG_DIR , "settings.json")

       const settingsContent = await getSettingsFiles()

       await fs.writeFile(settingsFilePath , JSON.stringify({
        ...settingsContent,
        apiKey
       }))
} 


export async function getApiKey (){
    const settings = await getSettingsFiles()
    return settings.apiKey || null 
}