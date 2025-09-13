const express = require('express');
const app = express();
const PORT = 8080; 

app.get("/calculadora" , (req, res)=>{
    try {
        const {operador,numUm,numDois} =req.params;
        
        if(isNaN(numUm) || numUm == undefined || numUm == null  || isNaN(numDois) || numDois == undefined || numDois == null){
            return res.status(400).send(`Entrada de numero invalido!`);        
        }
        
        const numeroUm = parseFloat(numUm);
        const numeroDois = parseFloat(numDois);
        let resultado;

        switch (operador) {
            case "soma":
                resultado = numeroUm + numeroDois;     
                break;

            case "subtracao":
                if(numeroDois < 0 ){
                return res.status(405).send("Segundo numero nao pode ser menor que zero")
                }  
                resultado = numeroUm - numeroDois;
                
                break;

            case "multpicacao":
                resultado = numeroUm * numeroDois;
                break;

            case "divisao":
                if(numeroDois === 0 ){
                   return res.status(400) .send ("nao e possivel divisao por 0")
                }

                resultado = numeroUm /numeroDois;
                break;

                
                break;
        
            default:
                return res.status(400) .send ("operador invalido ");
            
                break;
        }

    res.send(`resultado e ${resultado}`);

    } catch (error) {
           console.error(`Erro reportado: `, error)
           res.status(500).send(`Erro interno no servidor!`);
        }
    });
    
    
    
    app.listen(PORT, ()=>{
        console.log(`Servidor rodando na porta ${PORT}`);
    });








    
    


