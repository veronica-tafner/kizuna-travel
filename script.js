const title = document.getElementById("destination-title");

if (title) {
    title.textContent = "Explore Asia with Kizuna Travel";
}


const button = document.getElementById("explore-button");

if (button) {
    button.addEventListener("click", function() {
        window.location.href = "destinations.html";
    });
}


const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your travel request has been received.");

    });
}

const itineraryButton = document.getElementById("japan-itinerary-1");

const itineraryDetails = document.getElementById("itinerary-details-1");

if (itineraryButton && itineraryDetails) {

    itineraryButton.addEventListener("click", function() {

        if (itineraryDetails.innerHTML !== "") {

            itineraryDetails.innerHTML = "";
            itineraryButton.textContent = "View itinerary";

        } else {

            itineraryDetails.innerHTML = `
                <div class="itinerary-details">

                    <h3>Tokyo & Mount Fuji — 7 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Tokyo</p>

                    <p><strong>Day 2:</strong> Explore Shibuya and Harajuku</p>

                    <p><strong>Day 3:</strong> Discover Asakusa and Tokyo's traditional side</p>

                    <p><strong>Day 4:</strong> Day trip to Mount Fuji</p>

                    <p><strong>Day 5:</strong> Explore Tokyo's modern neighbourhoods</p>

                    <p><strong>Day 6:</strong> Free day for shopping and personal activities</p>

                    <p><strong>Day 7:</strong> Departure</p>

                </div>
            `;

            itineraryButton.textContent = "Hide itinerary";

        }

    });

}


const itineraryButton2 = document.getElementById("japan-itinerary-2");

const itineraryDetails2 = document.getElementById("itinerary-details-2");

if (itineraryButton2 && itineraryDetails2) {

    itineraryButton2.addEventListener("click", function() {

        if (itineraryDetails2.innerHTML !== "") {

            itineraryDetails2.innerHTML = "";
            itineraryButton2.textContent = "View itinerary";

        } else {

            itineraryDetails2.innerHTML = `
                <div class="itinerary-details">

                    <h3>Tokyo, Kyoto & Osaka — 10 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Tokyo</p>

                    <p><strong>Day 2:</strong> Explore Shibuya and Harajuku</p>

                    <p><strong>Day 3:</strong> Visit Asakusa and Tokyo Skytree</p>

                    <p><strong>Day 4:</strong> Travel to Kyoto</p>

                    <p><strong>Day 5:</strong> Visit Fushimi Inari and traditional Kyoto</p>

                    <p><strong>Day 6:</strong> Discover Kyoto's temples and gardens</p>

                    <p><strong>Day 7:</strong> Day trip to Nara</p>

                    <p><strong>Day 8:</strong> Travel to Osaka</p>

                    <p><strong>Day 9:</strong> Explore Osaka and Dotonbori</p>

                    <p><strong>Day 10:</strong> Departure</p>

                </div>
            `;

            itineraryButton2.textContent = "Hide itinerary";

        }

    });

}


const itineraryButton3 = document.getElementById("japan-itinerary-3");

const itineraryDetails3 = document.getElementById("itinerary-details-3");

if (itineraryButton3 && itineraryDetails3) {

    itineraryButton3.addEventListener("click", function() {

        if (itineraryDetails3.innerHTML !== "") {

            itineraryDetails3.innerHTML = "";
            itineraryButton3.textContent = "View itinerary";

        } else {

            itineraryDetails3.innerHTML = `
                <div class="itinerary-details">

                    <h3>Japan: Tradition & Nature — 8 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Kyoto</p>

                    <p><strong>Day 2:</strong> Discover Kyoto's traditional temples</p>

                    <p><strong>Day 3:</strong> Visit Nara and its historic sites</p>

                    <p><strong>Day 4:</strong> Travel to Hakone</p>

                    <p><strong>Day 5:</strong> Explore Hakone and enjoy views of Mount Fuji</p>

                    <p><strong>Day 6:</strong> Discover local villages and natural landscapes</p>

                    <p><strong>Day 7:</strong> Return to Tokyo</p>

                    <p><strong>Day 8:</strong> Departure</p>

                </div>
            `;

            itineraryButton3.textContent = "Hide itinerary";

        }

    });

}

