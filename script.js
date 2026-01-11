const btn = document.querySelector(".btn")

console.log(btn)

const text = document.querySelector(".p")

console.log(text)

const box = document.querySelector(".box")

console.log(box)

const input = document.querySelector(".txt")

console.log(input)


btn.addEventListener("click", () => {
    
    let txt = input.value
    console.log(txt)
    text.textContent = input.value
    text.style.display = "block"
    text.style.height = "70px"
    text.style.width = "450px"
    text.style.backgroundColor = "white"
    text.style.display = "flex"
    text.style.justifyContent = "center"
    text.style.alignItems = "center"
    text.style.marginLeft = "25px"
    text.style.borderRadius = "20px"
    box.style.height = "400px"
    
})

alert("Please type something!")