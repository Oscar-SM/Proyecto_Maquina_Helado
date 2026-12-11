// Paso 1: Crear una variable para saber si la máquina está encendida
isOn = false;
helado = false;
// Paso 2: Obtener referencias a los elementos del DOM
btnEncendido = document.getElementById("encendido");
btnChocolate = document.getElementById("chocolate");
btnVainilla = document.getElementById("vainilla");
btnFresa = document.getElementById("fresa");
cinta = document.getElementById("cinta-transportadora");
camion = document.getElementById('cint')

// Paso 3: Función para encender y apagar la máquina
// Aquí deben escribir la lógica que:
// - Cambie el texto del botón de "Encender" a "Apagar"
// - Active o desactive los botones de sabores
// - Cambie el estado de la variable `isOn
function encender(){
    if (btnEncendido.alt == "off"){
        btnEncendido.alt = "on";
        btnEncendido.src = "./img/power_on.png";
        camion.src = "./img/abierto2.png";

        btnChocolate.disabled = false;
        btnFresa.disabled = false;
        btnVainilla.disabled = false;
        
        return isOn = true;
    }
    if (btnEncendido.alt == "on"){
        btnEncendido.alt = "off";
        btnEncendido.src = "./img/power.png";
        camion.src = "./img/cerrado.png";

        btnChocolate.disabled = true;
        btnFresa.disabled = true;
        btnVainilla.disabled = true;
        
        return isOn = false;
    }
}

btnEncendido.onclick = encender;

// Paso 4: Función para añadir helados
// Crear una función que:
// - Reciba el sabor como argumento
// - Cree un elemento <img> con la imagen del helado
// - Añada ese <img> al div de la cinta transportadora
function añadir(e){
    if(!isOn){ return;}
    if(helado){ avisoOcupado(); return console.log("Helado en uso");}

    thiss = e.target
    if(thiss.textContent == "Chocolate"){
        img = document.createElement("img");
        img.src = "./img/chocolate.png";
        img.alt = "helCho";
        img.id = "helado";
        cinta.appendChild(img);
        // console.log("choco");
        
        helado = true;

        setTimeout(() => {
            console.log(thiss.textContent)
            mover();
        }, 600);

        setTimeout(() => {
            // img.remove();
            // helado = false;
            // console.log('4 segundos')
            mano(thiss.textContent);
        }, 2000);


        // document.getElementById("helado").onload = recorrer;
     


        return;
    }
    if(thiss.textContent == "Vainilla"){
        img = document.createElement("img");
        img.src = "./img/vainilla.png";
        img.alt = "helCho";
        img.id = "helado";
        cinta.appendChild(img);
        // console.log("choco");

        helado = true;

        setTimeout(() => {
            console.log(thiss.textContent)
            mover();
        }, 600);

        setTimeout(() => {
            // img.remove();
            // helado = false;
            // console.log('4 segundos')
            mano(thiss.textContent);
        }, 2000);

        return;
    }
    if(thiss.textContent == "Fresa"){
        img = document.createElement("img");
        img.src = "./img/fresa.png";
        img.alt = "helCho";
        img.id = "helado";
        cinta.appendChild(img);
        // console.log("choco");

        helado = true;

        setTimeout(() => {
            console.log(thiss.textContent)
            mover();
        }, 600);

        setTimeout(() => {
            // img.remove();
            // helado = false;
            // console.log('4 segundos')
            mano(thiss.textContent);
        }, 2000);

        return;
    }

    // console.log(thiss.textContent);
}

btnChocolate.onclick = añadir;
btnFresa.onclick = añadir;
btnVainilla.onclick = añadir;



function mover(){
    if(!isOn){ return;}
    if(!helado){ return;}
    
    hel = document.getElementById("helado");
    hel.style.transform = "translateY(135px)";
}

function ubicacion(){
    hel = document.getElementById("helado");
    rect = hel.getBoundingClientRect();

    // console.log(rect.x, rect.y);
    console.log(rect.x);
    console.log(rect.y);

}

function borrar(){
    if(!isOn){ return;}
    if(!helado){ return;}

    
}


function recorrer(){
    cin = document.getElementById('cint');
    hela = document.getElementById('helado');
    
    c = cin.getBoundingClientRect();
    h = hela.getBoundingClientRect();

    dx = c.width - h.width;
    dy = c.height - h.height;

    hela.style.transform = `translate(${dx}px, ${dy}px)`;
}


function mano(tipo){
    div = document.getElementById('mano');
    hel = document.getElementById("helado");
    tip = tipo

    ma = document.createElement("img");
    ma.src = './img/mano.png';
    ma.id = 'ma';
    div.appendChild(ma);

    rectHel = hel.getBoundingClientRect();
    rectMa  = ma.getBoundingClientRect();

    dx = rectHel.x - rectMa.x;
    dy = rectHel.y - rectMa.y;
    dy = dy + 20;

    ma.style.transform = `translate(${dx}px, ${dy}px)`;

    setTimeout(()=>{
        hel.remove();
        if(tipo == "Chocolate"){ma.src = './img/manohela.png';}
        if(tipo == "Fresa"){ma.src = './img/manohela3.png';}
        if(tipo == "Vainilla"){ma.src = './img/manohela2.png';}
        ma.style.width = "50px";
            setTimeout(()=>{
                ma.style.transform = `translate(300px, 0px)`;
                setTimeout(()=>{
                    ma.remove();
                    helado = false;
                }, 400);
            }, 200);
    }, 1100)
    
}

function avisoOcupado(){
    aviso = document.getElementById("aviso-helado");
    if(!aviso){
        aviso = document.createElement("div");
        aviso.id = "aviso-helado";
        aviso.setAttribute("role", "alert");
        aviso.textContent = "🍦 Espera, ya hay un helado en marcha. ¡Solo se puede uno a la vez!";
        document.body.appendChild(aviso);
    }
    aviso.classList.add("visible");
    setTimeout(() => aviso.classList.remove("visible"), 2500);
}