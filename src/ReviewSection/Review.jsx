import React from "react";
import "./Review.css";

const reviews = [

{
name:"Aaradhya",
review:
"The customized mug quality was amazing. Premium finishing and fast delivery!",
image:"https://i.pravatar.cc/150?img=32"
},

{
name:"Kavin",
review:
"I ordered a personalized frame for my friend. It looked super elegant.",
image:"https://i.pravatar.cc/150?img=12"
},

{
name:"Nivetha",
review:
"The packaging itself felt luxurious. Highly recommended for gifting.",
image:"https://i.pravatar.cc/150?img=45"
}

];

const Review = () => {

return(

<section className="review-section">

<div className="review-title">

<span>TESTIMONIALS</span>

<h2>What Our Customers Say</h2>

<p>

Thousands of happy customers trust WishBox for memorable gifting.

</p>

</div>

<div className="review-container">

{

reviews.map((item,index)=>(

<div className="review-card" key={index}>

<div className="review-top">

<img src={item.image} alt={item.name} />

<div>

<h3>{item.name}</h3>

<div className="stars">

★★★★★

</div>

</div>

</div>

<p className="review-text">

"{item.review}"

</p>

</div>

))

}

</div>

</section>

)

}

export default Review;