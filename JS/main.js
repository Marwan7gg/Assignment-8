
var Meal1={
    Name:"Spaghetti Carbonara",
    MealP:"pasta",
    Image:"image/istockphoto-1581084025-1024x1024.jpg",
    Ingredients:["Spaghetti","Eggs","Pancetta","Parmesan Cheese","Black Pepper"],
    Instructions:["Cook spaghetti", "In a bowl, whisk eggs and Parmesan" ,"Cook pancetta until crispy", "Combine spaghetti with pancetta and remove from heat"," Quickly mix in egg mixture"," Season with black pepper and serve immediately."],
    nutrations:[10,20,30,40,50,60],
    Tips:["Start with high-quality ingredients","Use fresh herbs for better flavor","Don't overcook pasta"]
}
// ==================================================================
var Meal2={
    Name:"Pizza pepperoni",
    MealP:"italian food ",
    Image:"image/istockphoto-1459715799-1024x1024.jpg",
    Ingredients:["Pizza Dough","Pepperoni","Parmesan Cheese","tomato sauce"],
    Instructions:["Preheat oven to 475°F (245°C)","Roll out pizza dough on a floured surface","Spread tomato sauce evenly over the dough","Sprinkle with Parmesan cheese and top with pepperoni slices","Bake for 10-12 minutes until crust is golden and cheese is bubbly","Slice and serve hot."],
    nutrations:[70,80,90,100,110,120],
    Tips:["Start with high-quality ingredients","Use fresh pepperoni"]
}
// ==================================================================
var Meal3={
    Name:"Burger",
    MealP:"bread with burger and other things on between",
    Image:"image/istockphoto-2061716709-1024x1024.jpg",
    Ingredients:["bread","burger","tomato","Cheese","ketchup","cucumber"],
    Instructions:["cut the bread","grill the burger","put burger in bread","put tomato and cheese","add ketchup if wanted","add cucumber if wanted"],
    nutrations:[130,140,150,160,170,180],
    Tips:["before grilling put sime oil on the burger","Don't overgrill the burger"]
}
// ==================================================================
var Meal4={
    Name:"Sambosa",
    MealP:"some kind of bread with neat on the inside",
    Image:"image/istockphoto-1400083547-1024x1024.jpg",
    Ingredients:["meat","onion","gulash","Cheese"],
    Instructions:["cut onions","cook meat with onion","put meat on gulash",,"put cheese on samposa if wanted","fry the samposa"],
    nutrations:[150,180,350,740,150,360],
    Tips:["the gulash must not be thin","dont put too much meet or cheese on gulash","Don't overfry gulash"]
}
// ==================================================================
var Meal5={
    Name:"chips",
    MealP:"chips",
    Image:"image/istockphoto-1078654678-1024x1024.jpg",
    Ingredients:["potato","salt"],
    Instructions:["cut the potato into thin chips","fry chips on oli","put some salt on chips"],
    nutrations:[111,235,356,422,511,63],
    Tips:["be carfull if the potato have green parts cut it and throw it"," red potato is better for chips","Don't overfry the chips"]
}
// ==================================================================
var Meals=[Meal1,Meal2,Meal3,Meal4,Meal5]

var M =0;

let mealhead=document.getElementById("mealHead");
let Ingredients=document.getElementById("pills-Ingredients");
let Instructions=document.getElementById("pills-Instructions");
let nutrition=document.getElementById("pills-Nutrition");
let Tips=document.getElementById("pills-Chefstips");
let AnotherMeal=document.getElementById("AnotherMeal");
let image=document.getElementById("leftpart");

AnotherMeal.addEventListener("click",function(){
    M = Math.floor(Math.random() * 5);
    display(M);
}
)

    M = Math.floor(Math.random() * 5);
    display(M);

function display(M){
    mealHead(M);
    Ingredient(M);
    Instruction(M);
    Nutritions(M);
    Tip(M);
    displayImage(M)
}

