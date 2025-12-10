const message = `Nan, maybe this is sudden,  
maybe you didn’t expect it or something.  
But, sorry, I think I was tired of just keeping this inside.  
I’ve been feeling really comfortable around you these past few days,  
and I feel like if I keep it bottled up, it won’t be good.  
And if I say it out loud, I’m kinda scared it might make things awkward between us.  

So yeah, I just wanna say,  
I like you.  
I mean, I have feelings for you.  

Then, if you feel the same,  
or whatever,  
just reply to me on WhatsApp.  
I’ll be waiting.
.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}