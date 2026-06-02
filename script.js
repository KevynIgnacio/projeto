const prompt = require("prompt-sync")();

let a = Number(prompt("Informe um número: "));

let i = 1;
while (i <= 10) {
    let resultado = a * i;

    console.log(`${a} x ${i} = ${resultado}`);
    i++;

    prompt("Clique Enter para continuar...");
}

console.log("Fim do programa.");