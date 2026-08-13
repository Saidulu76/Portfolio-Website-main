// Initialize EmailJS
emailjs.init("PVyBuO2-nnoVrfBL2");

// Dark Mode Toggle
function initDarkMode() {
    const themeToggle = document.querySelector('.theme-toggle');
    const html = document.documentElement;
    const body = document.body;
    
    // Check for saved theme preference or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'dark') {
        html.classList.add('dark-mode');
        body.classList.add('dark-mode');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light';
        }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            html.classList.toggle('dark-mode');
            body.classList.toggle('dark-mode');
            
            const theme = html.classList.contains('dark-mode') ? 'dark' : 'light';
            localStorage.setItem('theme', theme);
            
            themeToggle.innerHTML = theme === 'dark' 
                ? '<i class="fas fa-sun"></i> Light'
                : '<i class="fas fa-moon"></i> Dark';
        });
    }
}

// Initialize AOS (Animate On Scroll)
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            offset: 100,
            once: false
        });
    }
}

// Loading Screen
function fadeOutLoader() {
    const loaderContainer = document.querySelector('.loader-container');
    if (loaderContainer) {
        setTimeout(() => {
            loaderContainer.classList.add('fade-out');
        }, 1000);
    }
}

$(document).ready(function () {
    
    // Initialize dark mode
    initDarkMode();
    
    // Initialize AOS
    initAOS();
    
    // Fade out loader
    fadeOutLoader();
    
    // Menu toggle
    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    // Scroll events
    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // Smooth scrolling
    $('a[href*="#"]').on('click', function (e) {
        e.preventDefault();
        const target = $(this).attr('href');
        if ($(target).length) {
            $('html, body').animate({
                scrollTop: $(target).offset().top - 70,
            }, 500, 'linear')
        }
    });

    // Scroll to top button
    $('#scroll-top').click(function () {
        $('html, body').animate({
            scrollTop: 0
        }, 500, 'linear');
    });

    // Contact Form with validation
    $("#contact-form").submit(function (event) {
        event.preventDefault();
        
        const form = this;
        const name = $(form).find('input[name="name"]').val().trim();
        const email = $(form).find('input[name="email"]').val().trim();
        const subject = $(form).find('input[name="subject"]').val().trim();
        const message = $(form).find('textarea[name="message"]').val().trim();
        
        // Validation
        let isValid = true;
        
        if (!name) {
            isValid = false;
            $(form).find('input[name="name"]').parent().addClass('error');
        } else {
            $(form).find('input[name="name"]').parent().removeClass('error');
        }
        
        if (!email || !isValidEmail(email)) {
            isValid = false;
            $(form).find('input[name="email"]').parent().addClass('error');
        } else {
            $(form).find('input[name="email"]').parent().removeClass('error');
        }
        
        if (!subject) {
            isValid = false;
            $(form).find('input[name="subject"]').parent().addClass('error');
        } else {
            $(form).find('input[name="subject"]').parent().removeClass('error');
        }
        
        if (!message) {
            isValid = false;
            $(form).find('textarea[name="message"]').parent().addClass('error');
        } else {
            $(form).find('textarea[name="message"]').parent().removeClass('error');
        }
        
        if (!isValid) {
            showMessage('Please fill all fields correctly', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = $(form).find('.submit-btn');
        const originalText = submitBtn.text();
        submitBtn.prop('disabled', true);
        submitBtn.addClass('loading');
        
        // Send email
        emailjs.sendForm('service_nwt9ztk', 'template_16n78ac', '#contact-form')
            .then(function (response) {
                console.log('SUCCESS!', response.status, response.text);
                showMessage('Message sent successfully! I will get back to you soon.', 'success');
                form.reset();
                
                // Reset button state
                setTimeout(() => {
                    submitBtn.prop('disabled', false);
                    submitBtn.removeClass('loading');
                    submitBtn.text(originalText);
                }, 2000);
            }, function (error) {
                console.log('FAILED...', error);
                showMessage('Failed to send message. Please try again.', 'error');
                
                // Reset button state
                submitBtn.prop('disabled', false);
                submitBtn.removeClass('loading');
                submitBtn.text(originalText);
            });
    });

});

// Utility function to validate email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show success/error messages
function showMessage(text, type) {
    const messageDiv = document.querySelector('.message');
    if (messageDiv) {
        messageDiv.textContent = text;
        messageDiv.className = `message ${type} show`;
        
        setTimeout(() => {
            messageDiv.classList.remove('show');
        }, 4000);
    } else {
        alert(text);
    }
}

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Portfolio | Chittimalla Saidulu";
            $("#favicon").attr("href", "./assets/images/favicon.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "./assets/images/favicon.ico");
        }
    });


// <!-- typed js effect starts -->
var typed = new Typed(".typing-text", {
    strings: ["frontend development", "backend development", "web designing", "Python Developer", "web development"],
    loop: true,
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,
});
// <!-- typed js effect ends -->

