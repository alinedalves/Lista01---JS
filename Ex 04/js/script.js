nota1 = parseFloat(prompt("Informe sua nota do 1° bimestre"))
nota2 = parseFloat(prompt("Informe sua nota do 2° bimestre"))
notaTotal = nota1 + nota2

if (notaTotal >= 60)
    alert("Você foi aprovado.")
else
    alert(`Você foi reprovado. Ainda faltam ${60 - notaTotal} pontos.`)