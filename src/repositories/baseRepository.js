class BaseRepository {
    constructor(model){
        this.model = model
    }

    async findAll ( filters = {} , options = {}){

        const  {sort,limit,skip,populate,select} = options

        let query = this.model.find(filters)

        if(sort) query = query.sort(sort)
        if(limit) query = query.limit(limit)
        if(skip) query = query.skip(skip)
        if(populate) query = query.populate(populate)
        if(select) query = query.select(select)


            return await query.exec()
    }

    
    async findById ( id , options = {}){

        const  {populate,select} = options

        let query = this.model.findById(id)

        if(populate) query = query.populate(populate)
        if(select) query = query.select(select)


            return await query.exec()
    }

    
    async findOne ( filters = {} , options = {}){

        const  {populate,select} = options

        let query = this.model.findOne(filters)

        if(populate) query = query.populate(populate)
        if(select) query = query.select(select)


            return await query.exec()
    }

    
    async create (data){

        const document = new this.model(data)
        return await document.save()
    }

     async UpdateById (id,updateData ,options = {}){

       const defaultOptions = {
        new : true,
        runValidator : true,
        ...options
       }

       return await this.model.findByIdAndUpdate(
        id ,
        {...updateData, updatedAt : new Date()} ,
        defaultOptions

       )
    }

    async DeleteById (id ){

        return await this.model.findByIdAndDelete(id)
    }


    async Count (filters = {}){

        return await this.model.countDocuments(filters)
    }

}   


module.exports = BaseRepository