async function fetchData(type = "skills") {
    let response
    type === "skills" ?
        response = await fetch("skills.json")
        :
        response = await fetch("./projects/projects.json")
    const data = await response.json();
    return data;
}

function showSkills(skills) {
    let skillsContainer = document.getElementById("skillsContainer");
    let skillHTML = "";
    skills.forEach(skill => {
        skillHTML += `
        <div class="bar">
              <div class="info">
                <img src=${skill.icon} alt="skill" />
                <span>${skill.name}</span>
              </div>
            </div>`
    });
    skillsContainer.innerHTML = skillHTML;
}

function showProjects(projects) {
    let projectsContainer = document.querySelector("#work .box-container");
    let projectHTML = "";
    projects.slice(0, 10).filter(project => project.category != "android").forEach(project => {
        let techTags = "";
        if (project.technologies && Array.isArray(project.technologies)) {
            techTags = project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join("");
        }
        projectHTML += `
        <div class="box tilt">
      <img draggable="false" src="./assets/images/projects/${project.image}.png" alt="project" />
      <div class="content">
        <div class="tag">
        <h3>${project.name}</h3>
        </div>
        <div class="desc">
          <p>${project.desc}</p>
          ${techTags ? `<div class="tech-tags">${techTags}</div>` : ""}
          <div class="btns">
            <a href="${project.links.view}" class="btn" target="_blank"><i class="fas fa-eye"></i> View</a>
            <a href="${project.links.code}" class="btn" target="_blank">Code <i class="fas fa-code"></i></a>
          </div>
        </div>
      </div>
    </div>`
    });
    projectsContainer.innerHTML = projectHTML;

    // <!-- tilt js effect starts -->
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });
    // <!-- tilt js effect ends -->

    /* ===== SCROLL REVEAL ANIMATION ===== */
    const srtop = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: true
    });

    /* SCROLL PROJECTS */
    srtop.reveal('.work .box', { interval: 200 });

}

function showCertifications(certifications) {
    let certsContainer = document.getElementById("certificationsContainer");
    let certHTML = "";
    certifications.forEach(cert => {
        certHTML += `
        <div class="cert-card" data-aos="fade-up">
            <div class="cert-icon"><i class="${cert.icon}"></i></div>
            <h3>${cert.name}</h3>
            <p class="issuer">${cert.issuer}</p>
            <p class="date">${cert.date}</p>
        </div>`;
    });
    certsContainer.innerHTML = certHTML;
}

function showAchievements(achievements) {
    let achievementsContainer = document.getElementById("achievementsContainer");
    let achievementHTML = "";
    achievements.forEach(achievement => {
        achievementHTML += `
        <div class="achievement-card ${achievement.color}" data-aos="fade-up">
            <div class="icon"><i class="${achievement.icon}"></i></div>
            <h3>${achievement.title}</h3>
            <p>${achievement.description}</p>
            <p class="date">${achievement.date}</p>
        </div>`;
    });
    achievementsContainer.innerHTML = achievementHTML;
}

fetchData().then(data => {
    showSkills(data);
});

// Load certifications
fetch("certifications.json")
    .then(response => response.json())
    .then(data => {
        showCertifications(data);
    })
    .catch(err => console.log("Error loading certifications:", err));

// Load achievements
fetch("achievements.json")
    .then(response => response.json())
    .then(data => {
        showAchievements(data);
    })
    .catch(err => console.log("Error loading achievements:", err));

fetchData("projects").then(data => {
    showProjects(data);
});

// <!-- tilt js effect starts -->
VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
});
// <!-- tilt js effect ends -->


// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end

// Tawk.to Live Chat
var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
(function () {
    var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = 'https://embed.tawk.to/60df10bf7f4b000ac03ab6a8/1f9jlirg6';
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');
    s0.parentNode.insertBefore(s1, s0);
})();
// End of Tawk.to Live Chat


/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

/* SCROLL HOME */
srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });

srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });
srtop.reveal('.home .twitter', { interval: 1000 });
srtop.reveal('.home .telegram', { interval: 600 });
srtop.reveal('.home .instagram', { interval: 600 });
srtop.reveal('.home .dev', { interval: 600 });

/* SCROLL ABOUT */
srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });


/* SCROLL SKILLS */
srtop.reveal('.skills .container', { interval: 200 });
srtop.reveal('.skills .container .bar', { delay: 400 });

/* SCROLL EDUCATION */
srtop.reveal('.education .box', { interval: 200 });

/* SCROLL PROJECTS */
srtop.reveal('.work .box', { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 });

/* SCROLL CONTACT */
srtop.reveal('.contact .container', { delay: 400 });
srtop.reveal('.contact .container .form-group', { delay: 400 });