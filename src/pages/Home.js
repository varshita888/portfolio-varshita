import profile from "../assets/profile.jpg";

function Home() {
  return (
    <div>

      <section className="hero">
        <img src={profile} alt="profile" className="profile-img" />
        <h1>VARSHITA KINJARAPU</h1>
        <p>Computer Science Student | Developer</p>
        <p>Hyderabad, India</p>
      </section>

      <section className="container">

        <div className="card">
          <h2>About Me</h2>
          <p>
            I am a Computer Science student at Mahindra University with strong 
            interests in software development, UI/UX design, and data-driven applications.
          </p>
        </div>

        <div className="card">
          <h2>Education</h2>
          <p><b>B.Tech (CSE)</b> - Mahindra University (CGPA: 7.5)</p>
          <p><b>Intermediate</b> - Excellencia College (96.1%)</p>
          <p><b>10th</b> - Sri Chaitanya School (92.5%)</p>
        </div>

        <div className="card">
          <h2>Skills</h2>
          <p><b>Languages:</b> Python, Java, C, C#</p>
          <p><b>Tools:</b> VS Code, MySQL, Git, Google Colab</p>
        </div>

        <div className="card">
          <h2>Contact</h2>
          <p>Phone: +91 8309563124</p>
          <p>Email: Varshita.k78@gmail.com</p>
          <p>College: Se23ucse181@mahindrauniversity.edu.in</p>
        </div>

        <div className="card">
  <h2>Hobbies & Interests</h2>
  <ul>
    <li>Tennis, Badminton</li>
    <li>Designing and Creative Arts</li>
    <li>Volunteering and Social Service</li>
  </ul>
</div>

      </section>

    </div>
  );
}

export default Home;