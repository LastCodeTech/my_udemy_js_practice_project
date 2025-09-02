let randomNumber1 = Math.random()*6;
randomNumber1=Math.floor(randomNumber1 + 1);

let random_dice_image = 'dice'+randomNumber1+'.png';
let random_dice_image_source = 'images/'+random_dice_image;
let image1=document.querySelectorAll('img')[0];
image1.setAttribute('src',random_dice_image_source);

//document.querySelector(images/dice6.png).setAttribute('href',randomNumber1');
let randomNumber2=Math.random()*6;
randomNumber2=Math.floor(randomNumber2 + 1);
let random_dice_image2='dice'+randomNumber2+'.png';
let image2=document.querySelectorAll('img')[1];
let random_dice_image2_source='images/'+random_dice_image2;
image2.setAttribute('src',random_dice_image2_source);
let text = document.querySelector('h1');
if(randomNumber1>randomNumber2){
    text.textContent='player 1 won ';
}
else if(randomNumber2>randomNumber1){
text.textContent='player 2 won ';
}
else{
    text.textContent='Draw';
}


