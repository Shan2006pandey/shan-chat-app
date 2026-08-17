const socket = io();

const nameInput = document.getElementById("name");
const joinBtn = document.getElementById("joinBtn");
const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");

let username = "";
joinBtn.addEventListener("click",
    function(){
        username = nameInput.value.trim();
        if(username === ""){
            alert("Enter Your Name");
            return;
        }
        alert("You Joined as"+username);
    }
);

sendBtn.addEventListener("click",
    function(){
        const msg = messageInput.value.trim();
        if(msg === "")
            {
            alert("Please Write Message");
            messageInput.focus();
            return;
        }
        socket.emit("chat message",{
            name: username || "Anonymous",
            text: msg
        });
        messageInput.value ="";
    }
);

socket.on("chat message",
    function(data){
        const p = document.createElement("p");
        p.innerText = data.name +" : "+ data.text;
        chatBox.append(p);
    }
);