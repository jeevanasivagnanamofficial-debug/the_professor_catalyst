const submitBtn = document.getElementById("submitBtn");
const projectFeed = document.getElementById("projectFeed");

submitBtn.addEventListener("click", () => {

  const inputs = document.querySelectorAll("input");
  const textarea = document.querySelector("textarea");

  const name = inputs[0].value;
  const title = inputs[1].value;
  const description = textarea.value;

  if(name === "" || title === "" || description === ""){
    alert("Fill all fields.");
    return;
  }

  const card = document.createElement("div");
  card.classList.add("feed-card");

  card.innerHTML = `
    <h4>${title}</h4>
    <p><strong>By:</strong> ${name}</p>
    <p>${description}</p>
  `;

  projectFeed.prepend(card);

  inputs[0].value = "";
  inputs[1].value = "";
  textarea.value = "";

});