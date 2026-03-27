const button=document.querySelector('button');
button.addEventListener('click',()=>{


    const input1=document.getElementById('first');
    const n1=Number(input1.value);


    const input2=document.getElementById('second');
    const n2=Number(input2.value);

    if(isNaN(n1) || isNaN(n2)){
        return;
    }

    const r=n1+n2;

    const re=document.getElementById('result');
    re.textContent="Result "+ r;


})