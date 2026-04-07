let intrusaoAtiva = false;
let economiaAgua = 1250; // Começa com um valor base

function atualizarSistema() {
    if (intrusaoAtiva) return; // Pausa atualização normal durante simulação de roubo

    // 1. Simular Temperatura (Foco na redução de perdas do Ricardo)
    const temp = (Math.random() * (25 - 19) + 19).toFixed(1);
    document.getElementById('temp-valor').innerText = `${temp}°C`;

    const cardTemp = document.getElementById('card-temp');
    if (parseFloat(temp) > 24.0) {
        cardTemp.classList.add('critico');
        registrarLog("Sensor Térmico", `Oscilação: ${temp}°C`, "Mitigação Ativada");
    } else {
        cardTemp.classList.remove('critico');
    }

    // 2. Simular Eficiência Eco (Pilar Sustentável)
    economiaAgua += Math.floor(Math.random() * 5);
    document.getElementById('eco-valor').innerText = `${economiaAgua}L`;
}

function simularIntrusao() {
    intrusaoAtiva = true;
    document.getElementById('alerta-emergencia').classList.remove('hidden');
    document.getElementById('seguranca-status').innerText = "INVASÃO";
    document.getElementById('seguranca-status').style.color = "var(--neon-red)";
    document.getElementById('card-seguranca').classList.add('critico');
    
    registrarLog("Sensor Presença", "MOVIMENTO NOTURNO", "ACIONAR POLÍCIA");
}

function resetarSistema() {
    intrusaoAtiva = false;
    document.getElementById('alerta-emergencia').classList.add('hidden');
    document.getElementById('seguranca-status').innerText = "OK";
    document.getElementById('seguranca-status').style.color = "var(--neon-cyan)";
    document.getElementById('card-seguranca').classList.remove('critico');
    registrarLog("Sistema", "Reset de segurança efetuado", "Logs limpos");
}

function registrarLog(sensor, evento, acao) {
    const tabela = document.querySelector("#tabela-logs tbody");
    const row = tabela.insertRow(0);
    row.innerHTML = `
        <td>${new Date().toLocaleTimeString()}</td>
        <td>${sensor}</td>
        <td>${evento}</td>
        <td style="color: var(--neon-green)">${acao}</td>
    `;
    if (tabela.rows.length > 6) tabela.deleteRow(6);
}

// Iniciar
setInterval(atualizarSistema, 3000);

// Heartbeat (Página 9: Mitigação de falhas de hardware)
setInterval(() => {
    const dot = document.getElementById('heartbeat-dot');
    dot.style.opacity = dot.style.opacity === "0" ? "1" : "0";
}, 1000);
