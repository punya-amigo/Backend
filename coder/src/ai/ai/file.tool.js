import {tool} from "langchain"
import * as z from "zod"

export const upsertFileTool= tool(
    async function ({
        files
    }){
   await Promise.all(files.map(async file=>{
    return await fs.writeFile(filePath,file.content)
   }))
   return"files created / updated successfully"
    },{
            name:"upsertFileTool",
            description:"create / update multiple files in the local system",
        schema:z.object({
            files:z.array(z.object({
                content:z.string().describe("content of the file"),
                path:z.string().describe("path of the file")
            }))
        })
    }
)