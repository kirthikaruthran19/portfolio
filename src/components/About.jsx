import { motion } from "framer-motion";

function About(){

const highlights=[

"React Development",
"Responsive UI",
"Dashboard Systems",
"API Integration",
"CRUD Applications",
"Frontend Development"

];

return(

<section
id="about"
className="about"
>

<motion.div

className="aboutContent"

initial={{
opacity:0,
y:80
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:1
}}

viewport={{
once:true
}}

>

<div className="aboutLeft">

<div className="profileCircle">

KS

</div>

<h3>

Frontend Developer

</h3>

<p>

Building scalable web applications
with React and modern frontend
technologies.

</p>

</div>

<div className="aboutRight">

<h2>

About Me

</h2>

<div className="aboutCard">

<p>

Frontend Developer passionate
about building modern React
applications, responsive UI and
interactive user experiences.

Focused on dashboards,
analytics systems, CRUD applications
and scalable frontend solutions.

</p>

</div>

<div className="aboutStats">

<div className="statBox">

<h3>

8+

</h3>

<p>

Projects

</p>

</div>
<div className="statBox">

<h3>

50+

</h3>

<p>

Mini Projects

</p>

</div>


<div className="statBox">

<h3>

React

</h3>

<p>

Frontend

</p>

</div>



</div>

<div className="highlightContainer">

{

highlights.map((item,index)=>(

<span
key={index}
className="highlight"
>

{item}

</span>

))

}

</div>

</div>

</motion.div>

</section>

)

}

export default About;