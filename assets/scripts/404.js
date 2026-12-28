let caving = new URLSearchParams(window.location.search).getAll("cave");

var title = document.getElementById("lost");
var subtitle = document.getElementById("subtitle");
var back = document.getElementById("back");

var belowTitle = document.getElementById("belowTitle");
var page = document.getElementById("page");

// yes, these are the solutions. don't.
var bird = "bHVtaQ==";
var em = "ZW1pcmk=";
var number = "b3JpZ2luYWw=";
var odo = "ø";

if (caving.length == 1)
{
    let scrollers = Array.from(document.getElementsByClassName("individuals"));
    let scrollLeft = Array.from(document.getElementsByClassName("leftScroll"));
    let scrollRight = Array.from(document.getElementsByClassName("rightScroll"));
    caving[0] = caving[0].toLowerCase().trim();
    
    scrollers.forEach(el => el.style.display = "block");
    title.setAttribute("text", "You seem inquisitive.");
    subtitle.setAttribute("text", "Do you not know what you're doing?");

    if (caving[0] == "" || caving[0] == null) throw new Error("Do make a guess.");

    // unknown
    if (caving[0] != window.atob(bird) && caving[0] != window.atob(em) && caving[0] != window.atob(number) && caving[0] != odo)
    {
        scrollLeft.forEach(el => {
            el.innerHTML = "No, who is this?&nbsp;&nbsp;"
            el.classList.add("wrong");
        });
        throw new Error("No, who is this?");
    }

    // bird
    if (caving[0] == window.atob(bird))
    {
        scrollRight.forEach(el => {
            el.innerHTML = "The flightless bird.&nbsp;&nbsp;"
            el.classList.add("bird");
        });
        
        scrollLeft.forEach(el => {
            el.innerHTML = "Fragmented, inside its box of wonders.&nbsp;&nbsp;&nbsp;&nbsp;"
            el.classList.add("correct");
        });
    }
    
    // odo
    if (caving[0] == odo)
    {
        scrollRight.forEach(el => {
            el.innerHTML = "The formless core.&nbsp;&nbsp;"
            el.classList.add("odo");
        });

        scrollLeft.forEach(el => {
            el.innerHTML = "Fragmented, exploring the universe.&nbsp;&nbsp;&nbsp;&nbsp;"
            el.classList.add("correct");
        });
    }
        
    // em
    if (caving[0] == window.atob(em))
    {
        scrollRight.forEach(el => {
            el.innerHTML = "The girl who lost their world.&nbsp;&nbsp;"
            el.classList.add("em");
        });

        scrollLeft.forEach(el => {
            el.innerHTML = "Alone, among her people.&nbsp;&nbsp;&nbsp;&nbsp;"
            el.classList.add("wrong");
        });
    }

    // number
    if (caving[0] == window.atob(number))
    {
        scrollRight.forEach(el => {
            el.innerHTML = "The code who was left to rot.&nbsp;&nbsp;"
            el.classList.add("number");
        });

        scrollLeft.forEach(el => {
            el.innerHTML = "Alone, helping others live.&nbsp;&nbsp;&nbsp;&nbsp;"
            el.classList.add("wrong");
        });
    }

    // anything correct
    title.setAttribute("text", "You seem alone.");
    subtitle.setAttribute("text", "Did you mean to go down this cave?");
    back.innerHTML = "If you're sure, click <a class='glowLink' href='https://ugdev.itch.io/caves'>HERE</a> and never look back."

    belowTitle.setAttribute("text", "Nothing good will come out of this.");
    page.setAttribute("text", "But you already knew that, didn't you?");
}