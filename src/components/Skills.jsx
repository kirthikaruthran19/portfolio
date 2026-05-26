import {
FaHtml5,
FaCss3Alt,
FaJs,
FaReact,
FaGitAlt,
FaGithub
}
from "react-icons/fa";

function Skills(){

const skills=[

{
name:"HTML",
icon:<FaHtml5 />,
level:"95%"
},

{
name:"CSS",
icon:<FaCss3Alt />,
level:"90%"
},

{
name:"JavaScript",
icon:<FaJs />,
level:"85%"
},

{
name:"React",
icon:<FaReact />,
level:"90%"
},

{
name:"Git",
icon:<FaGitAlt />,
level:"80%"
},

{
name:"GitHub",
icon:<FaGithub />,
level:"85%"
}

];

return(

<section
id="skills"
className="skillsSection"
>

<h2>

Skills

</h2>

<div className="skillsGrid">

{

skills.map((skill,index)=>(

<div
key={index}
className="skillCard"
>

<div className="skillLogo">

{skill.icon}

</div>

<h3>

{skill.name}

</h3>

<div className="progressBar">

<div

className="progress"

style={{
width:skill.level
}}

>

</div>

</div>

<p>

{skill.level}

</p>

</div>

))

}

</div>

</section>

)

}

export default Skills;