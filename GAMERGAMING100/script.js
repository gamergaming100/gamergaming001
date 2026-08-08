let abierto = true;


function cambiarEstado(){


let estado = document.getElementById("estado");


if(abierto){


estado.innerHTML="🟢 CLUB ABIERTO";


}

else{


estado.innerHTML="🔴 CLUB CERRADO";


}



}


cambiarEstado();