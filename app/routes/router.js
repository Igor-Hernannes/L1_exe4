const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

router.get("/", (req, res) => {
    res.render("pages/index", {
        erros: null,
        retorno: null,
        valores: {
            nota1: "",
            nota2: ""
        }
    });
});

router.post(
    "/media",
    [
        body("nota1")
            .notEmpty().withMessage("A nota 1 é obrigatória.")
            .isFloat({ min: 0, max: 10 }).withMessage("A nota 1 deve estar entre 0 e 10."),

        body("nota2")
            .notEmpty().withMessage("A nota 2 é obrigatória.")
            .isFloat({ min: 0, max: 10 }).withMessage("A nota 2 deve estar entre 0 e 10.")
    ],
    (req, res) => {

        const erros = validationResult(req);

        if (!erros.isEmpty()) {
            return res.render("pages/index", {
                erros: erros.array(),
                retorno: null,
                valores: {
                    nota1: req.body.nota1,
                    nota2: req.body.nota2
                }
            });
        }

        let nota1 = Number(req.body.nota1);
        let nota2 = Number(req.body.nota2);

        let mediaA = (nota1 + nota2) / 2;
        let conceito;

        if (mediaA > 9 && mediaA <= 10) {
            conceito = "Conceito A";
        } else if (mediaA > 7.5 && mediaA <= 9) {
            conceito = "Conceito B";
        } else if (mediaA > 6 && mediaA <= 7.5) {
            conceito = "Conceito C";
        } else if (mediaA > 4 && mediaA <= 6) {
            conceito = "Conceito D";
        } else if (mediaA >= 0 && mediaA <= 4) {
            conceito = "Conceito E";
        } else {
            conceito = "Valor inválido";
        }

        let objJson = {
            conceito: conceito
        };

        res.render("pages/index", {
            erros: null,
            retorno: objJson,
            valores: {
                nota1: req.body.nota1,
                nota2: req.body.nota2
            }
        });

    }
);

module.exports = router;
