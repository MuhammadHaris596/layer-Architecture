const mongoose = require('mongoose')

const toolSchema = new mongoose.Schema({

    name : {
        type : String,
        required : true,
        trim : true,
        maxlength : [100 , "Tool name can't excced 100 characters"]
    },

    description : {
        type : String,
        required : true,
        trim : true,
        maxlength : [500 , "Descprition name can't excced 100 characters"]
    },

    category : {
        type : String,
        required : [true,"Tool category is required"],
        trim : true,
        enum : { values : ['IDE',"API_TOOL","VERSION_CONTROL",'DATABASE','DESIGN',
                'PRODUCTIVITY','OTHER'] , message : 'Invalid Category'}
    },

    url : {
        type : String,
        required : [true,"Tool url is required"],
        validate : {
            validator : function(url){
              return /^https?:\/\/.+\..+/.test(url)
            },
            message : "Please provide a  valid URL"
        }
    },

    isPopular: {
       type: Boolean,
       default : false
    },

    tags : [{
        type : String,
        trim : true
    }],

    createdAt : {
        type : Date,
        default : Date.now()
    },

     updatedAt : {
        type : Date,
        default : Date.now()
    }

   

}, {timestamps : true , versionKey : false})


toolSchema.index({category : 1 , isPopular : -1})
toolSchema.index({name : 1})


toolSchema.statics.findPopular = function (){

    return this.find({isPopular : true}).sort({createdAt : -1})
}

toolSchema.statics.findByCategory = function (category) {
    return this.find({ category }).sort({ name: 1 })
}


const Tool = mongoose.model("Tool",toolSchema)

module.exports = Tool
