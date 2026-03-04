const express =  require('express')
const ToolController = require('../controller/tool.controller')
const router = express.Router()


const toolController = new ToolController()

//get all tools on / route
router.get('/', toolController.getAllTools)

//get pouplar tools 
router.get('/popular', toolController.getPopularTools)

//get  tools by category 
router.get('/category/:category', toolController.getToolsByCategory)

//get  tool by Id 
router.get('/:id', toolController.getToolById)

//create tool 
router.post('/create', toolController.createTool)

//create bulk tools 
router.post('/create/bulk', toolController.createBulkTools)

// delete tool  by Id
router.delete('/delete/:id', toolController.deleteTool)

//delete bulk tools 
router.delete('/delete/bulk', toolController.deleteBulkTools)


// update tool  by Id
router.put('/update', toolController.updateTool)


module.exports = router