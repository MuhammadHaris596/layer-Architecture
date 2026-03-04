
const express =  require('express')
const router = express.Router()

const toolbarRoutes = require('./toolbox.routes')

router.use('/tools',toolbarRoutes)

module.exports = router
