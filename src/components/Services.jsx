function Services(){

const expertise=[

{
title:"Modern Web Development",
description:
"Build scalable and responsive web applications using React, HTML, CSS and JavaScript."
},

{
title:"Analytics Dashboard Systems",
description:
"Develop interactive dashboards with charts, API integration and real-time analytics."
},

{
title:"Application Development",
description:
"Create dynamic CRUD applications with clean architecture and reusable components."
},

{
title:"Responsive UI Engineering",
description:
"Design modern user experiences with responsive layouts and interactive interfaces."
},

{
title:"Performance Optimization",
description:
"Improve frontend performance, debugging efficiency and application reliability."
},

{
title:"Data Persistence Solutions",
description:
"Implement storage systems and persistent application data management."

}

];

return(

<section
id="services"
>

<h2
className="servicesTitle"
>

Technical Expertise

</h2>

<p
className="servicesSubtitle"
>

Building scalable frontend solutions
with modern technologies

</p>

<div
className="servicesContainer"
>

{

expertise.map((item,index)=>(

<div

key={index}

className="serviceCard"

>

<h3>

{item.title}

</h3>

<p>

{item.description}

</p>

</div>

))

}

</div>

</section>

)

}

export default Services;