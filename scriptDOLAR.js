//consumir API Dólar

fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL').then(Resposta => {
    return Resposta.json()
}).then(economia => {
    console.log(economia)
    document.getElementById('valorAtual').innerHTML = "R$ " + economia.USDBRL.bid
    document.getElementById('valorMinimo').innerHTML = "R$ " + economia.USDBRL.low
    document.getElementById('valorMaximo').innerHTML = "R$ " + economia.USDBRL.high
})
