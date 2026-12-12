require("dotenv").config();

const bcrypt = require("bcrypt");
const demoDb = require("./config/demoDb");

async function createDemoUser(){

    try{

        const email="demo@startechmedia.co.ke";

        const [existing]=await demoDb.query(

            "SELECT id FROM users WHERE email=?",

            [email]

        );

        if(existing.length){

            console.log("Demo user already exists.");

            process.exit();

        }

        const password=await bcrypt.hash("demo123",10);

        await demoDb.query(

            `
            INSERT INTO users
            (
                full_name,
                email,
                phone,
                password,
                role,
                status
            )
            VALUES
            (?,?,?,?,?,?)
            `,

            [

                "Demo User",

                email,

                "0700000000",

                password,

                "OWNER",

                "ACTIVE"

            ]

        );

        console.log("Demo account created successfully.");

        process.exit();

    }catch(err){

        console.log(err);

        process.exit();

    }

}

createDemoUser();