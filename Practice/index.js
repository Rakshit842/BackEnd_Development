// import dotenv from 'dotenv'
// import express from 'express'


// dotenv.config()

// const app = express()
// const port = 3000

// app.get('/',(req,res)=>{
//     res.send('hello world')
// })

// app.get('/twitter',(req,res)=>{
//     res.send('hello')
// })

// app.get('/login',(req,res)=>{
//     res.send('<h1>Please login at chai aur code<h1>')
// })

// app.get('/youtube',(req,res)=>{
//     res.send("<h2>Chai piyo<h2>")
// })

// app.listen(process.env.PORT,()=>{
//     console.log("Server has started on port", port)
// })



// // process.argv code 
// const num1 = Number(process.argv[2]);
// const num2 = Number(process.argv[3]);

// console.log("Sum", num1 + num2)


// import {EventEmitter} from 'node:events';
// const emitter = new EventEmitter();

// emitter.on('greet', (name) => {
//     console.log("Hello " + name);
// })

// emitter.emit('greet', 'rakshit')


// const fs = require('fs/promises');

// async function readFile(){
//     try {
//         const data = await fs.readFile('test.txt', 'utf-8');
//         console.log(data);
//     } catch (error) {
//         console.log(error.message);
//     }
// }
// readFile()

// import express from 'express';

// const app = express();

// const students = [
//     {id:1, name: "aman", course: "BCA"},
//     {id:2, name: "aryan", course: "BCA"},
//     {id:3, name: "ankit", course: "BCA"}
// ]

// app.get('/students', (req, res) => {
//     res.status(200).json(students)
// })

// app.listen(3000, ()=>{
//     console.log("server running at port 3000")
// })

import fs from 'fs';

// Create and write file
fs.writeFile("students.txt", "Rahul - BCA\n", (err) => {

    if (err) throw err;

    console.log("File created and written");

    // Append content
    fs.appendFile("students.txt", "Aman - BCA\n", (err) => {

        if (err) throw err;

        console.log("Content appended");

        // Read file
        fs.readFile("students.txt", "utf8", (err, data) => {

            if (err) throw err;

            console.log("File Content:");
            console.log(data);

            // Delete file
            fs.unlink("students.txt", (err) => {

                if (err) throw err;

                console.log("File deleted");
            });
        });
    });
});