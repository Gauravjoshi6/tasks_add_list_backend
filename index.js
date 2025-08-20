const express = require('express'); 
const app = express();
const path = require('path');
const fs = require('fs');
// 

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, 'public')));
app.set("views", path.join(__dirname, "views")); 


app.get('/', function(req,res){
    fs.readdir(`./files`, function(err, files){
    console.log(files);
    res.render('index', {files: files});
    })
})




app.get('/file/:filename' , function(req,res){
    fs.readFile(`./files/${req.params.filename}`,"utf-8" , function(err, filedata){
        res.render('show', {filename: req.params.filename, filedata: filedata})
        console.log(filedata)
    })
})

app.post('/create', function(req,res){
    fs.writeFile(`./files/${req.body.title.split(' ').join(' ')}.txt` , req.body.detail , function(err){
        res.redirect('/')
    })
})
app.listen(3000, function(req, res){
    console.log('Server is running on port 3000');
})