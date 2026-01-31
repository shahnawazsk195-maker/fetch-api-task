const btn = document.getElementById("btn");
const result = document.getElementById("result");
const loading = document.getElementById("loading");

btn.addEventListener("click", fetchQuote);

function fetchQuote() {
    loading.classList.remove("hide");
    result.innerHTML = "";

    fetch("https://api.quotable.io/random")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(data => {
            loading.classList.add("hide");
            result.innerHTML = `
            <h3>"${data.content}"</h3>
            <p>- ${data.author}</p>
            `
                ;
        })
        .catch (error => {
        loading.classList.add("hide");
        result.innerHTML = "X Error fetching data";
        console.log(error);
    });
}