
// Hardcoded products data
const products = [
    {
        id: 1,
        name: 'Premium Laptop',
        description: 'High-performance laptop for all your computing needs',
        price: 65999,
        category: 'Electronics',
        imageurl: 'new pics/laptop-5673901_1280.jpg'
    },
    {
        id: 2,
        name: 'Professional DSLR Camera',
        description: 'Capture life\'s moments in stunning detail',
        price: 49999,
        category: 'Electronics',
        imageurl: 'new pics/nikon-8388022_640.jpg'
    },
    {
        id: 3,
        name: 'Wireless Earphones',
        description: 'Crystal clear sound with wireless freedom',
        price: 2999,
        category: 'Electronics',
        imageurl: 'new pics/earphones-5598952_640.jpg'
    },
    {
        id: 4,
        name: 'Premium Headphones',
        description: 'Immersive audio experience with noise cancellation',
        price: 4999,
        category: 'Electronics',
        imageurl: 'new pics/headphone-3722950_1280.jpg'
    },
    {
        id: 5,
        name: 'Casual Shirt Collection',
        description: 'Comfortable and stylish casual shirts',
        price: 1499,
        category: 'Clothing',
        imageurl: 'new pics/shirts-428618_640.jpg'
    },

    {
        id: 6,
        name: 'Fashion Collection',
        description: 'Latest fashion trends for the season',
        price: 2999,
        category: 'Clothing',
        imageurl: 'new pics/fashion-1979136_640.jpg'
    },
    {
        id: 7,
        name: 'Audio System',
        description: 'Premium sound system for your home',
        price: 8999,
        category: 'Electronics',
        imageurl: 'new pics/audio-7276511_640.jpg'
    },
    {
        id: 8,
        name: 'Apple MacBook',
        description: 'Powerful and sleek Apple laptop',
        price: 129999,
        category: 'Electronics',
        imageurl: 'new pics/apple-1867461_1280.jpg'
    },
    {
        id: 8,
        name: 'Apple MacBook',
        description: 'Powerful and sleek Apple laptop',
        price: 129999,
        category: 'Clothing',
        imageurl: 'https://cdn.pixabay.com/photo/2017/09/13/18/06/babys-bootees-2746390_640.jpg'
    }
];

function loadProducts() {
    try {
        // Get references to product containers
        const trendingList = document.getElementById("trending-products");
        const clothingList = document.getElementById("clothing-products");
        const electronicsList = document.getElementById("electronics-products");

        trendingList.innerHTML="";
        clothingList.innerHTML="";
        electronicsList.innerHTML="";

        products.forEach((product) => {
            let productCard = `
                    <div class="col-lg-4 col-md-6">
                        <div class="card h-100">
                            <img src="${product.imageurl}" class="card-img-top" alt="${product.name}">
                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title">${product.name}</h5>
                                <p class="card-text">${product.description}</p>
                                <p class="price"><strong>₹${product.price}</strong></p>
                                <button class="btn btn-primary mt-auto"
                                onclick="addToCart(${product.id}, '${product.name}',${product.price},'${product.imageurl}')">
                                Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
            `;

            if(product.category==="Clothing")
            {
                clothingList.innerHTML+= productCard;
            }
            else if(product.category==="Electronics")
            {
                electronicsList.innerHTML+= productCard;
            }
            else{
                trendingList.innerHTML+= productCard;
            }
        });

    }
    catch(error)
    {
        console.log("Erorr fetching products:",error);
        
    }
   
}
