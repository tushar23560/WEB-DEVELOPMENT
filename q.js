const form=document.querySelector('form');
form.addEventListener('submit' ,(event)=>{

    event.preventDefault();
    const data = new FormData(form);
    const answer=Array.from(data.values());
    console.log(answer);

})