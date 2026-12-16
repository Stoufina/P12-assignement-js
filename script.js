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
    bouton.addEventListener("click", () => {
      // dans l'event listerner  : je remonte deux fois au parent
      let article = bouton.closest(".product-card")
      // j'affiche et je masque la classe qui permet d'afficher la couleur dans les boutons favoris
      article.classList.toggle("is-favorite")

    });



  })
  /*----------------------------------------
  GESTOIN DE LA LSITE DEROULANTE
  -------------------------------------------*/

  // filtre par catégorie : 
  // je recupere la liste déroulante qui permet de filtrer par categorie
  let categorieFilter = document.getElementById("sort-products")
  console.log(categorieFilter)
  categorieFilter.addEventListener("change", () => {
    console.log(categorieFilter.value)
    let telephone = TriParCategorie(products, categorieFilter.value)
    createProductCard(telephone)

  })
  
    /*----------------------------------------
  GESTOIN DE LA MARQUE SELECTIONNER
  -------------------------------------------*/
  let boutonMarque= document.querySelectorAll("#marque input")
  boutonMarque.forEach(marque => {
    // je leur pose un ecouteur d'evenement (change)
      marque.addEventListener("change", () =>{
      // je recupere ce qu'a choisi l'utilisateur
      let choixMarque = marque.value 
      // j'apelle ma fonction qui filtre par marque
      let telMarque = TriParMarque(products, choixMarque)
      // elle me renvoie le tableau avec tous les "iphone" par exemple
      // j'affiche le tableau
      createProductCard(telMarque)
      })
      
      
  });

    /*----------------------------------------
  GESTOIN DU PRODUIT RECHERCHER
  -------------------------------------------*/

      // filtre par nom (pendant que le visiteur tape)
        // je recupere la barre de recherche
        let recherche = document.getElementById("search-products")
        recherche.addEventListener("input", () => {
            let telephone = []
            products.forEach(elt => {
                if (elt.title.toLowerCase().includes(recherche.value.toLowerCase())) {
                    telephone.push(elt)
                }
            })
            createProductCard(telephone)
        })

});


// creer une carte avec les inforamtions du smartphone (image, nom, description etc..)
//parametre: product, le produit que on veut afficher
// retour : rien
function createProductCard(product) {
  // je recupere l'id qui correspond à la section concernée 
  let sectionproductsContainer = document.getElementById("productsContainer")

  sectionproductsContainer.innerHTML = ""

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

// role : trier le tableau de produit en fonction du choix de l'utilisateur
// parametre : tel ,le tableau de téléphone, et filtre la valeur du champs selectionné
// retour : le tableau filtré
function TriParCategorie(tel, filtre) {
  if (filtre === "price-ascending") {
    return tel.sort((a, b) => a.price - b.price)
  }
  else if (filtre === "price-descending") {
    return tel.sort((a, b) => b.price - a.price)
  }
  else if (filtre === "rating-ascending") {
    return tel.sort((a, b) => a.rating - b.rating)
  }
  else if (filtre === "rating-descending") {
    return tel.sort((a, b) => b.rating - a.rating)
  }
  else if (filtre === "alphabetical") {
    return tel.sort((a, b) => a.localeCompare(b.title, "fr"))
  }
  else {
    return tel
  }
}

// role : trier le tableau de produit en fonction du choix de l'utilisateur
// parametre : tel ,le tableau de téléphone, et marque la valeur du champs selectionné
// retour : la marque filtré
function TriParMarque(tel, marque){
  return tel.filter(t => t.brand === marque)
}
