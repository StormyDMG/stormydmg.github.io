function sendAlert() {
    alert("Hello, world!");
    document.getElementById("textBox1").style.fontSize = "24pt";
}

function toggleFancy() {
    document.getElementById("textBox1").style.fontWeight = "bold";
    document.getElementById("textBox1").style.color = "blue";
    document.getElementById("textBox1").style.textDecoration = "underline";
}

function toggleBoring() {
    document.getElementById("textBox1").style.fontWeight = "normal";
    document.getElementById("textBox1").style.color = "initial";
    document.getElementById("textBox1").style.textDecoration = "initial";
}

function toggleMoo() {
    var textBox = document.getElementById("textBox1");
    textBox.value = textBox.value.toUpperCase().split(".").join("-MOO.");
}