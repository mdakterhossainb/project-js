const searchbtn = () => {
    const query = document.querySelector(".search").value;
    fetch(`www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    .then((res) => res.json())
    .then((data) => console.log());
};
