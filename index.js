const drop = document.querySelectorAll("#dropDown select");
for (let select of drop) {
  for (key in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = key;
    newOption.value = key;
    select.appendChild(newOption);
  }
  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
}
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newsrc;
};

document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const am = document.getElementById("amount").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  console.log(to,"to")

  const api = `https://v6.exchangerate-api.com/v6/13afa76be66f7b24db7ac3e3/latest/${from}`;
  let call = await fetch(api);
  let data = await call.json();
  document.querySelectorAll(".error-msg").forEach((el) => el.remove());
  if (am.length == 0) {
    const para = document.createElement("p");
    para.innerHTML = `You need to fill amount`;
    para.style.color = "red";
    para.classList.add("error-msg");
    document.getElementById("input").appendChild(para);
    return;
  }
  let c = am * data.conversion_rates[to];

  document.getElementById("output").innerHTML = c;
  document.getElementById("massage").innerHTML = `1 ${from} = ${data.conversion_rates[to]} ${to}`;
});
