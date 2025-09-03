const apiKey = "ilJEsshVPvtwn4jMOawWBw==QW0mOfVSamOMOpOd";
const apiUrl = "https://api.api-ninjas.com/v1/quotes";
const paraqoute = document.querySelector(".paraqoute");

const qouteauthor = document.querySelector(".qouteauthor");
async function getQuote() {
  try {
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: { "X-Api-Key": apiKey },
    });

    const data = await response.json();

    paraqoute.innerHTML = data[0].quote;
    qouteauthor.innerHTML = data[0].author;
  } catch (error) {
    console.error("Error fetching quote:", error);
  }
}

getQuote();
