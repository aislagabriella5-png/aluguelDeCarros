console.log(document.title)


const lista = document.getElementById("lista")
console.log(lista.textContent)

const input = document.querySelector("input")
 
input.addEventListener("keypress", (event) =>{
    console.log(event.key)
})

const form = document.querySelector("form")
form.onsubmit = (event) =>{
    event.preventDefault()
    console.log("Você enviou o trabalho")
}