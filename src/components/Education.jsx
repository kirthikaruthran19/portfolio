import { motion } from "framer-motion";

function Education(){

const education=[

{

title:"Post Graduation",

course:"M.Tech Embedded Systems",

place:"SASTRA University",

year:"2015 - 2017",

score:"CGPA : 7.8"

},

{

title:"Undergraduate",

course:"Electronics and Communication Engineering",

place:"Adhiparasakthi Engineering College ",

year:"2011 - 2015",

score:"CGPA : 8.5"

},

{

title:"12th Standard",

course:"Higher Secondary",

place:"S.R.V Girls Higher Secondary School",

year:"2011",

score:"Percentage : 85%"

},

{

title:"10th Standard",

course:"SSLC",

place:"Nirmala Girls Higher Secondary School",

year:"2009",

score:"Percentage : 93%"

}

]

return(

<section
id="education"
className="educationSection"
>

<h2>

Education

</h2>

<div className="educationContainer">

{

education.map(

(item,index)=>(

<motion.div

key={index}

className="educationCard"

initial={{

opacity:0,
x:index%2===0?-80:80

}}

whileInView={{

opacity:1,
x:0

}}

transition={{

duration:.8,
delay:index*.2

}}

viewport={{

once:true

}}

whileHover={{

scale:1.03

}}

>

<div className="dot"></div>

<h3>

{item.title}

</h3>

<h4>

{item.course}

</h4>

<p>

{item.place}

</p>

<p>

{item.year}

</p>

<p>

{item.score}

</p>

</motion.div>

)

)

}

</div>

</section>

)

}

export default Education;