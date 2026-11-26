 let bouton = document.getElementById("btn");
    bouton.addEventListener("click", function() {
  let Nom = document.getElementById("nom").value;
  let Mail = document.getElementById("mail").value;
  let Mot = document.getElementById("motdepasse").value;
  if(Nom !="" && Mail!="" && Mot!=""){
    localStorage.setItem("nomEnregistre",Nom)
    localStorage.setItem("mailEnregistre",Mail)
    localStorage.setItem("motEnregistre",Mot)
    alert("Compte cree avec succès.Vous pouvez maintenant vous connecter")
  }

})