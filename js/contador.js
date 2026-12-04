            var abertura = new Date(2027, 5, 24, 16, 0, 0).getTime();
            var elDias = document.getElementById("dias")
            var elHoras = document.getElementById("horas")
            var elMinutos = document.getElementById("minutos")
            var elSegundos = document.getElementById("segundos")

            function atualizarContagem(){
                var agora = Date.now();
                var diferenca = abertura - agora;
                if (diferenca < 0) diferenca = 0;

                var dias = Math.floor(diferenca / 86400000);
                var horas = Math.floor((diferenca % 86400000) / 3600000);
                var minutos = Math.floor((diferenca % 3600000) / 60000);
                var segundos = Math.floor((diferenca % 60000) / 1000);

                elDias.textContent = String(dias).padStart(3, "0");
                elHoras.textContent = String(horas).padStart(2, "0");
                elMinutos.textContent = String(minutos).padStart(2, "0");
                elSegundos.textContent = String(segundos).padStart(2, "0");
                
            }

            atualizarContagem();
            setInterval(atualizarContagem, 1000);