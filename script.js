const BASE_URL = "https://open.er-api.com/v6/latest"; // No API key needed
const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector ("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg = document.querySelector(".msg");



for(let select of dropdown) {
    for(currCode in countryList) {
        let newOption = document.createElement("option"); 
        newOption.innerText = currCode;
        newOption.value= currCode;
        if(select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        }
        if(select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}


const updateExchangeRate =  async () =>{
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    const URL = `${BASE_URL}/${fromCurr.value}`;
    
    try {
        msg.innerText = "Fetching rates...";
        let response = await fetch(URL);
        let data = await response.json();
        
        if (data.result === "success") {
        let rate = data.rates[toCurr.value];
        let finalAmount = (amtVal * rate).toFixed(2);
        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
        } else {
        throw new Error(data["error-type"] || "Failed to fetch rates");
        }
    } catch (error) {
        console.error("Error:", error);
        msg.innerText = "Error fetching data. Try again later.";
    }
}

const updateFlag = (element) => {
    let currCode=element.value;
    console.log(currCode);
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}
btn.addEventListener("click" , (evt) => {
    evt.preventDefault(); // to remove the automatic working of form from button(means button is clicked then the page is reloaded so by using this it will prevent from this);
    updateExchangeRate();
});

window.addEventListener("load" , () => {
    updateExchangeRate();
})
