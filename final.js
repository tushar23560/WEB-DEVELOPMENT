const restaurant =[];
const images=["first","second","third","fourth","fifth","sixth","seventh","eigth","ninth","tength"];
const foodTypes = [
  "Italian",
  "Mexican",
  "Chinese",
  "Indian",
  "Thai",
  "Japanese",
  "French",
  "Greek",
  "Spanish",
  "American"
];

const res_name=[
  "The Golden Spoon",
  "Spice Garden",
  "Urban Bites",
  "The Hungry Fork",
  "Flavors of India",
  "Ocean Grill",
  "Taste Haven",
  "Royal Tandoor",
  "Green Leaf Cafe",
  "Sunset Diner",
  "The Rustic Plate",
  "Curry Corner",
  "Bistro Delight",
  "Firewood Kitchen",
  "Savory Spot",
  "Street Spice",
  "Urban Tastes",
  "Fusion Feast",
  "Food Junction",
  "Midnight Munchies"
];
const delhiLocations = [
  "Connaught Place",
  "Karol Bagh",
  "Chandni Chowk",
  "Saket",
  "Hauz Khas",
  "Dwarka",
  "Rohini",
  "Janakpuri",
  "Lajpat Nagar",
  "Rajouri Garden"
];
for(i=0;i<100;i++){
    const obj={};
    obj["image"]=images[Math.floor(Math.random()*10)];
    obj["name"]=res_name[Math.floor(Math.random()*20)];
    obj["rating"]=Math.floor(Math.random()*5+1);
    obj["food_type"]=foodTypes[Math.floor(Math.random()*10)];
    obj["Price_for_two"]=Math.floor(Math.random()*2401+100);
    obj["location"]=delhiLocations[Math.floor(Math.random()*10)];
    obj["dist_from_customer_house"]=(Math.random()*10+1).toFixed(1);
    obj["offers"]=Math.floor(Math.random()*30);
    obj["alchohol"]=Math.random()>0.7;
    obj["rest_open_time"]=Math.floor(Math.random()*24);
    obj["rest_close_time"]=(obj["rest_open_time"]+12)%24;
    restaurant.push(obj);



    


    




}

//console.log(restaurant);
const jsonData = JSON.stringify(restaurant, null, 2);
console.log(jsonData);