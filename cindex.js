let count=0
function incrementCount(){
    count++
    document.getElementById("counter-el").textContent = count
    console.log(count)
}

function save(){
    console.log(count)
    let c=document.getElementById("save-el")
    let cstr=c.textContent
    cstr+=count+" - "
    c.textContent=cstr
    count=0
    document.getElementById("counter-el").textContent = count
}