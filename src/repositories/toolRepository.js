const BaseRepository = require('./baseRepository')
const Tool = require('../models/tool')


class ToolRepository extends BaseRepository {

    constructor(){
        super(Tool)
    }

   

    async findByName (name){
        return await Tool.findOne({name})
    }

    async findByCategory (category){
        return await Tool.findByCategory(category)
    }

    async findPopular (){
        return await Tool.findPopular()
    }

    async search (searchQuery){
        return await Tool.find({
            $or : [
                {name : {$regex : searchQuery , $options : "i"}},
                {descprition : {$regex : searchQuery , $options : "i"}},
                {tags : {$in : [ new RegExp(searchQuery)] , $options : "i"}},
                
            ]} , 
        
             { $sort : {createdAt : -1}}
        )
    }
}

module.exports = ToolRepository
