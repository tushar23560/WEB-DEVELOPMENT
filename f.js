// const d= new Date();
// console.log(d.toDateString());

// //pop , pop the last element 
// // unshift adds at end 
// const d1=new Date();
// const d2=new  Date("2028-07-14T00:00:00");
// const date =d2-d1;
// const days = Math.floor(date/(1000*60*60*24));
// const hour = Math.floor((date/(1000*60*60))%24);
// const minute=Math.floor((date/(1000*60))%60);
// const sec=Math.floor((date/(1000))%60);
// console.log(days);
// console.log(hour);
// console.log(minute);
// console.log(sec);

// const obj={
//     0:20,
//     "name":"rohit",
//     account_balance:420,
//     "gender":"male",
//     age:32

    
// };
// const {name,account_balance,...objf}=obj;
// console.log(objf);
// console.log(obj.name);
// console.log(obj["account_balance"]);
// console.log(obj["0"]);
// console.log(obj);
// console.log(obj[0]);


// class person{
//     constructor(name ,age ,gender){
//         this.name=name;
//         this.age =age ;
//         this.gender=gender;
//     }

// }
// let per1=new person("rohit",32,"male");
// console.log(per1);


// const obj1={a:1,b:2};
// const obj2={c:3,d:4};
// const obj3=Object.assign({},obj1,obj2);
// console.log(obj3,obj1);
// const obj5={...obj1,...obj2};
// console.log(obj5);
// // nested object 


// const user ={
//     name :"rohit",
//     balance :402,
//     arr: [90,40,405,40,50],
//     addresses :{
//         pincode:246149,
//         city:"kotwar",
//     }

// }
// const {addresses : {pincode,city}}=user;
// const {arr:[first]}=user;
// console.log(first);

// console.log(pincode,city);
// console.log(user.addresses.pincode);

//use structureclone for deep copy without reference

//let result = "";
//
//console.log(result);

// const b=[10,20,30,40,50];
// const r=b.reduce((acc,curr)=>{
//     acc=acc+curr;
//     return acc;
// },0);

// function tim(){
//     const timer =document.getElementById("root");
//     const now =new Date();
//     const IndianTime=now.toLocaleTimeString();
//     timer.innerHTML=IndianTime;

// }
// // console.log(r);

// setInterval(tim,1000);
// const timer =document.getElementById("root");
// timer.style.fontSize="200px";
// timer.style.display="flex";
// timer.style.height="100vh"
// timer.style.justifyContent="center";
// timer.style.alignItems="center";
//timer.style.backgroundColor="orange";
 

//  obj.forEach(val)=>{
  //console.log(val);  
//}

// for(let val of obj){
//console.log(val);
//}


  // const list=document.querySelector('ul');
  // console.log(list.children);
  // console.log(list.firstElementChild);

// const element=document.createElement('li');
// element.innerHTML="TS";
// const parent=document.getElementById('root');
// parent.appendChild(element);

// function attach(content){
//   const element=document.createElement('li');
//   element.innerHTML=content;
//   const parent=document.getElementById('root');
//   parent.appendChild(element);


// }
// attach("hawq");
const quotes = [
  "Discipline beats motivation when motivation fades.",
  "Small progress every day adds up to big results.",
  "Your future depends on what you do today, not tomorrow.",
  "Struggle is proof that you’re trying.",
  "Don’t wait for confidence—build it through action.",
  "Success is earned, not given.",
  "Be patient. Growth takes time.",
  "The pain you feel today becomes the strength you feel tomorrow.",
  "Consistency is more important than intensity.",
  "Work in silence. Let results make the noise.",
  "Comfort is the enemy of progress.",
  "If it was easy, everyone would do it.",
  "Dream big, start small, act now.",
  "Failure is not the opposite of success, it’s part of it.",
  "You don’t need motivation—you need a reason.",
  "Focus on progress, not perfection.",
  "Your mindset decides your limits.",
  "Hard work compounds like interest.",
  "The only competition is who you were yesterday.",
  "Stay hungry. Stay humble."
];

//   // total number of quotes

//const text=document.getElementById("quote");
//const index=Math.floor(Math.random()*quotes.length);

//text.textContent=quotes[index];
// function generate(){
//   const text=document.getElementById("quote");
//   const index=Math.floor(Math.random()*quotes.length);

//   text.textContent=quotes[index];

// }
// setInterval(generate,2000);
const button=document.querySelector('button');
document.addEventListener('keydown' ,()=>{
  const text=document.getElementById("quote");
  const index=Math.floor(Math.random()*quotes.length);

  text.textContent=quotes[index];

});