const koreaButton1 = document.getElementById("korea-itinerary-1");
const koreaDetails1 = document.getElementById("korea-details-1");

if (koreaButton1 && koreaDetails1) {

    koreaButton1.addEventListener("click", function() {

        if (koreaDetails1.innerHTML !== "") {

            koreaDetails1.innerHTML = "";
            koreaButton1.textContent = "View itinerary";

        } else {

            koreaDetails1.innerHTML = `
                <div class="itinerary-details">

                    <h3>Seoul & Modern Korea — 6 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Seoul</p>

                    <p><strong>Day 2:</strong> Explore Gyeongbokgung Palace and Bukchon Hanok Village</p>

                    <p><strong>Day 3:</strong> Discover Hongdae and Myeongdong</p>

                    <p><strong>Day 4:</strong> Explore Gangnam and visit N Seoul Tower</p>

                    <p><strong>Day 5:</strong> Discover Seoul's markets and local food</p>

                    <p><strong>Day 6:</strong> Departure</p>

                </div>
            `;

            koreaButton1.textContent = "Hide itinerary";

        }

    });

}


const koreaButton2 = document.getElementById("korea-itinerary-2");
const koreaDetails2 = document.getElementById("korea-details-2");

if (koreaButton2 && koreaDetails2) {

    koreaButton2.addEventListener("click", function() {

        if (koreaDetails2.innerHTML !== "") {

            koreaDetails2.innerHTML = "";
            koreaButton2.textContent = "View itinerary";

        } else {

            koreaDetails2.innerHTML = `
                <div class="itinerary-details">

                    <h3>Seoul, Gyeongju & Busan — 9 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Seoul</p>

                    <p><strong>Day 2:</strong> Discover Seoul's historic palaces</p>

                    <p><strong>Day 3:</strong> Explore Seoul's modern neighbourhoods</p>

                    <p><strong>Day 4:</strong> Travel to Gyeongju</p>

                    <p><strong>Day 5:</strong> Visit Bulguksa Temple and historic Gyeongju</p>

                    <p><strong>Day 6:</strong> Travel to Busan</p>

                    <p><strong>Day 7:</strong> Explore Haeundae Beach and the coast</p>

                    <p><strong>Day 8:</strong> Discover Gamcheon Culture Village and Busan</p>

                    <p><strong>Day 9:</strong> Departure</p>

                </div>
            `;

            koreaButton2.textContent = "Hide itinerary";

        }

    });

}


const koreaButton3 = document.getElementById("korea-itinerary-3");
const koreaDetails3 = document.getElementById("korea-details-3");

if (koreaButton3 && koreaDetails3) {

    koreaButton3.addEventListener("click", function() {

        if (koreaDetails3.innerHTML !== "") {

            koreaDetails3.innerHTML = "";
            koreaButton3.textContent = "View itinerary";

        } else {

            koreaDetails3.innerHTML = `
                <div class="itinerary-details">

                    <h3>Korea: Culture & Nature — 8 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Seoul</p>

                    <p><strong>Day 2:</strong> Discover traditional Seoul</p>

                    <p><strong>Day 3:</strong> Visit Nami Island</p>

                    <p><strong>Day 4:</strong> Travel towards Seoraksan</p>

                    <p><strong>Day 5:</strong> Explore Seoraksan National Park</p>

                    <p><strong>Day 6:</strong> Discover a traditional Korean village</p>

                    <p><strong>Day 7:</strong> Return to Seoul</p>

                    <p><strong>Day 8:</strong> Departure</p>

                </div>
            `;

            koreaButton3.textContent = "Hide itinerary";

        }

    });

}

/* China */

const chinaButton1 = document.getElementById("china-itinerary-1");
const chinaDetails1 = document.getElementById("china-details-1");

