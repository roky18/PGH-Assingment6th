const categoryContainer = document.getElementById("categori-container");

const loadCategory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      // console.log(data.categories);
      const cetagories = data.categories;
      cetagories.forEach((cetagorie) => {
        // console.log(cetagorie.category_name);
        categoryContainer.innerHTML += `
        <li class="hover:bg-[#15803d] hover:text-white hover:rounded-xs py-2">${cetagorie.category_name}</li>
        `;
      });
    });
};

loadCategory();
