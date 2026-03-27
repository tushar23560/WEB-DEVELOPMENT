
let turn ='0';
let tt=0;
let winner=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
]


let board_array=new Array(9).fill('E');


function check(){
    for(let [index0,index1,index2] of winner){
        if(board_array[index0]!='E' && board_array[index0]===board_array[index1] && board_array[index1] ===board_array[index2]){
            return 1;
        }
    }
    return 0;

}
const board=document.querySelector('.board');

const printer= (event)=>{
    const element=event.target;
    if(board_array[element.id]==='E'){
    tt++;

    
    if(turn==='0'){
        element.innerHTML='0';
        board_array[element.id]='0';
        if(check()==1){
            document.getElementById('w').innerHTML="Winner is O";
            board.removeEventListener('click',printer);
            return;

        }
        turn='X';
    }
    else{
        element.innerHTML='X';
        board_array[element.id]='X';
        if(check()==1){
            document.getElementById('w').innerHTML="Winner is X";
            board.removeEventListener('click',printer);
            return;

        }
        turn='0';
    }
    if(tt===9){
        document.getElementById('w').innerHTML="Match Draw";
        board.removeEventListener('click',printer);
    }

}
}

board.addEventListener('click', printer);

    
const restart=document.getElementById('restart');
restart.addEventListener("click",()=>{
    const cell=document.getElementsByClassName('cell');
    Array.from(cell).forEach((value)=>{
        value.innerHTML="";
        turn='0';
        tt=0;
        board_array=new Array(9).fill('E');
        board.addEventListener('click', printer);
    })
})