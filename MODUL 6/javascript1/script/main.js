var myImage = document.querySelector('img');

myImage.onclick = function () {
    var mySrc = myImage.getAttribute('src');
    if (mySrc === 'images/gambar2.png') {
        myImage.setAttribute('src', 'images/firefox-icon.png');
    } else {
        myImage.setAttribute('src', 'images/gambar2.png');
    }
};
var myButton = document.querySelector('button');
var myHeading = document.querySelector('h1');

function setUserName() {
    var myName = prompt('Masukkan nama Anda.');
    localStorage.setItem('name', myName);
    myHeading.innerHTML = 'Selamat datang, ' + myName;
}

if (!localStorage.getItem('name')) {
    setUserName();
} else {
    var storedName = localStorage.getItem('name');
    myHeading.innerHTML = 'Selamat datang, ' + storedName;
}

myButton.onclick = function () {
    setUserName();
}