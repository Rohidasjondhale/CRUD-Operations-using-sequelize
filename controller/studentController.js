const db = require('../utils/db-connection');
const Student = require('../models/students');
// const { log } = require('console');


const addEntries =async (req, res) => {
try {
    const { name, email } = req.body;
    const student = await Student.create({
        email: email,   
        name: name
    });
  res.status(201).send(`User with name : ${name} is created successfully`);
} catch (error) {
    res.status(500).send('Unable to make an entry ');
}

};


const getAllStudents = (req, res) => {
    const query = "SELECT * FROM students";

    db.execute(query, (err, rows) => {
        if (err) return res.status(500).send(err.message);

        res.json(rows);
    });
};


const getStudentById = (req, res) => {
    const { id } = req.params;
    const query = "SELECT * FROM students WHERE id = ?";

    db.execute(query, [id], (err, rows) => {
        if (err) return res.status(500).send(err.message);
        if (rows.length === 0) return res.status(404).send("Student not found");

        res.json(rows[0]);
    });
};


const updateEntries = async(req, res) => {
   try {
         const { id } = req.params;
        const { name, email, age } = req.body;

        const student = await Student.findByPk(id);
        if (!student) {
            res.status(404).send("User is not found");
        }
        student.name = name;
        await student.save();
        res.status(200).send("User has been updated");
    } catch (error) {
        res.status(500).send("User cannot be updated");
    }
   
};


const deleteEntries = async(req, res) => {
    try {
            const { id } = req.params;
            const student = await Student.destroy   ({
                where: {
                     id: id 
                    }``
            });
            if (!student) {
                res.status(404).send("User is not found");
            }
            res.status(200).send("User has been deleted");

    } catch (error) {
        console.log(error);
        res.status(500).send('Error encountered while deleting the user');
        
    }

};

module.exports = {
    addEntries,
    getAllStudents,
    getStudentById,
    updateEntries,
    deleteEntries
};
