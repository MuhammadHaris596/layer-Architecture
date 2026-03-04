const ToolRepository = require('../repositories/toolRepository')


class ToolService  {

    constructor(){
        this.ToolRepository = new ToolRepository()
    }


    /**
     * Create New Tool Data 
     * @param {*} toolData
     * @returns 
     */
    async createTool (toolData){
        try{

            const existingTool  =  await this.ToolRepository.findByName(toolData.name)

            if(existingTool) {
                throw new Error ('Tool with this name already exist.')
            }
                const savedTool = await this.ToolRepository.create(toolData)

                return savedTool
        
        }catch(error){
            throw new Error (`Failed to create new Tool , ${error.message}`)
            
        }
    }

    async createBulkTool(toolsData){

        const result = {
            created : [],
            failed : [],
            TotalTools : toolsData.length
        }

        for (const toolData of toolsData){
            try{

                await this.createTool(toolData)  
                
                result.created.push(toolData)
           
            }catch(error){
                 result.failed.push({
                    data : toolData,
                    error : error.message
                 })
                 throw new Error (`Failed to create new tool ${error.message}`)
            }
        }

        return result
    }

    async getAllTools(filters = {} , options = {}){
        try{

            const tools = await this.ToolRepository.findAll(filters,options)

            if(!tools) throw new Error ('Tools not found!')
                
             return tools

         
        }catch(error){
             throw new Error (`Failed to create new tool ${error.message}`)
        }
    }

    async getToolById(id){
        try {
            
            const tool = this.ToolRepository.findById(id)
            
            if(!tool)  throw new Error('Tool not found');

            return tool
        } catch (error) {
              throw new Error(`Failed to fetch tool: ${error.message}`);
        }
    }

    async updateTool(id,updateData){    

        try{

            const tool =  await this.ToolRepository.UpdateById(id,updateData) 

            if(!tool) throw new Error ('Tools not found!')
            
                return tool

        }catch(error){

            if(error.message.startsWith('Validation failed')){
                 throw new Error (`Validation failed ${error.message}!`)
            }

             throw new Error (`Failed to update tool :  ${error.message}!`)
        }
    }


    async deleteTool(id){

        try{

        const tool = await this.ToolRepository.DeleteById(id)

        if(!tool) throw new Error ('Id not found!')

            return tool
        
        }catch(error){

             throw new Error(`Failed to delete tool: ${error.message}`);
        }
        }

    
    async deleteBulkTool(ids){

        const result = {
            deleted : [],
            failed : [],
            TotalTools : toolsData.length
        }

        for (const id of ids){
            try{

                await this.deleteTool(id)  
                
                result.deleted.push(id)
           
            }catch(error){
                 result.failed.push({
                    id,
                    error : error.message
                 })
                 throw new Error (`Failed to create new tool ${error.message}`)
            }
        }

        return result
    }   


    async getToolsByCategory(category){
        try{

            const tool = await this.ToolRepository.findByCategory(category)
            return tool
        }catch(error){

             throw new Error(`Failed to fetch popular tools: ${error.message}`);
        }
    }

    async getPopularTools(){

        try{

            const tools = await this.ToolRepository.findPopular()
            return tools
        }
        catch(error){
             throw new Error(`Failed to fetch popular tools: ${error.message}`);
        }
    }


    async searchTools(searchQuery){
        
        try{

            const tools = await this.ToolRepository.search(searchQuery)
            return tools
        }catch(error){

              throw new Error(`Failed to search tools: ${error.message}`);
        }
    }

}

module.exports= ToolService