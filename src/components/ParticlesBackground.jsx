import { useCallback } from "react";
//import Particles from "@tsparticles/react";
//import { loadSlim } from "@tsparticles/slim";

function ParticlesBackground(){

const particlesInit=

useCallback(async(engine)=>{

await loadSlim(engine);

},[]);

return(

<Particles

id="particles"

init={particlesInit}

options={{

fullScreen:{

enable:true,

zIndex:-1

},

background:{

color:{

value:"#020617"

}

},

particles:{

number:{

value:120

},

color:{

value:"#3b82f6"

},

shape:{

type:"circle"

},

opacity:{

value:0.8

},

size:{

value:{
min:2,
max:6
}

},

move:{

enable:true,

speed:3

},

links:{

enable:true,

distance:150,

color:"#9333ea",

opacity:0.5,

width:2

}

}

}}

/>

)

}

export default ParticlesBackground;