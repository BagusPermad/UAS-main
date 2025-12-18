// Contoh mengambil data dari NewsAPI
const apiKey = "API_KEY_ANDA";
const url = `https://newsapi.org/v2/top-headlines?country=id&apiKey=${apiKey}`;

fetch(url)
  .then((response) => response.json())
  .then((data) => {
    console.log(data.articles);
    // Tampilkan di HTML
  });
