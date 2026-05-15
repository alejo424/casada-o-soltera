let nombre=document.getElementById("nombre")
let soltera=document.getElementById("soltera")
let boton=document.getElementById("boton")
boton.addEventListener("click", objeto)

let arreglo=[]

function objeto (){

const persona={
    nombre: nombre.value,
    soltera: soltera.value
}
arreglo.push(persona)
div.innerHTML=div.innerHTML+
`<div> 
<p>${persona.nombre}</p>
<p>${persona.soltera}</p> 
<hr>
</div>`

}
