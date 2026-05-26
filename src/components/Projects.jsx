import supermarket from "../assets/projects/supermarket.png";
import stockzen from "../assets/projects/stockzen.png";
import retailflow from "../assets/projects/retailflow.png";
import cloudbite from "../assets/projects/cloudbite.png";
import construction from "../assets/projects/construction.png";
import aariwork from "../assets/projects/aariwork.png";
import beauty from "../assets/projects/beauty.png";
import electronics from "../assets/projects/electronics.png";
import toy from "../assets/projects/toy.png";

function Projects(){

const projectData=[

{
title:"Supermarket Billing System",
image:supermarket,
desc:"Billing platform with barcode scanner, inventory tracking, analytics dashboard and sales reports.",
tech:["HTML","CSS","JavaScript","LocalStorage"],
github:"https://kirthikaruthran19.github.io/stockflow/",
featured:true
},

{
title:"StockZen Dashboard",
image:stockzen,
desc:"Smart inventory management platform with stock monitoring, charts and reporting.",
tech:["React","Chart.js","LocalStorage"],
github:"https://kirthikaruthran19.github.io/stockflow/",
featured:true
},

{
title:"RetailFlow Dashboard",
image:retailflow,
desc:"Retail billing dashboard with invoices, customer management and revenue analytics.",
tech:["React","Charts"],
github:" https://kirthikaruthran19.github.io/Retailflow/",
featured:true
},

{
title:"Cloud Bite",
image:cloudbite,
desc:"Restaurant ordering website.",
tech:["HTML","CSS","JavaScript"],
github:"https://kirthikaruthran19.github.io/cloudbiteres/"
},

{
title:"BluePeak Construction",
image:construction,
desc:"Construction company website.",
tech:["HTML","CSS"],
github:" https://kirthikaruthran19.github.io/construction/"
},

{
title:"Lotus Aari Work",
image:aariwork,
desc:"Embroidery showcase website.",
tech:["HTML","CSS"],
github:" https://kirthikaruthran19.github.io/AariWork/"
},

{
title:"Glowify Beauty Store",
image:beauty,
desc:"Beauty ecommerce landing page.",
tech:["HTML","CSS"],
github:"https://kirthikaruthran19.github.io/cosmetic-website/"
},

{
title:"S.R Tech Electronics",
image:electronics,
desc:"Electronics ecommerce homepage.",
tech:["HTML","CSS"],
github:"https://kirthikaruthran19.github.io/Electronics-website/"
},

{
title:"K Stuff Toys",
image:toy,
desc:"Toy ecommerce website.",
tech:["HTML","CSS"],
github:"https://kirthikaruthran19.github.io/Toy-website/"
}

];

return(

<section id="projects">

<h2>Projects</h2>

<div className="projectGrid">

{

projectData.map((project,index)=>(

<div
className="projectCard"
key={index}
>

<img
src={project.image}
alt={project.title}
className="projectImage"
/>

<h3>{project.title}</h3>

<p>{project.desc}</p>

<div className="techStack">

{
project.tech.map((item,i)=>

<span key={i}>
{item}
</span>

)

}

</div>

<div className="buttons">

<a href={project.github}>
GitHub
</a>

</div>

</div>

))

}

</div>

</section>

)

}

export default Projects;