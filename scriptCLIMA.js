async function getWeather() {
    //Criar uma váriael para pegar o valor do input
    var cidade = document.getElementById('city').value

    //Conectar com a API - JQUERY
    var resposta = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=64ed82577ced7f69cb1687f0ce536131`)

    //variavel para consumir o JSON
    var tempCelsius = resposta.data.main.temp

    document.getElementById('temperatura').innerHTML = `A temperatura atual da cidade de ${cidade} é de: ${tempCelsius.toFixed(0)} °C `
}

//Chamar a Função
getWeather() 