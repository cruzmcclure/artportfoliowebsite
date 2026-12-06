
const art = [
    {
        id: 1,
        title: 'Imu',
        image: 'images/imu.jpg',
        Materials: 'Acrylic on Canvas',
        size: '12x12',
        price: 1000
        
    },
    {
        id: 2,
        title: 'doodles',
        image: 'images/doodles.jpg',
        Materials: 'Watercolor on Paper',
        size: '8x8',
        price: 500
    },
];
const displaySlides = [
   {
        id: 1,
        image: 'images/pickle.jpg',

   },
   {
        id: 2,
        image: 'images/images-w1400.png',
   }
]
const auctionArt = [
    {
        id: 1,
        title: 'auction1',
        image: 'images/evaauction.png',
        price: '$200'
    },
    {
        id: 2,
        title: 'auction2',
        image: 'images/doodles.jpg',
        price: '$250'
    }
];
const artList = document.getElementById('art-list');

if(artList) {
        art.forEach((art) => {
            const card = document.createElement('div');
            card.classList.add('art-card');

            card.innerHTML = `
                <a href="art.html?id=${art.id}">
                    <img src="${art.image}" alt="${art.title}">
                
                    <div class="container">
                        <h3>${art.title}</h3>
                        <p>$${(selectedArt.price / 100).toFixed(2)}</p>
                    </div>
                </a>
            `;
            artList.appendChild(card);
        });
}

const artdetails = document.getElementById('art-details');
const params = new URLSearchParams(window.location.search);
const artId = Number(params.get('id'));
const selectedArt = art.find((art) => art.id == artId);

if (selectedArt) {
    artdetails.innerHTML = `
        <div class="art-details">
        
            <img src="${selectedArt.image}" alt="${selectedArt.title}">
       
            <div class="container">  
                    <h2>${selectedArt.title}</h2>   
                    <p>${selectedArt.Materials}</p>
                    <p>${selectedArt.size}</p>
                    <p>$${(selectedArt.price / 100).toFixed(2)}</p>
                    <button id="buy-now-button">Add to Cart</button>
            </div>
        </div>
      
    `;
}
const auctionList = document.getElementById('auction-list');

if(auctionList) {
        auctionArt.forEach((auction) => {
            const card = document.createElement('div');
            card.classList.add('auction-card');

            card.innerHTML = `
                <a href="auction.html?id=${auction.id}">
                    <img src="${auction.image}" alt="${auction.title}">
                
                    <div class="container">
                        <h4>${auction.title} ${auction.price}</h4>
                     
                    </div>
                </a>
            `;
            auctionList.appendChild(card);
        });
}

const auctiondetails = document.getElementById('auction-details');

const auctionId = Number(params.get('id'));
const selectedAuction = auctionArt.find((auction) => auction.id == auctionId);

if (selectedAuction) {
    auctiondetails.innerHTML = `
        <div class="auction-details">
        
            <img src="${selectedAuction.image}" alt="${selectedAuction.title}">
       
            <div class="container">  
                    <h2>${selectedAuction.title}</h2>   
                    <p>${selectedAuction.price}</p>
            </div>
        </div>
      
    `;
}

const slideshow = document.getElementById('slideshow');

if(slideshow) {
    displaySlides.forEach((slide) => {
        const img = document.createElement('img');
        img.src = slide.image;
        img.alt = `Slide ${slide.id}`;
        slideshow.appendChild(img);
    });

    let slideIndex = 0;

    showSlides();

    function showSlides() {
        for (let i = 0; i < displaySlides.length; i++) {
            slideshow.children[i].style.display = 'none';
        }
        
        slideIndex++;
        if (slideIndex > displaySlides.length) {
            slideIndex = 1;
        }
        slideshow.children[slideIndex - 1].style.display = 'block';
        setTimeout(showSlides, 5000); // Change slide every 5 seconds
    }
}   

