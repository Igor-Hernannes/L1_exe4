const express = require("express");
const router = express.Router();
 
router.get("/", (req, res)=>{
    res.render("pages/index",{"retorno":null,"valores":{"nota":""}});
});
 
 
router.post("/media", (req, res)=>{
 
 
    let nota1 = Number(req.body.nota1);
    let nota2 = Number(req.body.nota2);
 
 
    var mediaA = (nota1 + nota2) / 2;
    if(mediaA > 9 && mediaA <= 10){
        var conceito = "Conceito A"
    }else if(mediaA > 7.5 && mediaA <= 9){
        var conceito = "Conceito B"
    }else if(mediaA > 6 && mediaA <= 7.5){
        var conceito = "Conceito C"
    }else if(mediaA > 4 && mediaA <= 6){
        var conceito = "Conceito D"
    }else if(mediaA > 0 && mediaA <= 4){
        var conceito = "Conceito E"
    }else{
        var conceito = "Valor inválido"
    }
 
 
    let objJson = {"conceito":conceito};
 
 
    res.render("pages/index",{"retorno":objJson,"valores":{"nota":req.body.nota}})
 
});
 
 
module.exports = router; 