function converterFracao(numero) {

    if (Number.isInteger(numero)) { // verifice se é inteiro
        return numero.toString(); // se for transforma em texto 
    }

    const tolerancia = 1.0E-6; // margem de erro 

    let numerador = 1;
    let denominador = 1; 

    while (
        Math.abs(numero - numerador / denominador) > tolerancia && // verifica se é maior que a tolerancia
        denominador < 1000
    ) {

        if (numerador == denominador < numero) {
            numerador++;
        } else {
            denominador++;
        }
    }

    return `${numerador}/${denominador}`;
}


function calcularDelta(a, b, c) {
    return b * b - 4 * a * c;
}


function calcularRaizes(a, b, delta) {

    if (delta < 0) {
        return null; // não exixtem raizes reais 
    }

    const x1 = (-b + Math.sqrt(delta)) / (2 * a); // calcula a raiz 
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);

    return { x1, x2 };
}


function interpretarEquacao(texto) {

    texto = texto.replace(/\s/g, ""); // remove os espaços 
    texto = texto.replace("=0", ""); // remove o =0
    

    let a = 0;
    let b = 0;
    let c = 0;

    const termos = texto.match(/[+-]?[^+-]+/g); // divide toda as numeros por partes 

    for (let termo of termos) { // le todos os termos 

        if (termo.includes("x^2")) { // verifica primeiro grau 

            let valor = termo.replace("x^2", ""); // remove x^2

            if (valor === "" || valor === "+") { // le se é negativo ou positivo 
                a = 1;
            }
            else if (valor === "-") {
                a = -1;
            }
            else {
                a = Number(valor);
            }
        }

        else if (termo.includes("x")) { // numero b 

            let valor = termo.replace("x", "");

            if (valor === "" || valor === "+") {
                b = 1;
            }
            else if (valor === "-") {
                b = -1;
            }
            else {
                b = Number(valor);
            }
        }

        else {
            c = Number(termo);
        }
    }

    return { a, b, c };
}


function resolver() {

    const entrada =
        document.getElementById("equacao").value; // recebe os numeros do HTML

    const coeficientes =
        interpretarEquacao(entrada);

    const a = coeficientes.a;
    const b = coeficientes.b;
    const c = coeficientes.c;

    const resultado =
        document.getElementById("resultado"); // mostra o resultado no HTML

    if (a === 0) {
        resultado.innerHTML =
            "Não é uma equação do segundo grau.";
        return;
    }

    const delta =
        calcularDelta(a, b, c);

    let html = `
        <strong>a:</strong> ${a}<br>
        <strong>b:</strong> ${b}<br>
        <strong>c:</strong> ${c}<br>
        <strong>Δ:</strong> ${delta}<br>
    `;

    const raizes =
        calcularRaizes(a, b, delta);

    if (raizes === null) {

        html +=
            "<strong>Não existem raízes reais.</strong>";

    } else {

        html += `
            <strong>x₁:</strong>
            ${converterFracao(raizes.x1)}
            <br>

            <strong>x₂:</strong>
            ${converterFracao(raizes.x2)}
        `;
    }

    resultado.innerHTML = html;
}

texto = texto.replace(/²/g, "^2");  