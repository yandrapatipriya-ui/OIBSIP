
import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="navbar">
    <a href="#" class="logo">Learn<span>Hub.</span></a>

    <nav class="nav-links">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#courses">Courses</a>
      <a href="#features">Features</a>
      <a href="#contact">Contact</a>
    </nav>

    <a href="#courses" class="nav-btn">Explore Courses</a>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero-content">
        <p class="tagline">LEARN TODAY, LEAD TOMORROW</p>

        <h1>Unlock Your Potential With <span>Online Learning</span></h1>

        <p class="hero-description">
          Discover new skills, learn from industry experts, and take
          the next step towards achieving your career goals.
        </p>

        <div class="hero-buttons">
          <a href="#courses" class="primary-btn">Explore Courses →</a>
          <a href="#about" class="secondary-btn">Learn More</a>
        </div>

        <div class="hero-stats">
          <div>
            <h3>10K+</h3>
            <p>Active Learners</p>
          </div>
          <div>
            <h3>50+</h3>
            <p>Online Courses</p>
          </div>
          <div>
            <h3>95%</h3>
            <p>Success Rate</p>
          </div>
        </div>
      </div>

      <div class="hero-image">
        <div class="learning-card">
          <div class="book-icon">📚</div>
          <h2>Start Learning</h2>
          <p>Your journey to success begins here.</p>
          <div class="progress-bar">
            <div></div>
          </div>
          <small>Keep growing every day!</small>
        </div>
        <div class="floating-icon">🎓</div>
      </div>
    </section>

    <section class="about section" id="about">
      <p class="tagline">ABOUT LEARNHUB</p>
      <h2>Education That Moves You <span>Forward</span></h2>
      <p>
        LearnHub is an online learning platform designed to make
        quality education accessible to everyone. Learn at your
        own pace and build skills for a brighter future.
      </p>
    </section>

    <section class="courses section" id="courses">
      <p class="tagline">OUR POPULAR COURSES</p>
      <h2>Explore Courses to Build Your <span>Future</span></h2>

      <div class="course-grid">
        <article class="course-card">
          <div class="course-icon">💻</div>
          <h3>Web Development</h3>
          <p>Learn HTML, CSS and JavaScript to create modern websites.</p>
          <button class="course-details-btn" data-course="web">
  View Details →
</button>
        </article>

        <article class="course-card">
          <div class="course-icon">📊</div>
          <h3>Data Analytics</h3>
          <p>Understand data and discover meaningful insights.</p>
          <button class="course-details-btn" data-course="data">
  View Details →
</button>
        </article>

        <article class="course-card">
          <div class="course-icon">🐍</div>
          <h3>Python Programming</h3>
          <p>Build your programming foundation with Python.</p>
          <button class="course-details-btn" data-course="python">
  View Details →
</button>
        </article>
      </div>
    </section>

    <section class="features section" id="features">
      <p class="tagline">WHY CHOOSE US?</p>
      <h2>Learning Made <span>Simple</span></h2>

      <div class="feature-grid">
        <div class="feature-item">
          <div>⏰</div>
          <h3>Learn Anytime</h3>
          <p>Access learning resources whenever you want.</p>
        </div>

        <div class="feature-item">
          <div>👩‍🏫</div>
          <h3>Expert Guidance</h3>
          <p>Learn concepts with guidance from experienced instructors.</p>
        </div>

        <div class="feature-item">
          <div>🏆</div>
          <h3>Build Your Skills</h3>
          <p>Develop practical skills to support your career growth.</p>
        </div>
      </div>
    </section>

  
<section class="contact section" id="contact">
  <p class="tagline">START YOUR JOURNEY</p>
  <h2>Get in <span>Touch With Us</span></h2>
  <p>Have questions? Send us a message. We'd love to hear from you!</p>

  <form id="contact-form" class="contact-form">
   <label for="name">Your Name</label>
<input type="text" id="name" placeholder="Enter your name" required>


    <label for="email">Your Email</label>
<input type="email" id="email" placeholder="Enter your email" required>

    <label for="message">Your Message</label>
<textarea id="message" placeholder="Enter your message" rows="5" required></textarea>

    <button type="submit" class="primary-btn">Send Message →</button>

    <p id="form-status"></p>
  </form>
</section>

    <!-- Course Details Modal -->
    <div class="modal" id="course-modal">
      <div class="modal-content">
        <button class="close-modal" id="close-modal">&times;</button>
        <p class="tagline">COURSE DETAILS</p>
        <h2 id="modal-title">Course Name</h2>
        <p id="modal-description"></p>
        <h3>What You'll Learn</h3>
        <ul id="modal-topics"></ul>
        <p><strong>Duration:</strong> <span id="modal-duration"></span></p>
        <p><strong>Level:</strong> <span id="modal-level"></span></p>
        <button class="primary-btn" id="modal-close-btn">Got It</button>
      </div>
    </div>

  </main>

  <footer class="footer">
    <a href="#home" class="logo">Learn<span>Hub.</span></a>
    <p>© ${new Date().getFullYear()} LearnHub. All rights reserved.</p>
  </footer>
`

const contactForm = document.querySelector('#contact-form')
const formStatus = document.querySelector('#form-status')

contactForm.addEventListener('submit', function (event) {
  event.preventDefault()

  const name = document.querySelector('#name').value.trim()
  const email = document.querySelector('#email').value.trim()
  const message = document.querySelector('#message').value.trim()

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill in all fields.'
    return
  }

  formStatus.textContent = `Thank you, ${name}! Your message has been received.`

  contactForm.reset()
})


const courses = {
  web: {
    title: 'Web Development',
    description: 'Learn to build modern and responsive websites.',
    topics: ['HTML5', 'CSS3', 'JavaScript'],
    duration: '8 Weeks',
    level: 'Beginner'
  },

  data: {
    title: 'Data Analytics',
    description: 'Learn how to analyze data and discover useful insights.',
    topics: ['Excel', 'SQL', 'Python'],
    duration: '10 Weeks',
    level: 'Beginner'
  },

  python: {
    title: 'Python Programming',
    description: 'Build your programming skills using Python.',
    topics: ['Variables', 'Loops', 'Functions'],
    duration: '6 Weeks',
    level: 'Beginner'
  }
}

const modal = document.querySelector('#course-modal')
const modalTitle = document.querySelector('#modal-title')
const modalDescription = document.querySelector('#modal-description')
const modalTopics = document.querySelector('#modal-topics')
const modalDuration = document.querySelector('#modal-duration')
const modalLevel = document.querySelector('#modal-level')

document.querySelectorAll('.course-details-btn').forEach(button => {
  button.addEventListener('click', () => {
    const course = courses[button.dataset.course]

    modalTitle.textContent = course.title
    modalDescription.textContent = course.description
    modalTopics.innerHTML = course.topics
      .map(topic => `<li>${topic}</li>`)
      .join('')
    modalDuration.textContent = course.duration
    modalLevel.textContent = course.level

    modal.style.display = 'flex'
  })
})

function closeModal() {
  modal.style.display = 'none'
}

document.querySelector('#close-modal').addEventListener('click', closeModal)
document.querySelector('#modal-close-btn').addEventListener('click', closeModal)

modal.addEventListener('click', event => {
  if (event.target === modal) {
    closeModal()
  }
})