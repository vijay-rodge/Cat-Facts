let url = "https://catfact.ninja/fact";

async function getFacts() {
    try {
        let res = await axios.get(url);
        return res.data.fact;
        

    }catch (err) {
        console.log("ERROR - ", err);
        return "no fact found";
    }
}

document.addEventListener("DOMContentLoaded", function () {

  const toggle = document.querySelector(".theme-switch__checkbox");
  const btn = document.querySelector("button");

  if (!toggle) {
    console.log("Toggle not found");
  }

  if (!btn) {
    console.log("Button not found");
  }

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    if (toggle) toggle.checked = true;
  }

  // Toggle theme on checkbox change
  if (toggle) {
    toggle.addEventListener("change", function () {
      document.body.classList.toggle("dark");
      
      if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
      } else {
        localStorage.setItem("theme", "light");
      }
    });
  }

  // Button click listener
  if (btn) {
    btn.addEventListener("click", async() => {
      // Disable button and show loading state
      btn.disabled = true;
      btn.innerText = "Loading...";
      
      let fact = await getFacts();
      console.log("fact = ", fact);
      let p = document.querySelector("#result");
      if (p) {
        p.innerText = fact;
      }
      
      // Re-enable button and restore text
      btn.disabled = false;
      btn.innerText = "Get New Fact";
    });
  }

});





