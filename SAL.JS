
// A1
document.getElementById("mainTitle").innerText = "Welcome to JavaScript DOM";
// A2
document.getElementById("introText").textContent = "Practice DOM manipulation today.";
// A3
document.getElementById("messageBox").innerHTML = "<strong>Learning JavaScript is fun!</strong>";
// A4
document.getElementById("learnLink").setAttribute("class", "highlight");
// A5 (getAttribute gives the href exactly as written in the HTML)
const link = document.getElementById("learnLink");
document.getElementById("linkText").textContent = link.getAttribute("href");
// ===== B. CSS styles =====
// B1
document.getElementById("aboutText").style.color = "blue";
// B2
document.getElementById("noticeBox").style.backgroundColor = "lightgreen";
// B3
const cards = document.getElementsByClassName("card");
for (const card of cards) {
  card.style.border = "3px dashed black";
}
// B4
const headings = document.getElementsByTagName("h2");
for (const heading of headings) {
  heading.style.fontStyle = "italic";
}
// B5
document.querySelector("li.skill").style.color = "red";
// B6
document.querySelectorAll("li.skill").forEach(skill => {
  skill.style.margin = "10px";
});
// ===== C. Adding, removing, replacing =====
// C1
const python = document.createElement("li");
python.textContent = "Python";
document.getElementById("skillList").appendChild(python);
// C2
const noteBox = document.getElementById("noteBox");
const oldNote = document.getElementById("oldNote");
noteBox.removeChild(oldNote);
// C3
const updateBox = document.getElementById("updateBox");
const oldMessage = document.getElementById("oldMessage");
const newMessage = document.createElement("p");
newMessage.textContent = "Registration is now open.";
updateBox.replaceChild(newMessage, oldMessage);
// C4
const skillList = document.getElementById("skillList");
const cssSkill = document.getElementById("cssSkill");
const git = document.createElement("li");
git.textContent = "Git";
skillList.insertBefore(git, cssSkill);
// ===== D. Additional practice =====
// D1 (textContent shows any tags as plain text)
const box = document.getElementById("messageBox");
document.getElementById("linkText").textContent = box.innerHTML;
// D2
document.getElementById("learnLink").style.textDecoration = "none";
// D3
document.querySelector("p").textContent = "Welcome, web developers!";
// D4
document.querySelectorAll("div.card").forEach(card => {
  card.style.backgroundColor = "lightblue";
});
// D5
const paragraphs = document.getElementsByTagName("p");
for (const p of paragraphs) {
  p.style.margin = "10px";
}
// D6
const info = document.createElement("p");
info.textContent = "We offer beginner-friendly courses.";
document.getElementById("aboutSection").appendChild(info);
// D7
document.getElementById("jsSkill").remove();
// D8
document.querySelector("div.card").remove();
// D9
const list = document.getElementById("skillList");
const htmlSkill = document.getElementById("htmlSkill");
const webDesign = document.createElement("li");
webDesign.textContent = "Web Design";
list.replaceChild(webDesign, htmlSkill);
// D10
const parent = document.getElementById("updateBox");
const oldMsg = document.getElementById("oldMessage");
const important = document.createElement("p");
important.textContent = "Important update!";
parent.insertBefore(important, oldMsg);