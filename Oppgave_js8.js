

var randomTall = Math.round(Math.random()*100)
console.log(randomTall);

var forsøk = 0;

document.getElementById("knapp1").addEventListener("click", function() {
    var mittTall = document.getElementById("tekst1").value; 
    console.log(mittTall);
    if (randomTall < mittTall) {
        alert("Skriv et mindre tall")
        forsøk++;
    } else if (randomTall > mittTall) {
        alert("Skriv ett høyere tall")
        forsøk++;
    } else {
        alert(`Gratulerer du har funnet dette random tallet på ${forsøk}. forsøk ${randomTall} `)

        if (confirm("vil du spille igjen?")) {
            location.reload();
        }else {
            window.close();
        }
    };
})










// console.log(document)
 
// document.getElementById("knapp1")
// .addEventListener('click', function(){
//     const minTekst = Math.random() * 100;
//     alert(minTekst)
// })
 
// if (document.getElementById("knapp2").addEventListener('click', function(){
//     container3()
// })) {
//     console.log("Du fikk det riktige tallet")
// } else {
//     console.log("Gjett igjen")
// }
 
 
// function guess() {
//   container3 = guess.open("", "", "width=200, height=100");
// }
 
// function container3() {
//     alert("you gave up");
//   window.close();
// }
 