if (chinaButton1 && chinaDetails1) {

    chinaButton1.addEventListener("click", function() {

        if (chinaDetails1.innerHTML !== "") {

            chinaDetails1.innerHTML = "";
            chinaButton1.textContent = "View itinerary";

        } else {

            chinaDetails1.innerHTML = `
                <div class="itinerary-details">

                    <h3>Beijing & The Great Wall — 7 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Beijing</p>

                    <p><strong>Day 2:</strong> Explore the Forbidden City and Tiananmen Square</p>

                    <p><strong>Day 3:</strong> Visit the Temple of Heaven and traditional Beijing</p>

                    <p><strong>Day 4:</strong> Visit the Great Wall of China</p>

                    <p><strong>Day 5:</strong> Explore Beijing's historic neighbourhoods</p>

                    <p><strong>Day 6:</strong> Free day for shopping and local experiences</p>

                    <p><strong>Day 7:</strong> Departure</p>

                </div>
            `;

            chinaButton1.textContent = "Hide itinerary";

        }

    });

}


const chinaButton2 = document.getElementById("china-itinerary-2");
const chinaDetails2 = document.getElementById("china-details-2");

if (chinaButton2 && chinaDetails2) {

    chinaButton2.addEventListener("click", function() {

        if (chinaDetails2.innerHTML !== "") {

            chinaDetails2.innerHTML = "";
            chinaButton2.textContent = "View itinerary";

        } else {

            chinaDetails2.innerHTML = `
                <div class="itinerary-details">

                    <h3>Shanghai & Modern China — 8 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Shanghai</p>

                    <p><strong>Day 2:</strong> Explore The Bund and Shanghai's skyline</p>

                    <p><strong>Day 3:</strong> Discover Yu Garden and the Old City</p>

                    <p><strong>Day 4:</strong> Explore Shanghai's modern neighbourhoods</p>

                    <p><strong>Day 5:</strong> Discover local markets and traditional food</p>

                    <p><strong>Day 6:</strong> Free day for shopping and personal activities</p>

                    <p><strong>Day 7:</strong> Explore Shanghai's cultural attractions</p>

                    <p><strong>Day 8:</strong> Departure</p>

                </div>
            `;

            chinaButton2.textContent = "Hide itinerary";

        }

    });

}


const chinaButton3 = document.getElementById("china-itinerary-3");
const chinaDetails3 = document.getElementById("china-details-3");

if (chinaButton3 && chinaDetails3) {

    chinaButton3.addEventListener("click", function() {

        if (chinaDetails3.innerHTML !== "") {

            chinaDetails3.innerHTML = "";
            chinaButton3.textContent = "View itinerary";

        } else {

            chinaDetails3.innerHTML = `
                <div class="itinerary-details">

                    <h3>China: Culture & Nature — 9 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Xi'an</p>

                    <p><strong>Day 2:</strong> Visit the Terracotta Army</p>

                    <p><strong>Day 3:</strong> Explore Xi'an's historic centre</p>

                    <p><strong>Day 4:</strong> Travel towards Zhangjiajie</p>

                    <p><strong>Day 5:</strong> Explore Zhangjiajie National Park</p>

                    <p><strong>Day 6:</strong> Discover the surrounding mountains and landscapes</p>

                    <p><strong>Day 7:</strong> Experience local culture and traditional villages</p>

                    <p><strong>Day 8:</strong> Return towards the departure city</p>

                    <p><strong>Day 9:</strong> Departure</p>

                </div>
            `;

            chinaButton3.textContent = "Hide itinerary";

        }

    });

}

/* Thailand */

const thailandButton1 = document.getElementById("thailand-itinerary-1");
const thailandDetails1 = document.getElementById("thailand-details-1");

