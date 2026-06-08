function getAdvice() {

    fetch(`https://api.adviceslip.com/advice?t=${Date.now()}`)

        .then(response => response.json())

        .then(data => {

            document.getElementById("advice").textContent =
                data.slip.advice;

            document.getElementById("id").textContent =
                "Slip ID: " + data.slip.id;

            
            const colors = ["red", "blue", "green", "purple", "black"];

            document.getElementById("advice").style.color =
                colors[Math.floor(Math.random() * colors.length)];

        })

        .catch(error => console.log(error));
}