import React from 'react'
import './Contact.css'
import mail_icon from'../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'
import { useForm } from '@formspree/react'; // Import the hook

const Contact = () => {
    // 1. Call the hook with your Formspree form ID
    // Replace 'myzdgpnk' with your actual form ID
    const [state, handleSubmit] = useForm('myzdgpnk');

    // 2. Display a success message after submission
    if (state.succeeded) {
        return <p>Thanks for your message! I'll get back to you soon.</p>;
    }

    return (
        <div id='contact' className='contact'>
            <div className="contact-title">
                <h1>Get in touch</h1>
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's talk</h1>
                    <p>I am currently available for Internships, and as a fresher can join in the company ASAP as a developer.</p>
                    <div className="contact-details">
                        <div className="contact-datail">
                            <img src={mail_icon} alt="" /><p>myadadhapranayreddy@gmail.com</p>
                        </div>
                        <div className="contact-datail">
                            <img src={call_icon} alt="" /><p>+91 9573848846</p>
                        </div>
                        <div className="contact-datail">
                            <img src={location_icon} alt="" /><p>Hyd, Telangana, India</p>
                        </div>
                    </div>
                </div>
                {/* 3. Use handleSubmit on the form's onSubmit event */}
                <form className="contact-right" onSubmit={handleSubmit}>
                    <label htmlFor="">Your Name</label>
                    <input type="text" placeholder='Enter your name' name='name' required />
                    <label htmlFor="">Your Email</label>
                    <input type='email' placeholder='Enter your email' name='email' required />
                    <label htmlFor ="">Write your message hear</label>
                    <textarea name="message" rows="8" placeholder='enter your message' required></textarea>
                    {/* 4. Disable the button while the form is submitting */}
                    <button type='submit' className="contact-submit" disabled={state.submitting}>Submit now</button>
                </form>
            </div>
        </div>
    )
}

export default Contact