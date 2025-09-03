// Obtém referências para os elementos de entrada e o botão
const odds1Input = document.getElementById('odds1');
const odds2Input = document.getElementById('odds2');
const odds3Input = document.getElementById('odds3');
const totalStakeInput = document.getElementById('totalStake');
const resultsDiv = document.getElementById('results');

// Adiciona o Event Listener para que a função seja chamada em cada alteração
odds1Input.addEventListener('input', calculateSurebet);
odds2Input.addEventListener('input', calculateSurebet);
odds3Input.addEventListener('input', calculateSurebet);
totalStakeInput.addEventListener('input', calculateSurebet);

// Adiciona a funcionalidade de clique ao botão, caso o usuário prefira
document.getElementById('calculateButton').addEventListener('click', calculateSurebet);


function calculateSurebet() {
    // 1. Coleta dos valores dos campos de entrada
    const odds1 = parseFloat(odds1Input.value);
    const odds2 = parseFloat(odds2Input.value);
    const odds3 = parseFloat(odds3Input.value) || 0;
    const totalStake = parseFloat(totalStakeInput.value);

    resultsDiv.innerHTML = ''; // Limpa os resultados anteriores

    // 2. Validação dos dados de entrada
    // Esta validação agora é mais importante para evitar erros enquanto o usuário digita
    if (isNaN(odds1) || isNaN(odds2) || isNaN(totalStake) || totalStake <= 0) {
        // Não mostra erro se os campos estiverem vazios, apenas se houver valores inválidos
        if (odds1Input.value && odds2Input.value && totalStakeInput.value) {
            resultsDiv.innerHTML = '<p class="error">Por favor, insira valores válidos.</p>';
        }
        return;
    }

    // 3. Cálculo do "Surebet Percentage"
    let surebetPercentage = (1 / odds1) + (1 / odds2);
    if (odds3 > 0) {
        surebetPercentage += (1 / odds3);
    }

    const margin = surebetPercentage * 100;
    const profitPercentage = 100 - margin;

    // 4. Análise e exibição dos resultados
    if (surebetPercentage < 1) {
        // É uma surebet!
        const stake1 = (totalStake * (1 / odds1)) / surebetPercentage;
        const stake2 = (totalStake * (1 / odds2)) / surebetPercentage;
        let stake3 = 0;

        let profitText = `<p class="success">🎉 **Parabéns!** É uma surebet. Sua porcentagem de lucro é de **${profitPercentage.toFixed(2)}%**.</p>`;
        
        if (odds3 > 0) {
            stake3 = (totalStake * (1 / odds3)) / surebetPercentage;
            profitText += `<p>Para garantir o lucro, aposte o seguinte:</p>
                           <ul>
                               <li>**Resultado 1:** ${stake1.toFixed(2)} R$</li>
                               <li>**Resultado 2:** ${stake2.toFixed(2)} R$</li>
                               <li>**Resultado 3:** ${stake3.toFixed(2)} R$</li>
                           </ul>`;
        } else {
            profitText += `<p>Para garantir o lucro, aposte o seguinte:</p>
                           <ul>
                               <li>**Resultado 1:** ${stake1.toFixed(2)} R$</li>
                               <li>**Resultado 2:** ${stake2.toFixed(2)} R$</li>
                           </ul>`;
        }
        
        const totalProfit = (totalStake / surebetPercentage) - totalStake;
        profitText += `<p>Seu lucro total será de aproximadamente **${totalProfit.toFixed(2)} R$**.</p>`;
        
        resultsDiv.innerHTML = profitText;
        
    } else {
        // Não é uma surebet
        resultsDiv.innerHTML = `<p class="warning">❌ Não é uma surebet. O valor da margem é de **${margin.toFixed(2)}%**.</p>`;
    }
}