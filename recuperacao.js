const escolha = Number(prompt("digite 1, 2, 3, 4, ou 5"))

if (escolha == 1) {

    const celsius = prompt("Digite alguma temperatura em Celsius");

    const fahrenheit = (9 * (celsius) + 160) / 5

    alert("A temperatura convertida para fahrenheit é " + fahrenheit);


} else if (escolha == 2) {

    let num1 = Number(prompt("Digite um número: "));
    let num2 = Number(prompt("Digite outro número: "));

    if (num1 > num2) {
        alert("O número maior é: " + num1);
    } else if (num2 > num1) {
        alert("O múmero maior é: " + num2);
    } else {
        alert("Os dois números são iguais");
    }


} else if (escolha == 3) {

    let somePesos = 0;

    for (let i = 1; i <= 5; i++) {
        let peso = Number(prompt("Digite seu peso: " + i));
        somePesos += peso;
    }

    let mediaPesos = somePesos / 5;

    alert("A média dos pesos é: " + mediaPesos);

} else if (escolha == 4) {

    let num1 = Number(prompt("Digite um número: "));
    let num2 = Number(prompt("Digite outro número: "));
    let num3 = Number(prompt("Digite mais um número"));

    if (num1 < num2) {
        alert("O número menor é: " + num1);
    } else if (num2 < num1) {
        alert("O número menor é: " + num2);
    } else if (num1 < num3) {
        alert("O número menor é: " + num1);
    } else if (num3 < num1) {
        alert("O número menor é: " + num3);
    } else if (num2 < num3) {
        alert("O número menor é: " + num2);
    } else if (num3 < num2) {
        alert("O número menor é: " + num3);
    }

} else if (escolha == 5) {





}