if (thailandButton1 && thailandDetails1) {

    thailandButton1.addEventListener("click", function() {

        if (thailandDetails1.innerHTML !== "") {

            thailandDetails1.innerHTML = "";
            thailandButton1.textContent = "View itinerary";

        } else {

            thailandDetails1.innerHTML = `
                <div class="itinerary-details">

                    <h3>Bangkok & Ayutthaya — 7 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Bangkok</p>

                    <p><strong>Day 2:</strong> Explore the Grand Palace and Wat Pho</p>

                    <p><strong>Day 3:</strong> Discover Bangkok's markets and canals</p>

                    <p><strong>Day 4:</strong> Travel to Ayutthaya</p>

                    <p><strong>Day 5:</strong> Explore Ayutthaya's ancient temples and ruins</p>

                    <p><strong>Day 6:</strong> Return to Bangkok and enjoy a free day</p>

                    <p><strong>Day 7:</strong> Departure</p>

                </div>
            `;

            thailandButton1.textContent = "Hide itinerary";

        }

    });

}


const thailandButton2 = document.getElementById("thailand-itinerary-2");
const thailandDetails2 = document.getElementById("thailand-details-2");

if (thailandButton2 && thailandDetails2) {

    thailandButton2.addEventListener("click", function() {

        if (thailandDetails2.innerHTML !== "") {

            thailandDetails2.innerHTML = "";
            thailandButton2.textContent = "View itinerary";

        } else {

            thailandDetails2.innerHTML = `
                <div class="itinerary-details">

                    <h3>Bangkok & Chiang Mai — 9 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Bangkok</p>

                    <p><strong>Day 2:</strong> Explore Bangkok's historic centre</p>

                    <p><strong>Day 3:</strong> Discover local markets and neighbourhoods</p>

                    <p><strong>Day 4:</strong> Travel to Chiang Mai</p>

                    <p><strong>Day 5:</strong> Explore Chiang Mai's temples and Old City</p>

                    <p><strong>Day 6:</strong> Discover local markets and northern Thai culture</p>

                    <p><strong>Day 7:</strong> Explore the surrounding mountains and nature</p>

                    <p><strong>Day 8:</strong> Free day in Chiang Mai</p>

                    <p><strong>Day 9:</strong> Departure</p>

                </div>
            `;

            thailandButton2.textContent = "Hide itinerary";

        }

    });

}


const thailandButton3 = document.getElementById("thailand-itinerary-3");
const thailandDetails3 = document.getElementById("thailand-details-3");

if (thailandButton3 && thailandDetails3) {

    thailandButton3.addEventListener("click", function() {

        if (thailandDetails3.innerHTML !== "") {

            thailandDetails3.innerHTML = "";
            thailandButton3.textContent = "View itinerary";

        } else {

            thailandDetails3.innerHTML = `
                <div class="itinerary-details">

                    <h3>Thailand: Culture & Beaches — 10 Days</h3>

                    <p><strong>Day 1:</strong> Arrival in Bangkok</p>

                    <p><strong>Day 2:</strong> Discover Bangkok's temples and historic centre</p>

                    <p><strong>Day 3:</strong> Explore local markets and Thai cuisine</p>

                    <p><strong>Day 4:</strong> Travel towards northern Thailand</p>

                    <p><strong>Day 5:</strong> Discover Chiang Mai and its temples</p>

                    <p><strong>Day 6:</strong> Experience local culture and nature</p>

                    <p><strong>Day 7:</strong> Travel to a tropical island</p>

                    <p><strong>Day 8:</strong> Relax on the beach</p>

                    <p><strong>Day 9:</strong> Enjoy a free day by the sea</p>

                    <p><strong>Day 10:</strong> Departure</p>

                </div>
            `;

            thailandButton3.textContent = "Hide itinerary";

        }

    });

}

/* Cookie banner */

const cookieBanner = document.getElementById("cookie-banner");
const cookieAccept = document.getElementById("cookie-accept");

if (cookieBanner && cookieAccept) {

    if (localStorage.getItem("cookiesAccepted") === "true") {

        cookieBanner.style.display = "none";

    }

    cookieAccept.addEventListener("click", function() {

        localStorage.setItem("cookiesAccepted", "true");

        cookieBanner.style.display = "none";

    });

}
