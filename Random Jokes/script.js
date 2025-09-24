fetch("https://icanhazdadjoke.com/slack", {
    headers: {
        "Accept": "application/json"
    }
})
.then(response => response.json())
.then(jsonData => {
    console.log(jsonData); // Debug: check actual structure

    const jokeText = jsonData.attachments?.[0]?.text || "No joke found!";
    const jokeElement = document.getElementById('jokeElement');

    if (jokeElement) {
        jokeElement.innerHTML = jokeText;
    } else {
        console.error("Element with ID 'jokeElement' not found.");
    }
})
.catch(error => console.error("Error fetching joke:", error));