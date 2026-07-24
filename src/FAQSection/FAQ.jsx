import React, { useState } from "react";
import "./FAQ.css";

const faqData = [

{
question:"How many days does customization take?",
answer:
"Usually customized orders are processed within 3-5 business days."
},

{
question:"Can I upload my own photo?",
answer:
"Yes. You can upload photos, names, quotes and logos while ordering."
},

{
question:"Do you provide bulk corporate gifting?",
answer:
"Yes. We handle bulk personalized gifting for companies and events."
},

{
question:"Can I preview before delivery?",
answer:
"Our team shares a design preview before final production for selected products."
}

];

const FAQ = () => {

const [active,setActive]=useState(null);

const toggleFAQ=(index)=>{

setActive(active===index ? null : index);

};

return(

<section className="faq-section">

<div className="faq-title">

<span>FAQ</span>

<h2>Frequently Asked Questions</h2>

<p>

Everything you need to know about personalized gifting.

</p>

</div>

<div className="faq-container">

{

faqData.map((item,index)=>(

<div
className={`faq-item ${active===index ? "active" : ""}`}
key={index}
>

<div
className="faq-question"
onClick={()=>toggleFAQ(index)}
>

<h3>{item.question}</h3>

<span>

{active===index ? "-" : "+"}

</span>

</div>

<div className="faq-answer">

<p>{item.answer}</p>

</div>

</div>

))

}

</div>

</section>

)

}

export default FAQ;