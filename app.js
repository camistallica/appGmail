const express = require('express');
const app = express();
const mysql = require('mysql2/promise');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const port = 3302;


const pool = mysql.createPool({
    host: '127.0.0.1',
    user:'root',
    password: 'aluno',
    database: 'senha',
    port: 3302
    });


    app.use(express.json());
    app.use(express.static(path.join(__dirname, 'public')));

    app.get('/',(req, res)=>{
        res.sendFile(path.join(__dirname,'public','index.html'));
    });

    const transporte = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.SENHA_APP,
        },
        tls:{
            rejectUnauthorized: false
        }
    });



app.listen(port, ()=>{
    console.log(`servidor rodando em http://localhost:${port}`);
});