function displayImage(M){
    image.innerHTML=`<img src="${Meals[M].Image}" alt="${Meals[M].Name}" class="image">`
}



function mealHead(M){
    let head=`<h3 class="h2 pt-2 fw-bold" id="mealName">${Meals[M].Name}</h3>
                <p id="MealP">${Meals[M].MealP}</p>`
    mealhead.innerHTML=head;
}

function Ingredient(M){
    let ingred ="";
    for(let i=0;i<Meals[M].Ingredients.length;i++){
        ingred+= `<div class=" p-3 d-flex gap-1" >
                    <div class="ingredient">${i+1}</div>
                    <p >${Meals[M].Ingredients[i]}</p>
                </div>`
    } 
    Ingredients.innerHTML=ingred;
}

function Instruction(M){
    let instruct ="";
    for(let i=0;i<Meals[M].Instructions.length;i++){
        instruct+= `<div class=" p-4 d-flex gap-1 ">
                        <div class="nutrition d-flex align-items-center justify-content-center">${i+1}</div>
                        <p class="pt-2" >${Meals[M].Instructions[i]}</p>
                    </div>`
    }
    Instructions.innerHTML=instruct;
}

 function Nutritions(M){
    let nutri;
    
        nutri= `    <div class="container my-4">
  <div class="row g-3">

    <!-- Calories -->
    <div class="col-md-6">
      <div class="stat-card d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
          <div class="icon bg-orange">
            <i class="fa-solid fa-fire"></i>
          </div>
          <span class="ms-3 title">Calories</span>
        </div>
        <span class="value">${Meals[M].nutrations[1]} kcal</span>
      </div>
    </div>

    <!-- Protein -->
    <div class="col-md-6">
      <div class="stat-card d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
          <div class="icon bg-blue">
            <i class="fa-solid fa-dumbbell"></i>
          </div>
          <span class="ms-3 title">Protein</span>
        </div>
        <span class="value">${Meals[M].nutrations[2]}g</span>
      </div>
    </div>

    <!-- Carbohydrates -->
    <div class="col-md-6">
      <div class="stat-card d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
          <div class="icon bg-yellow">
            <i class="fa-solid fa-wheat-awn"></i>
          </div>
          <span class="ms-3 title">Carbohydrates</span>
        </div>
        <span class="value">${Meals[M].nutrations[3]}g</span>
      </div>
    </div>

    <!-- Fat -->
    <div class="col-md-6">
      <div class="stat-card d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
          <div class="icon bg-red">
            <i class="fa-solid fa-droplet"></i>
          </div>
          <span class="ms-3 title">Fat</span>
        </div>
        <span class="value">${Meals[M].nutrations[4]}g</span>
      </div>
    </div>

    <!-- Fiber -->
    <div class="col-md-6">
      <div class="stat-card d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
          <div class="icon bg-green">
            <i class="fa-solid fa-seedling"></i>
          </div>
          <span class="ms-3 title">Fiber</span>
        </div>
        <span class="value">${Meals[M].nutrations[5]}g</span>
      </div>
    </div>

    <!-- Sodium -->
    <div class="col-md-6">
      <div class="stat-card d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
          <div class="icon bg-pink">
            <i class="fa-solid fa-cube"></i>
          </div>
          <span class="ms-3 title">Sodium</span>
        </div>
        <span class="value">${Meals[M].nutrations[6]}mg</span>
      </div>
    </div>

  </div>
</div>`

    nutrition.innerHTML=nutri;
 }


 function Tip(M){
    let tip ="";
    for(let i=0;i<Meals[M].Tips.length;i++){
        tip+= `<div class="Tips d-flex p-1 ps-3 gap-1 justify-content-start align-items-center">
                    <div class="ingredient " id="Tip"><i class="fa-solid fa-check fa-sm" style="color: rgb(255, 255, 255);"></i></div>
                    <p class="pt-3 " id="TipText">${Meals[M].Tips[i]}</p>
                </div>`
    }
    Tips.innerHTML=tip;
 }

