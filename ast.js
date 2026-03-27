// Generate a basic insight based on DOB
const zodiacSigns = [
  "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini",
  "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"
];


//size 31
const compliments = [
"You have a great sense of humor.",
"Your smile lights up the room.",
"You bring out the best in people.",
"You're an incredibly thoughtful person.",
"You have a heart of gold.",
"Your creativity is inspiring.",
"You are very intelligent.",
"You make people feel valued.",
"Your positivity is contagious.",
"You have amazing problem-solving skills.",
"You are a great listener.",
"You handle challenges with grace.",
"Your confidence is admirable.",
"You are very kind and compassionate.",
"You always know how to make people laugh.",
"You have excellent leadership qualities.",
"Your perspective is refreshing.",
"You are very reliable.",
"You make the world a better place.",
"You are incredibly talented.",
"You have a wonderful personality.",
"Your determination is inspiring.",
"You have a brilliant mind.",
"You are very supportive of others.",
"You radiate positive energy.",
"You are full of great ideas.",
"You are truly unique.",
"You have a calming presence.",
"You make every day brighter.",
"You are an amazing friend.",
"You deserve all the success in the world."
];




//size 20
const victimCardCompliments = [
"You always do good for others, but they rarely return the same kindness.",
"You give so much, but rarely get anything in return.",
"Your kindness often goes unnoticed, but it’s truly remarkable.",
"You always put others first, even when they don’t deserve it.",
"You sacrifice a lot, yet people rarely acknowledge it.",
"You have a heart of gold, but others often take it for granted.",
"You care deeply about people, even when they don’t appreciate it.",
"You always support others, even when no one supports you.",
"You stay kind even after being treated unfairly.",
"You help people succeed, even if they forget who helped them.",
"You forgive people easily, even when they hurt you.",
"You always try to make others happy, even when you're struggling.",
"You give people chances they probably don’t deserve.",
"You stay loyal even when others don’t value it.",
"You keep doing the right thing, even when it’s hard.",
"You quietly carry burdens that others don’t see.",
"You are stronger than people realize.",
"You keep giving love even when you receive very little.",
"You continue to care even after being disappointed.",
"You remain kind in a world that sometimes overlooks it."
];



//size 30 
const recommendations = [
"Feed a street dog and spread kindness.",
"Plant a tree and nurture it.",
"Volunteer at a local shelter or community center.",
"Start your day with meditation for a peaceful mind.",
"Write down three things you're grateful for daily.",
"Spend time with your family and cherish those moments.",
"Help someone in need, even in small ways.",
"Read a book that inspires you to grow.",
"Exercise regularly to keep your body and mind healthy.",
"Donate clothes or food to people who need them.",
"Call or visit your parents and check on them.",
"Smile at strangers and brighten their day.",
"Support a local small business.",
"Reduce plastic use and care for the environment.",
"Share knowledge with someone who wants to learn.",
"Practice patience and kindness in daily life.",
"Compliment someone genuinely.",
"Spend some time in nature to refresh your mind.",
"Help a friend who is going through a tough time.",
"Clean up a public place like a park or beach.",
"Learn a new skill or hobby.",
"Encourage someone who feels discouraged.",
"Drink enough water and take care of your health.",
"Forgive someone and let go of negativity.",
"Write a positive message to someone who inspires you.",
"Take a break from social media and relax.",
"Be honest and kind in your conversations.",
"Respect others' opinions and listen carefully.",
"Spend a few minutes daily reflecting on your actions.",
"Do one good deed today without expecting anything in return."
];



//size 20
let predictions = [
"You will become a crorepati!",
"Success is just around the corner for you.",
"Your dream job is closer than you think.",
"Expect the unexpected—great things are coming.",
"You will travel the world in the next few years.",
"A big opportunity will knock on your door soon.",
"Your hard work will pay off in ways you can’t imagine.",
"You will make a difference in many people's lives.",
"Something you’ve been waiting for will finally happen.",
"Your future is brighter than you realize.",
"You will achieve something remarkable soon.",
"A pleasant surprise is waiting for you.",
"You will gain recognition for your efforts.",
"A new friendship will bring joy into your life.",
"You will learn something that changes your perspective.",
"An exciting adventure is coming your way.",
"You will overcome a challenge and grow stronger.",
"A great idea of yours will succeed.",
"You will inspire someone without even realizing it.",
"Your dedication will lead you to success."
];



const form =document.getElementById('astroForm');
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    
    const name=document.getElementById("name").value ;
    const surname=document.getElementById("surname").value ;

    const day=Number(document.getElementById("day").value);
    const month=Number(document.getElementById("month").value) ;
    const year=Number(document.getElementById("year").value) ;


    const result=document.getElementById("result");

    const fi=`hello ${name} ${surname}`;
    const s=`Your zodiac sign is ${zodiacSigns[month-1]}`;
    const t=compliments[day-1];
    let index=Math.floor(Math.random()*20);

    const fo=victimCardCompliments[index];
    index=(name.length*surname.length*year)%30;
    const ff=recommendations[index ];
    index=(day*month*year)%20;
    const si=predictions[index];



    result.innerHTML=`${fi} ${s} ${t} ${fo} ${ff} ${si}`;
})