const categoryContainer = document.getElementById("categori-container");
const plantsContainer = document.getElementById("plant-container");
const addCart = document.getElementById("cart");

const loadTotalPlants = () => {
  fetch(`https://openapi.programming-hero.com/api/plants`)
    .then((res) => res.json())
    .then((data) => {
      const allPlants = data.plants;
      showTotalPlants(allPlants);
    });
};

const showTotalPlants = (allPlants) => {
  plantsContainer.innerHTML = "";

  allPlants.forEach((plant) => {
    const plantsDiv = document.createElement("div");
    plantsDiv.innerHTML = `<section id="card" class="">
            <div class="card bg-base-100 h-[400px]  shadow-sm p-2">
              <figure>
                <img class="img-fluid"
                  src="${plant.image}"
                  
                />
              </figure>
              <div class="">
                <h2 class="font-semibold">${plant.category}</h2>
                <p class="text-xs">
                  ${plant.description}
                </p>
                <div class="flex justify-between mt-auto items-center">
                  <div
                    class="bg-[#dcfce7] rounded-xl px-2 text-xs my-2 text-[#15803d] font-semibold"
                  >
                    ${plant.name}
                  </div>
                  <div class="font-semibold"><span class="font-extrabold">৳</span>${plant.price}</div>
                </div>
              </div>
              <button class="bg-[#15803d] w-full mt-auto rounded-4xl  text-white py-3">
                Add to Cart
              </button>
            </div>
          </section>`;
    plantsContainer.appendChild(plantsDiv);
  });
};

const loadCategory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      const cetagories = data.categories;
      showCategory(cetagories);
    });
};

const showCategory = (cetagories) => {
  categoryContainer.innerHTML = "";
  cetagories.forEach((cetagorie) => {
    categoryContainer.innerHTML += `
        <li onclick=" loadPlantsByCategory(${cetagorie.id})" id="${cetagorie.category_name}" class=" hover:bg-[#15803d] hover:text-white hover:rounded-xs px-2 py-1">${cetagorie.category_name}</li>
        `;
  });
  categoryContainer.addEventListener("click", (r) => {
    const allLi = document.querySelectorAll("li");
    allLi.forEach((li) => {
      li.classList.remove("bg-[#15803d]");
    });

    if (r.target.localName === "li") {
      r.target.classList.add("bg-[#15803d]");
    }
  });
};

const loadPlantsByCategory = (plantId) => {
  fetch(`https://openapi.programming-hero.com/api/category/${plantId}`)
    .then((res) => res.json())
    .then((data) => {
      showPlant(data.plants);
    });
};

const showPlant = (plants) => {
  plantsContainer.innerHTML = "";

  plants.forEach((plant) => {
    plantsContainer.innerHTML += `
   <section id="card" class="">
            <div class="card bg-base-100 h-[400px]  shadow-sm p-2">
              <figure>
                <img class="img-fluid"
                  src="${plant.image}"
                  
                />
              </figure>
              <div class="">
                <h2 class="font-semibold">${plant.category}</h2>
                <p class="text-xs">
                  ${plant.description}
                </p>
                <div class="flex justify-between mt-auto items-center">
                  <div
                    class="bg-[#dcfce7] rounded-xl px-2 text-xs my-2 text-[#15803d] font-semibold"
                  >
                    ${plant.name}
                  </div>
                  <div class="font-semibold"><span class="font-extrabold">৳</span>${plant.price}</div>
                </div>
              </div>
              <button class="bg-[#15803d] w-full mt-auto rounded-4xl  text-white py-3">
                Add to Cart
              </button>
            </div>
          </section>
    `;
  });
};

plantsContainer.addEventListener("click", (e) => {
  if (e.target.innerText === "Add to Cart") {
  }
});

loadCategory();

loadTotalPlants();
