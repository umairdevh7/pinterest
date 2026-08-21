const arr = [
    {
        name: "Luxury Car",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"
    },
    {
        name: "Sports Car",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800"
    },
    {
        name: "Car Road",
        image: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=800"
    },
    {
        name: "Fashion Model",
        image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800"
    },
    {
        name: "Woman Portrait",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800"
    },
    {
        name: "Mountain Nature",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800"
    },
    {
        name: "Forest",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800"
    },
    {
        name: "Ocean",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"
    },
    {
        name: "Beach",
        image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800"
    },
    {
        name: "City",
        image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800"
    },
    {
        name: "Architecture",
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800"
    },
    {
        name: "Technology",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
    },
    {
        name: "Laptop",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800"
    },
    {
        name: "Coffee",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"
    },
    {
        name: "Travel",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800"
    },
    {
        name: "Red Sports Car",
        image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800"
    },
    {
        name: "Mountain Lake",
        image: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?w=800"
    },
    {
        name: "Modern House",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800"
    },
    {
        name: "Golden Sunset",
        image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800"
    },
    {
        name: "City Street",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800"
    },
    {
        name: "Beautiful Woman",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800"
    },
    {
        name: "Man Portrait",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800"
    },
    {
        name: "Forest Road",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800"
    },
    {
        name: "Ocean Waves",
        image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800"
    },
    {
        name: "Desert",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800"
    },
    {
        name: "Gaming Setup",
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800"
    },
    {
        name: "Smartphone",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
    },
    {
        name: "Workspace",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
    },
    {
        name: "Coffee Shop",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800"
    },
    {
        name: "Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
    },
    {
        name: "Burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
    },
    {
        name: "Airplane",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800"
    },
    {
        name: "Motorcycle",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800"
    },
    {
        name: "Snowy Mountains",
        image: "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=800"
    },
    {
        name: "Flowers",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800"
    },
    {
        name: "Adventure",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800"
    },
    {
        name: "Autumn Leaves",
        image: "https://images.unsplash.com/photo-1507371341162-763b5e419408?w=800"
    },
    {
        name: "Art Gallery",
        image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800"
    },
    {
        name: "Blue Sky",
        image: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?w=800"
    },
    {
        name: "Boat",
        image: "https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=800"
    },
    {
        name: "Book",
        image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800"
    },
    {
        name: "Candle",
        image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800"
    },
    {
        name: "Castle",
        image: "https://images.unsplash.com/photo-1520637836862-4d197d17c50a?w=800"
    },
    {
        name: "Clouds",
        image: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800"
    },
    {
        name: "Dog",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800"
    },
    {
        name: "Dragon",
        image: "https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=800"
    },
    {
        name: "Eagle",
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800"
    },
    {
        name: "Electric Car",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800"
    },
    {
        name: "Evening Sky",
        image: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?w=800"
    },
    {
        name: "Farm",
        image: "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800"
    },
    {
        name: "Fire",
        image: "https://images.unsplash.com/photo-1475694867812-f82b8696d610?w=800"
    },
    {
        name: "Flower Garden",
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800"
    },
    {
        name: "Guitar",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800"
    },
    {
        name: "Green Garden",
        image: "https://images.unsplash.com/photo-1558521958-0a228e77e984?w=800"
    },
    {
        name: "Golden Gate",
        image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800"
    },
    {
        name: "Hotel",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
    },
    {
        name: "Horse",
        image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=800"
    },
    {
        name: "Hiking",
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800"
    },
    {
        name: "Island",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"
    },
    {
        name: "Ice Mountain",
        image: "https://images.unsplash.com/photo-1517825738774-7de9363ef735?w=800"
    },
    {
        name: "Jungle",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800"
    },
    {
        name: "Jeep",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800"
    },
    {
        name: "Keyboard",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"
    },
    {
        name: "Kitchen",
        image: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800"
    },
    {
        name: "Library",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800"
    },
    {
        name: "Lightning",
        image: "https://images.unsplash.com/photo-1461511669078-d46bf351cd6e?w=800"
    },
    {
        name: "Moon",
        image: "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=800"
    },
    {
        name: "Motor Home",
        image: "https://images.unsplash.com/photo-1527576539890-dfa815648363?w=800"
    },
    {
        name: "Night City",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800"
    },
    {
        name: "Neon Lights",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800"
    },
    {
        name: "Orange Sunset",
        image: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=800"
    },
    {
        name: "Old Building",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800"
    },
    {
        name: "Panda",
        image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800"
    },
    {
        name: "Palm Trees",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800"
    },
    {
        name: "Queen Portrait",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800"
    },
    {
        name: "Rain",
        image: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=800"
    },
    {
        name: "River",
        image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800"
    },
    {
        name: "Snow Forest",
        image: "https://images.unsplash.com/photo-1478268481864-47d0f7c5f6e5?w=800"
    },
    {
        name: "Street Art",
        image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800"
    },
    {
        name: "Train",
        image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800"
    },
    {
        name: "Urban Life",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800"
    },
    {
        name: "Valley",
        image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=800"
    },
    {
        name: "Waterfall",
        image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800"
    },
    {
        name: "Yellow Flowers",
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800"
    },
    {
        name: "Yoga",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800"
    },
    {
        name: "Zoo",
        image: "https://images.unsplash.com/photo-1519066629447-267fffa62d4b?w=800"
    }
]
function showCards() {
    let clutter = '';
    arr.forEach(function (obj) {
        clutter += `<div class="box">
            <img src="${obj.image}" alt="">
        </div>`
        document.querySelector('.container').innerHTML = clutter
    })
}
let input = document.querySelector('.input')
const suggestions = document.querySelector("#suggestions");
function search() {

    input.addEventListener('focus', function () {
        document.querySelector('.black').style.display = 'block'
        suggestions.style.display='block'


    })
    input.addEventListener('blur', function () {
        document.querySelector('.black').style.display = 'none'
        suggestions.style.display='none'

    })
    input.addEventListener('input', function () {
        console.log(input.value)
        let filter = arr.filter(function (obj) {
            return obj.name.toLowerCase().includes(input.value.toLowerCase())
        }).slice(0,8)
       
        suggestions.innerHTML = "";

        filter.forEach(function (obj) {

            let div = document.createElement("div");

            div.textContent = obj.name;

            suggestions.appendChild(div);

        });
    })
   
   
}
search()
showCards();
