let boutonConnexion = document.getElementById("btnConnexion");
boutonConnexion.addEventListener("click",function(event){
    event.preventDefault();
    let NomTape = document.getElementById("nom").value;
     let MotTape = document.getElementById("mot").value;
     let vraiNom =localStorage.getItem("nomEnregistre");
     let vraiMot =localStorage.getItem("motEnregistre");
     if(NomTape ==vraiNom && MotTape == vraiMot){
        alert("Connexion reussi!,Bienvenue" +" " +vraiNom +" " +"sur MyInternship");
        window.location.href ="entreprise.html";
     }else{
        alert("Nom ou Mot de passe incorrect")
     }
     document.getElementById("nom").value ="";
     document.getElementById("mot").value ="";
})