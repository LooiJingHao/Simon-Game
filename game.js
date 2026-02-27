var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var current_color;
var game_status = false;
var level = 0;
var game_continue = false;



$(document).keydown(function(){
    if(!game_status){
        userClickedPattern.length = 0;
        game_status = true;
        incrermentlevel();
        $('h1').text('Level 1');
        nextSequence();
        
    }
}
)



function checkAnswer() {
    for (var i = 0; i < userClickedPattern.length; i++) {
        
        if (gamePattern[i] !== userClickedPattern[i]) {
            return false; 
        }
    }
    return true; 
}

function startOver(){
    if(!game_continue){
        game_status = false;
        gamePattern.length = 0;
        userClickedPattern.length = 0
        level = 0;
        $('h1').text(`Game Over, Press Any Key To Restart`);
        $(`body`).addClass('game-over');
        playSound("wrong");
        setTimeout(function(){
            $(`body`).removeClass('game-over');
        }, 200)
    }
}


$('.btn').on('click', function(){
    current_color = $(this).attr("id");
    userClickedPattern.push(current_color);
    animatedPress(current_color);
    playSound(current_color);
    
    game_continue = checkAnswer();

    startOver();


    if(gamePattern.length == userClickedPattern.length && game_continue == true){
    setTimeout(function(){
         while(game_continue == true){
            userClickedPattern.length = 0;
            nextSequence();
            incrermentlevel()
            $('h1').text(`Level ${level}`);
            game_continue = false;
        
            }
    }, 1500)
}
})



function incrermentlevel(){
    level += 1; 
}

function nextSequence(){
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColor = buttonColours[randomNumber];
    gamePattern.push(randomChosenColor);
    animatedPress(randomChosenColor);
    playSound(randomChosenColor);
}


function playSound(color){
    var audio = new Audio(`./sounds/${color}.mp3`)
    $(`.${color}`).fadeOut('fast').fadeIn('fast');
    audio.play();
}


function animatedPress(currentColor){
    $(`.${currentColor}`).addClass("pressed");
    setTimeout(function(){$(`.${currentColor}`).removeClass("pressed")}, 100)
}
