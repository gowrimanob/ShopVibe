import React from "react";
import "./VideoSection.css";

import video from "../assets/Videos/customize.mp4";

const VideoSection = () => {

  return (

<section className="video-section">

<div className="video-content">

<p className="video-tag">
WATCH OUR CRAFTSMANSHIP
</p>

<h2>
Every Gift Has
<br/>
A Beautiful Story
</h2>

<p>

Watch how our designers create premium customized gifts
with love, precision and elegant finishing.

</p>

</div>

<div className="video-box">

<video
src={video}
controls
autoPlay
muted
loop
/>

</div>

</section>

  );

};

export default VideoSection;