import React from "react";
import "./WhySection.css";

const features = [

{
title:"Premium Materials",
icon:"✨",
text:"Luxury quality materials with elegant finishing."
},

{
title:"100% Personalization",
icon:"🎁",
text:"Names, photos, logos and messages exactly the way you want."
},

{
title:"Fast Delivery",
icon:"🚚",
text:"Quick processing and secure delivery across India."
},

{
title:"Made With Love",
icon:"❤️",
text:"Every product is handcrafted with attention to detail."
}

];

const WhySection=()=>{

return(

<section className="why-section">

<div className="why-title">

<span>WHY WISHBOX</span>

<h2>Why Customers Love Us</h2>

<p>

Premium gifting experience designed for unforgettable moments.

</p>

</div>

<div className="why-grid">

{

features.map((item,index)=>(

<div className="why-card" key={index}>

<div className="why-icon">

{item.icon}

</div>

<h3>

{item.title}

</h3>

<p>

{item.text}

</p>

</div>

))

}

</div>

</section>

)

}

export default WhySection;