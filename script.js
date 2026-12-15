const folderName = "smartphones";
let products;
fetch(`data/smartphones/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  //j'affiche les cartes a partir de la variable products qui a les informations du fichier products.json
  createProductCard(products)

  // je recupere tous les boutons de favoris dans le document (classe speciale)
  // let boutons
  
 let boutonFavori = document.querySelectorAll(".favorite-button")

  boutonFavori.forEach(bouton => {
    // pour chacun des bouton je pose un ecouteur d'evenement click
  bouton.addEventListener("click", () =>{
    // dans l'event listerner  : je remonte deux fois au parent
  let article = bouton.closest(".product-card")
  // j'affiche et je masque la classe qui permet d'afficher la couleur dans les boutons favoris
  article.classList.toggle("is-favorite")
  });
  
  })
  
});


// creer une carte avec les inforamtions du smartphone (image, nom, description etc..)
//parametre: product, le produit que on veut afficher
// retour : rien
function createProductCard(product) {
  // je recupere l'id qui correspond à la section concernée 
  let sectionproductsContainer = document.getElementById("productsContainer")



  product.forEach(products => {
    // je construit mon bout de template
    let template = ` 
        <article class="product-card">
          <a href="product.html?id=${products.id}" class="product-link">
            <div class="product-image">
              <img src="${products.thumbnail}" alt="">

            </div>
            <div class="product-info">
              <p class="product-brand">${products.brand}</p>
              <h3>${products.title}</h3>
              <p class="product-description">${products.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i>${products.rating}</span>
                <span class="product-stock">${products.stock}</span>
              </div>
              <p class="product-price">${products.price} €</p>
            </div>
          </a>
          <!-- Boutton des favoris -->
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        </article>`
    // je l'ajoute a ma section
    sectionproductsContainer.innerHTML += template
  });

}