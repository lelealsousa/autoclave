
let pressao = 0;


const valorPressao =
document.getElementById("valorPressao");

const nivelPressao =
document.getElementById("nivelPressao");

const alertaTelaCheia =
document.getElementById("alertaTelaCheia");

const btnInjetar =
document.getElementById("btnInjetar");

const btnEscape =
document.getElementById("btnEscape");

function atualizarSistema(){

    valorPressao.textContent = pressao;

    const porcentagem =
    (pressao / 30) * 100;

    nivelPressao.style.width =
    porcentagem + "%";

    if(pressao < 20){

        nivelPressao.style.background =
        "#2ecc71";
    }
    else if(pressao < 30){

        nivelPressao.style.background =
        "#f1c40f";
    }
    else{

        nivelPressao.style.background =
        "#e74c3c";

        alertaTelaCheia.style.display =
        "flex";

        btnInjetar.disabled = true;
    }

    if(pressao < 30){

        alertaTelaCheia.style.display =
        "none";

        btnInjetar.disabled = false;
    }
}


btnInjetar.addEventListener(
    "click",
    () => {

        pressao += 5;

        if(pressao > 30){
            pressao = 30;
        }

        atualizarSistema();
    }
);


btnEscape.addEventListener(
    "click",
    () => {

        pressao = 0;

        atualizarSistema();
    }
);

atualizarSistema();