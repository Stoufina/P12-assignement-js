// je recupere les parametres dans le document
const params = new URLSearchParams(document.location.search)

// je tente de recuperer l'id
const productId = params.get("id")
console.log(productId)

fetch(`data/smartphones/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;
  //  une fois que j'ai mon products , je filtre pour ne garder que LE smartphone que je souhaite afficher
    //je prends les smartphones un par un 
    products.forEach(smartphone => {
    // si toi smartphone tu as l'id qui m'interesse je t'affiche
    if(productId == smartphone.id ){
        // je t'affiche
        afficherLesSmarphones(smartphone)
    }
  });
  
});







// role : afficher les details du produit dans une section
// parametre : s, l'object smartphone qui m'interesse 
// retour : rien 

function afficherLesSmarphones(s){
// recuperer la bonne section dans le document
let sectionSmartphone = document.querySelector("#infos")
// je construis mon template de product.html

let listeDesImages =""
s.images.forEach(image=>{
    listeDesImages+= `<img src="${image}">`
})

let template = `
    <section class="product-gallery" aria-label="Images du produit">        
        <div class="product-main-image">
          <img src="${s.thumbnail}" alt=${s.title}, vue principale">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
         ${listeDesImages}
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">${s.brand}</p>
        <h1 id="product-title">${s.title}</h1>

        <div class="product-rating" aria-label="Note : 2,83 sur 5">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>${s.rating}</span>
        </div>

        <p class="product-price">${s.price}€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ${s.stock} disponibles</p>
        <p class="product-short-description">${s.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1">
          </div>
          <button class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : ${s.id}
        </section `
        // je l'ajoute a ma section
    sectionSmartphone.innerHTML = template
}