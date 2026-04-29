 document.addEventListener('DOMContentLoaded', () => {
            const listaPalavras = ["ALGORITMO", "FRONTEND", "VARIAVEL", "ESTRUTURA", "NODEJS", "REACT"];
            let palavraSecreta = "";
            let erros = 0;
            let acertos = [];

            const canvas = document.getElementById('forcaCanvas');
            const ctx = canvas.getContext('2d');
            const displayPalavra = document.getElementById('palavraContainer');
            const inputLetra = document.getElementById('letraInput');
            const btnChutar = document.getElementById('btnChutar');
            const msg = document.getElementById('statusMensagem');
            const btnReiniciar = document.getElementById('btnReiniciar');

            function iniciar() {
                erros = 0;
                acertos = [];
                palavraSecreta = listaPalavras[Math.floor(Math.random() * listaPalavras.length)];
                
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                msg.innerText = "";
                msg.style.color = "#d9534f";
                btnReiniciar.classList.add('hidden');
                inputLetra.disabled = false;
                inputLetra.value = "";
                inputLetra.focus();
                
                desenharBase();
                renderizarTracinhos();
            }

            function renderizarTracinhos() {
                displayPalavra.innerHTML = "";
                palavraSecreta.split("").forEach(letra => {
                    const span = document.createElement('span');
                    span.classList.add('letra-slot');
                    span.innerText = acertos.includes(letra) ? letra : "_";
                    displayPalavra.appendChild(span);
                });

                // Verificar vitória
                let venceu = true;
                for (let letra of palavraSecreta) {
                    if (!acertos.includes(letra)) {
                        venceu = false;
                        break;
                    }
                }
                
                if (venceu && palavraSecreta.length > 0) {
                    vencer();
                }
            }

            function verificarLetra() {
                const letra = inputLetra.value.toUpperCase();
                inputLetra.value = "";
                
                if (!letra || !letra.match(/[A-Z]/i)) {
                    msg.innerText = "Digite uma letra válida!";
                    msg.style.color = "#d9534f";
                    inputLetra.focus();
                    return;
                }
                
                if (acertos.includes(letra)) {
                    msg.innerText = "Você já tentou esta letra!";
                    msg.style.color = "#d9534f";
                    inputLetra.focus();
                    return;
                }

                if (palavraSecreta.includes(letra)) {
                    acertos.push(letra);
                    renderizarTracinhos();
                    msg.innerText = "✓ Letra correta!";
                    msg.style.color = "#28a745";
                } else {
                    erros++;
                    desenharBoneco();
                    msg.innerText = "✗ Letra errada!";
                    msg.style.color = "#d9534f";
                    if (erros === 6) perder();
                }
                
                inputLetra.focus();
            }

            // --- Desenhos ---
            function desenharBase() {
                ctx.strokeStyle = "#2c3e50";
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(20, 210); ctx.lineTo(180, 210); // Chão
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(50, 210); ctx.lineTo(50, 20);   // Mastro
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(50, 20);  ctx.lineTo(130, 20);  // Topo
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(130, 20); ctx.lineTo(130, 50);  // Corda
                ctx.stroke();
            }

            function desenharBoneco() {
                ctx.lineWidth = 3;
                switch(erros) {
                    case 1: 
                        ctx.beginPath(); 
                        ctx.arc(130, 70, 20, 0, Math.PI*2); 
                        ctx.stroke(); 
                        break;
                    case 2: 
                        ctx.beginPath();
                        ctx.moveTo(130, 90); 
                        ctx.lineTo(130, 150); 
                        ctx.stroke(); 
                        break;
                    case 3: 
                        ctx.beginPath();
                        ctx.moveTo(130, 100); 
                        ctx.lineTo(100, 130); 
                        ctx.stroke(); 
                        break;
                    case 4: 
                        ctx.beginPath();
                        ctx.moveTo(130, 100); 
                        ctx.lineTo(160, 130); 
                        ctx.stroke(); 
                        break;
                    case 5: 
                        ctx.beginPath();
                        ctx.moveTo(130, 150); 
                        ctx.lineTo(100, 190); 
                        ctx.stroke(); 
                        break;
                    case 6: 
                        ctx.beginPath();
                        ctx.moveTo(130, 150); 
                        ctx.lineTo(160, 190); 
                        ctx.stroke(); 
                        break;
                }
            }

            function vencer() {
                msg.innerText = "🏆 Excelente! Você acertou!, farmou aura";
                msg.style.color = "#28a745";
                finalizar();
            }

            function perder() {
                msg.innerText = `💀 Fim de jogo! se foi moggado `;
                msg.style.color = "#d9534f";
                finalizar();
            }

            function finalizar() {
                inputLetra.disabled = true;
                btnReiniciar.classList.remove('hidden');
            }

            // Eventos
            btnChutar.addEventListener('click', verificarLetra);
            inputLetra.addEventListener('keypress', (e) => { 
                if(e.key === 'Enter') verificarLetra(); 
            });
            btnReiniciar.addEventListener('click', iniciar);

            iniciar();
        });