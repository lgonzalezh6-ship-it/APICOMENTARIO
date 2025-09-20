// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Comentario = db.comentario;
const Op = db.Sequelize.Op;

// Create and Save a new Client
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el nombre, de lo contrario returna error
    if (!req.body.userName) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }
    

    // Create a Client, definiendo una variable con la estructura del reques para luego solo ser enviada como parametro mas adelante. 
    const comentario = {
        userName: req.body.userName,
        comentario: req.body.comentario,
        fechaComentario: req.body.fechaComentario, 
        
    };

    // Save a new Client into the database
    Comentario.create(comentario)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Coments."
            });
        });
};

// Retrieve all Client from the database.
exports.findAll = (req, res) => {
    const userName = req.query.userName;
    var condition = userName ? { nombre: { [Op.iLike]: `%${userName}%` } } : null;

    Comentario.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving coments."
            });
        });
};