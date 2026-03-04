const mongoose = require('mongoose')


class DatabaseConfig {

    static async connect(){

        try{

            const mongodb = process.env.MongoDB_Url

            if (!mongodb) {
                throw new Error ('MongoDB connection URL is not defined in environment variables')
            }

            const options = {
                maxPoolSize  : 10, // Maintain up to 10 socket connections
                serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
                socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity

            }

            await mongoose.connect(mongodb,options)
            console.log("MongoDB is connected now !")
        
        } catch(error){
            console.warn(error.message)
            process.exit(1)

        }
    }

    static async disconnect(){
        try{

            await mongoose.disconnect()
            console.log("MongoDB is disconnected now !")
        }catch(error){

            console.warn(error.message)
            process.exit(1)
        }
    }
}

module.exports = DatabaseConfig
