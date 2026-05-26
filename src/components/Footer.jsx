import {

FaGithub,
FaEnvelope,
FaArrowUp,
FaGlobe,
FaFileDownload,
FaPhoneAlt

}

from "react-icons/fa";

function Footer(){

const top=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

})

}

return(

<footer className="footer">

<div className="footerContent">

<h2>

Kiruthika

</h2>

<p>

Frontend Developer • React Developer

</p>

<div className="footerIcons">

<a
href="https://github.com/kirthikaruthran19"
target="_blank"
rel="noreferrer"
>

<FaGithub/>

</a>

<a
href="/"
>

<FaGlobe/>

</a>

<a
href="/kirthiresume.pdf"
target="_blank"
rel="noreferrer"
>

<FaFileDownload/>

</a>

<a
href="tel:+919585070532"
>

<FaPhoneAlt/>

</a>

<a
href="mailto:kirthikaruthran19@gmail.com"
>

<FaEnvelope/>

</a>
</div>



<p>

© 2026 Kirthika Portfolio

</p>

<button

className="topButton"

onClick={top}

>

<FaArrowUp/>

</button>

</div>

</footer>

)

}

export default Footer;