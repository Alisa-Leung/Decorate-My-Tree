const firebaseConfig = {
  apiKey: "AIzaSyAdQGvF6dMq5f0WOrK2cpUxwqrpL8i5ZJQ",
  authDomain: "christmastree-6fe60.firebaseapp.com",
  databaseURL: "https://christmastree-6fe60-default-rtdb.firebaseio.com",
  projectId: "christmastree-6fe60",
  storageBucket: "christmastree-6fe60.firebasestorage.app",
  messagingSenderId: "347416533285",
  appId: "1:347416533285:web:d40346bf5a9b5b5197a2cc"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("ornaments");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
const readBox = document.getElementById("readBox");
const readOrnament = document.getElementById("readOrnament");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let ornamentCount = 0;
let placing = false;

notebook.on("child_added", function(snapshot) {
    showOrnament(snapshot.val());
});

hangButton.addEventListener("click", function() {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function(event) {
    if (!placing) return;
    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='ornament']:checked").value;
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
    messageInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", function() {
    writeBox.close();
});

closeButton.addEventListener("click", function() {
    readBox.close();
})

function showOrnament(ornament) {
    const image = document.createElement("img");
    image.src = ornament.picture;
    image.className = "ornament";
    image.style.left = ornament.x + "%";
    image.style.top = ornament.y + "%";
    image.addEventListener("click", function() {
        readOrnament.src = ornament.picture;
        readMessage.textContent = ornament.message;
        readName.textContent = "from " + ornament.name;
        readBox.showModal();
    });
    tree.appendChild(image);
    ornamentCount = ornamentCount + 1;
    count.textContent = "ornaments: " + ornamentCount;
}

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}