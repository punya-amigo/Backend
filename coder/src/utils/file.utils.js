import fs from "fs/promises"
import { HOME_DIR,CONFIG_DIR } from "./constant.js"
import path from "path"
import axios from "axios"


/**
 * return the file content and if there is no file then make one file 
 */

export async function getSettingFiles(){
      try {
        await fs.access(CONFIG_DIR)
      } catch (err) {
        await fs.mkdir(CONFIG_DIR,{recursive:true})
      }

      const settingsFilePath = path.join(CONFIG_DIR,"settings.json")

      try {
        await fs.access(settingsFilePath)
        const content = await fs.readFile(settingsFilePath , "utf-8")
        return JSON.parse(content)
      } catch (err) {
        await fs.writeFile(settingsFilePath,JSON.stringify({}))
        return {}
      }
}

export async function saveApiKey(apiKey){
    const settingsFilePath = path.join(CONFIG_DIR,"settings.json")
    const settingsContent = await getSettingFiles()
    await fs.writeFile(settingsFilePath,JSON.stringify({
      ...settingsContent,
      apiKey
    }))
  }

  export async function getApiKey(){
    const settings = await getSettingFiles()
  const apiKey= settings.apiKey||null
  
   if(!apiKey){
    return{
    error: "ApiKey not found in settings file. Please set it using the CLI."
   }
  }

  try {
    const response = await axios.get("https://api.groq.com/openai/v1/models",{
      headers:{
        "Authorization":`Bearer ${apiKey}`} 
      })

      return {
        apiKey
      }
    
  } catch (err) {

   if (err.response && err.response.status === 401) {
    return {
      error: "Invalid API Key. Please check your API Key and try again."
    }
    
  }
  if (err.response && err.response.status === 403) {
    return {
      error: "Access denied. Please check your API Key and try again."}
  }
  }

}