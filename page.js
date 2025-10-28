const input=document.getElementById(`input`);
const btn=document.getElementById(`click`);  

btn.addEventListener(`click`, () =>{
    document.querySelectorAll(`.highlight`).forEach(el =>{
        el.classList.remove(`highlight`);
    });

    const selector=input.value;

if(selector){
    try{
    const matches=document.querySelectorAll(selector);
    matches.forEach(el => {
         el.classList.add('highlight');
});
}
catch(error){
    console.log("Invalid CSS Selector",error);
    alert(`Invalid CSS selector try again.`);
}
}
});