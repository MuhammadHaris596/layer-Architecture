require('dotenv').config()


const config = {

    port : process.env.Port || 5000 ,

    mongodb : {
        url : process.env.MongoDB_Url ,
    },


    api : {
        prefix : "/api",
        version : "v1"
    },


    cors  : {
        origin : process.env.cors_origin || "*",
        credentials : true,
        methods : ["GET","PUT","PATCH","POST","DELETE"]
    } 

}

module.exports = config
