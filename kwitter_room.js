
const firebaseConfig = {
  apiKey: "AIzaSyBCYbJekSBCYRZrCImbLB9wjIwYXEEM8dc",
  authDomain: "kwitter-59567.firebaseapp.com",
  databaseURL: "https://kwitter-59567-default-rtdb.firebaseio.com",
  projectId: "kwitter-59567",
  storageBucket: "kwitter-59567.firebasestorage.app",
  messagingSenderId: "364495532443",
  appId: "1:364495532443:web:08c44184e487d395df713e",
  measurementId: "G-RM5SFEKM53"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

user_name = localStorage.getItem("user_name");

document.getElementById("user_name").innerHTML = "Bem-vindo(a) " + user_name + "!";

//função para criar a sala do firebase
function addRoom() {
  room_name = document.getElementById("room_name").value;

  firebase.database().ref("/").child(room_name).update({
    purpose: "adicionado nome da sala"
  });

  localStorage.setItem("room_name", room_name);
  
  windou.location = "kwitter_page.html";
}

function getData() {
  firebase.database().ref("/").on('value', function (snapshot) {
    document.getElementById("output").innerHTML = ""; snapshot.forEach(function (childSnapshot) {
      childKey = childSnapshot.key;
      Room_names = childKey;
      console.log("Nome da Sala - " + Room_names);
      row = "<div class='room_name' id=" + Room_names + " onclick='redirectToRoomName(this.id)' >#" + Room_names + "</div><hr>";
      document.getElementById("output").innerHTML += row;
    });
  });

}

getData()


//função que redireciona o usuário para a sala escolhida

function redirectToRoomName(name)
{
 console.log(name);
 localStorage.setItem("room_name", name);
   window.location = "kwitter_page.html";
}

  function logout() {
  localStorage.removeItem("user_name");
  localStorage.removeItem("room_name");
    window.location = "index.html"; 

  }