let distancia = Number (prompt("distanciaem km: " ));
let consumo = Number(prompt("consumo do carro (km/l):"));
let preco = Number (prompt("preco do litro: "));
let custo = (distancia / consumo) * preco ;
alert (`custo total: r$ ${custo}`);