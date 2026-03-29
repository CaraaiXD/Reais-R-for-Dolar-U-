function converter() {
    let real = document.getElementById("real").value;

    if (real === "") {
        alert("Digite um valor!");
        return;
    }

    let dolar = real / 5.30;

    document.getElementById("resultado").innerHTML =
        "Valor em dólar: $" + dolar.toFixed(2);
}