const express = require('express');
const pool = require('../Configs/db')

const router = express.Router();


//Get all student 
router.get('/', async (req,res)=>{
    try{
        // const {name , email , phone , age , gender} = req.body;
        const resuft = await pool.query("SELECT * FROM  students");
        res.status(200).json(resuft.rows);
    }catch(err){
        console.error(err);
        res.json({
            message : "servr is down"
        });
    }
});

//Get Id student 
router.get("/:id" , async (req,res) =>{
    try{
        const { id } = req.params;
        const resuft = await pool.query('SELECT * FROM students WHERE id = $1',[id]);

        if(resuft.rows.length === 0 ){
            return res.status(404).json({
                message : 'Student not found!'
            });
        }

        res.status(200).json(resuft.rows[0]);
    }catch(err){
        console.error(err);
        res.status(500).json({
            message : "Server is down!"
        });
    }
});


router.post('/', async (req,res)=>{
    try{
        const {id} = req.params;
        const {name , email , phone ,age ,gender} = req.body;
        
        const resuft = await pool.query("INSERT INTO students (name,email,phone,age,gender) VALUES($1,$2,$3,$4,$5) RETURNING * ",[name,email,phone,age,gender]);

        res.status(201).json({
            message : "Created a student "
        });
    }catch(err){
        console.error(err);
        res.status(500).json({
            message : " Server is down"
        });
    }
});

//get for name 
router.get('/name/:name', async (req, res) => {
    try {
        const { name } = req.params;

        const result = await pool.query(
            'SELECT * FROM students WHERE name ILIKE $1',
            [`%${name}%`]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Name of student not found!'
            });
        }

        res.status(200).json(result.rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'Server is down'
        });
    }
});
module.exports= router;

