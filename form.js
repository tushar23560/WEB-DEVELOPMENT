form.addEventlistner('submit',(event)=>{
    event.preventDefault();
    const f=document.getElementById('first');
    console.log(f.value);
    const s=document.getElementById('second');
    console.log('second');
    
})