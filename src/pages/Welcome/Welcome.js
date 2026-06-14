import { navigation } from "../../routeur.js";
const welcome = () =>
    `<div class="Acceuil" style="display: flex; flex-direction: column; height: 100vh; width: 100%;">
     <div style="display: flex; justify-content: end; align-items: center; flex: 1; gap: 2rem; padding-right: 3rem ;">
        <button class = "pur"; id="log" style="color: #2AA170; font-size: 2rem; text-decoration: none; box-shadow: 0 0 5px #2AA170; padding: 0.2rem 1rem; border-radius: 13px; width: 15rem; text-align: center; background-color:#0D1D2C; border: none;">Se connecter</button>
        <button id="reg" style="color:  #2AA170; font-size: 2rem; text-decoration: none; box-shadow: 0 0 5px #2AA170; padding: 0.2rem 1rem; border-radius: 13px; width: 15rem; text-align: center;background-color:#0D1D2C; border: none;">S'inscrire</button>
    </div>
    <div class="logoo" style="display: flex; justify-content: center; align-items: center; flex: 8; flex-direction: column;">
        <img src="images/logo.png" alt="" style="width: 56rem; height: 34rem;">
    </div>
   
</div>`

welcome.apresPage = () =>{
    const log = document.querySelector("#log");
    log.addEventListener("click", ()=>{
        navigation('/Login');
    })

     const reg = document.querySelector("#reg");
    reg.addEventListener("click", ()=>{
        navigation('/Register');
    })

}

export default welcome;