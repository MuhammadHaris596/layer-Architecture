const config = require('./config')
const DatabaseConfig = require('./config/database')
const app = require('./app')



const startServer  = async () => {

    try{

        await DatabaseConfig.connect()

        app.listen(config.port , ()=> {
            console.log("server started !")
        })

    }catch(error){
            console.log("server not  started !" ,error.message)
            process.exit(1)


    }

}


startServer()
