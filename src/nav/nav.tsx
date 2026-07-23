export  function Home(){
    return(
    <div><section>
        <div>
            <h1>Build Your Future With Us</h1>
            <p>Discover innovative solutions, high-quality services, and a dedicated team ready to help you succeed.</p>
            <a href="#">Get Started</a>
        </div>
    </section>

    
    <section>
        <div>
            <h3>Fast Performance</h3>
            <p>Experience optimized speeds and reliable infrastructure built for scale and efficiency.</p>
        </div>
        <div>
            <h3>Secure & Reliable</h3>
            <p>Your data and security are our top priorities, backed by industry-standard protocols.</p>
        </div>
        <div>
            <h3>24/7 Support</h3>
            <p>Our expert support team is always available to assist you with any questions or issues.</p>
        </div>
    </section>

    

   
    <footer>
        <p>&copy; 2026 BrandName. All rights reserved.</p>
    </footer>
    </div>
    )
}


export function Contact(){
    return(
        <div>
       <h1>Contact Us</h1>
    <p>We would love to hear from you. Send us a message or reach out directly.</p>

    <form>
        <label >Name:</label><br />
        <input type="text" id="name" name="name" required /><br />

        <label >Email:</label><br />
        <input type="email" id="email" name="email" required /><br />

        <label >Message:</label><br />
        <textarea id="message" name="message" required></textarea><br />

        <button type="submit">Submit</button>
    </form>

    <h3>Other Ways to Reach Us</h3>
    <p>Email: support@brandname.com<br />Phone: +1 (555) 123-4567</p>

    <footer>
        <p>&copy; 2026 BrandName</p>
    </footer>
        </div>
    )


}
export function About(){
    return(
        <div>
<h1>About Us</h1>
    <p>Welcome to BrandName. We are dedicated to providing innovative solutions and high-quality services to help you succeed.</p>

    <h3>Our Mission</h3>
    <p>Our mission is to empower individuals and businesses with reliable, fast, and secure tools designed for efficiency and growth.</p>

    <h3>Our Team</h3>
    <p>We are a passionate group of professionals committed to excellence, continuous improvement, and putting our customers first.</p>

    <footer>
        <p>&copy; 2026 BrandName</p>
    </footer>

        </div>
    )

}
export function Error(){
    return(
        <div>
            <h1>404 fucking not found</h1>
        </div>
    )
}
export function Face(){
    return(
        <div>
            <h1>facebook</h1>

    <div>
        <h3>What's on your mind?</h3>
        <textarea  placeholder="Create a post..."></textarea><br />
        <button type="button">Post</button>
    </div>

    <div>
        <h3>News Feed</h3>
        <div>
            <p><strong>John Doe</strong></p>
            <p>Had a wonderful time exploring new system architectures today!</p>
            <button type="button">Like</button>
            <button type="button">Comment</button>
        </div>
        <br />
        <div>
            <p><strong>Jane Smith</strong></p>
            <p>Working on some exciting new web design projects. Stay tuned!</p>
            <button type="button">Like</button>
            <button type="button">Comment</button>
        </div>
    </div>
        </div>
    )
}
