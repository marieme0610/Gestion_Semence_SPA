
const mesRoutes = {
    '/' : 'Welcome',
    '/Login' : 'Login',
    '/Register' : 'Register',
    '/Bord' : 'Bord'
                  }

async function affichage(route){
    const app = document.querySelector("#app");
    console.log("App bien recuperer");

    const page = mesRoutes[route];
    console.log(page +" bien rcuperer");
    
    let monInterface;

    try {
        if(!page){
            console.log("0");
            
         return;
        } 
        monInterface = await import(`/src/pages/${page}/${page}.js`);
        console.log("Mon interface avec success");
        console.log(monInterface);
        
        let look = monInterface.default();
        app.innerHTML = look;
        console.log(look);
        
        console.log("bien jouer");

        if(monInterface.default.apresPage){
            monInterface.default.apresPage();
        }
        
        
    } catch (error) {
        console.error("mon erreur signalé",error); 
         app.innerHTML = `error` 
    }
    
}

function navigation(route){
    window.location.hash = route;
    console.log("A");
    
}

function nouveauHash(){
    const nouveau = window.location.hash.replace('#', '') || '/';
     console.log("B");
    return nouveau;
    
}

function exec(){
    const nouv = nouveauHash();
    affichage(nouv);
     console.log("C");
}

function initialize(){
    window.addEventListener("hashchange", exec);
    exec();
     console.log("D");
}

export { initialize, navigation};