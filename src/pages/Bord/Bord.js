import { monTab } from "./parties/montab.js";
const Bord = ()=> `<div class="dashboard">
    <div class="sidebar">
        <div class="logo">
            <img src="images/logo.png" alt="">
        </div>
       <div class="menu">
         <div class="memeTaille dash onglet"><img src="images/home.svg" alt=""><span class="ongletA">Tableau de bord</span></div>
        <div class="memeTaille onglet"><img src="images/users.svg" alt=""><span class="ongletA">Paysans</span></div>
        <div class="memeTaille onglet"><img src="images/stock.svg" alt=""><span class="ongletA">Stocks</span></div>
        <div class="memeTaille onglet"> <img src="images/distribution.svg" alt=""><span class="ongletA">Distributions</span></div>
        <div class="memeTaille onglet"><img src="images/suivie.svg" alt=""><span class="ongletA">Suivie</span></div>
        <div class="autreTaille"></div>
       </div>
    </div>
    <div class="central">
      <div class="navBarre" style="position : relative"; >
       
        <div class="recherche" >
            <div class="reFamille">
                <i class="fa-solid fa-magnifying-glass monInput" style="color:#7e7d7d"></i>
            <input type="text" placeholder="Rechercher ..." class="inputRecherche" style="color:#d6d8d8">
            </div>
        </div>
        <div class="infoUser">
            <div class="userAdmin">
                <h2 style="padding-left: 20px; font-size: 25px;">Samba DIOP</h2>
            <small style="padding-left: 20px;">User</small>
            </div>
            <div>
                <i class="fa-solid fa-angle-down" style="color: #c1c0c0; padding-right: 30px; padding-top: 20px;"></i>
            </div>
        </div>
       
      </div>
      <div class="droite">
        <div class="cards">
            <div class="welcom"  style="color: #d6d8d8; font-size: 28px; "></div>
           <div class="card1234">
             <div class="card card1">
                <h1></h1>
                <p class="soustitre">Paysans Recencé</p>
             </div>
            <div class="card card2">
                <h1></h1>
                <p class="soustitre1">Dotations Effectuées</p>
            </div>
            <div class="card card3">
                <h1></h1>
                <p class="soustitre2">Semences Distrubuer</p>
            </div>
            <div class="card card4">
                <h1></h1>
                <p class="soustitre3">Fertilisants Distrubuer</p>
            </div>
           </div>
        </div>
      <div class="tab">
        <div style="display: flex; justify-content: space-between; position: relative;">
         <h1 style="padding-left: 40px; font-size: 28px; color: rgb(219, 219, 217); margin-top: 20px; margin-bottom:3rem ;">Vue d'ensemble des Distributions & Suivi</h1>
         <i class="fa-solid fa-magnifying-glass ico" style="color:#7e7d7d "></i>
        <input class="inputPayan" type="text" style="height: 2.3rem; color: #d6d8d8;margin-right: 2rem; margin-top: 1.5rem; padding-left: 2rem; border-radius: 9px; border: none;border: #7e7d7d solid 1px; background-color: #2C3A47;" placeholder="Recherche paysan">
       </div>        
       <table style="width: 100%; color: rgb(225, 225, 225);">
            <thead>
                <th id="ide">ID</th>
                <th id="nomm">Nom du Paysan</th>
                <th id="localite">Localité</th>
                <th id="culture">Culture</th>
                <th id="semence">Semence en kg</th>
                <th id="fertilisant">Fertilisant en kg</th>
                <th id="date">Date</th>
            </thead>
            <tbody></tbody>
        </table>
      </div>
      </div>

     

    </div>
</div>

`;

Bord.apresPage = async ()=>{
    const username = document.querySelector(".userAdmin h2");
    const welcome = document.querySelector(".welcom");
        let bD = await fetch('http://localhost:3000/sessions/1');
        let conv = await bD.json();
        
        username.innerHTML = conv.nom;
        welcome.innerHTML = ` Bienvenue  ${conv.nom} !`;
        monTab();
        let etat = true;
        const navBarre = document.querySelector(".navBarre");
        const infoUser = document.querySelector(".infoUser");
        let div = document.createElement("div");
        div.className = "userInfo";
        div.innerHTML = `<div>${conv.nom}</div>                       
                         <div><i class="fa-solid fa-circle" style="color: rgb(12, 150, 13); font-size: 10px;margin-right : 10px;"></i>En ligne</div>`
        div.style.display = "none";
        navBarre.append(div);
        infoUser.addEventListener("click", ()=>{ 
    if(etat){
    div.style.display = "flex";
    div.style.flexDirection = "column";
    etat = !etat;
    }
    else{
        div.style.display = "none";
        etat = true;
    }
    
})
console.log(conv);
        
}
export default Bord;