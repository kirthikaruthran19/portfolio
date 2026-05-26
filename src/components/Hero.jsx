import { motion } from "framer-motion";

import profileImage from "../assets/professional.png";

function Hero() {

return(

<section
id="hero"
className="hero"
>

<div className="heroGlow"></div>

<div className="heroContent">

<motion.div

initial={{opacity:0,x:-100}}

animate={{opacity:1,x:0}}

transition={{duration:1}}

className="heroText"

>

<div className="badge">

🟢 Available For Opportunities

</div>

<h1>

Kiruthika

<span>

Frontend Developer

</span>

</h1>

<p>

React Developer Creating
Responsive Applications

</p>

<motion.button

whileHover={{
scale:1.1
}}

whileTap={{
scale:0.95
}}

onClick={()=>{

document

.getElementById(
"projects"
)

.scrollIntoView({

behavior:"smooth"

})

}}

>

View Projects

</motion.button>

</motion.div>

<motion.div

className="heroImage"

initial={{
opacity:0,
x:100
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:1
}}

>

<img

src={profileImage}

alt="Kiruthika"

className="profileImage"

/>

</motion.div>

</div>

</section>

)

}

export default Hero;