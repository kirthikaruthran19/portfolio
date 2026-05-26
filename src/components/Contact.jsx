import {

FaEnvelope,
FaPhoneAlt,
FaMapMarkerAlt

}

from "react-icons/fa";

function Contact(){

return(

<section
id="contact"
className="contactSection"
>

<div className="contactInfo">

<h2>

Get In Touch

</h2>


<p>

Open to frontend development
opportunities and collaborations.

</p>

<div className="infoCard">

<FaEnvelope/>

<div>

<h4>

Email

</h4>

<p>

kirthikaruthran19@gmail.com

</p>

</div>

</div>

<div className="infoCard">

<FaPhoneAlt/>

<div>

<h4>

Phone

</h4>

<p>

+91 9585070532

</p>

</div>

</div>

<div className="infoCard">

<FaMapMarkerAlt/>

<div>

<h4>

Location

</h4>

<p>

Ariyalur, Tamil Nadu

</p>

</div>

</div>

</div>

<form

action="https://api.web3forms.com/submit"

method="POST"

className="contactForm"

>

<input

type="hidden"

name="access_key"

value="87cfd45a-dbb3-414c-92c2-15e88cfef748"

/>

<input

type="text"

name="name"

placeholder="Your Name"

required

/>

<input

type="email"

name="email"

placeholder="Your Email"

required

/>

<input

type="text"

name="subject"

placeholder="Subject"

required

/>

<textarea

name="message"

placeholder="Message"

rows="8"

required

>

</textarea>

<button>

Send Message

</button>

</form>

</section>

)

}

export default Contact