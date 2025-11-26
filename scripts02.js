const USD = 5.65;
const EUR = 6.36;
const GBP = 7.52;

const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const form = document.querySelector("form");
const result = document.getElementById("result");
const footer = document.querySelector("footer");
const description = document.getElementById("description");

amount.addEventListener("input", () => {
    const hascharacterRegex = /\D+/g;
    amount.value = amount.value.replace(hascharacterRegex, "");
});

form.onsubmit = (event) => {
    event.preventDefault();
    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$");
            break;
        case "EUR":
            convertCurrency(amount.value, EUR, "€");
            break;
        case "GBP":
            convertCurrency(amount.value, GBP, "£");
            break;
    }
};

function convertCurrency(amount, price, symbol) {
    try {
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;
        let total = amount * price;
        result.textContent = formatCurrencyBRL(total);
        footer.classList.add("show-result");
    } catch (error) {
        alert("Não foi possível converter, tente novamente mais tarde");
    }
}

function formatCurrencyBRL(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
