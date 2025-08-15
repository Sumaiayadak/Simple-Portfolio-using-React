import './Projects.css';

function Projects() {
    return (
        <section id="projects">
            <h3 className="projects-title">Projects</h3>
            <div id="carouselExampleFade" className="carousel slide carousel-fade">
                
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <div className="project-card">
                            <img src="/images/Screenshot 2025-08-14 092701.png" className="d-block w-100" alt="..." />
                            <h4>TO DO LIST</h4>
                            <p>A simple To-Do List app to add tasks, mark them complete or delete them, filter by status, and display them in a clean CSS-styled interface </p>
                            <a href="https://drive.google.com/drive/folders/1Zo-QPETKHN_lPveFs0S_J40kRGZiG5t-" target="_blank" rel="noopener noreferrer">View project</a>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <div className="project-card">
                            <img src="/images/HTML screenshot1.png" className="d-block w-100" alt="..." />
                            <h4>Daily newspaper</h4>
                            <p>A simple online newspaper project using headings, paragraphs, formatting tags, meta tags for SEO, and tables to organize content</p>
                            <a href="https://drive.google.com/drive/folders/1uOYzLn-cIjBAnvOxAVQAkcUtAemcDYMo" target="_blank" rel="noopener noreferrer">View project</a>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <div className="project-card">
                            <img src="/images/css.png" className="d-block w-100" alt="..." />
                            <h4>mini Portfolio</h4>
                            <p>A mini website project using HTML and CSS with responsive design, multiple sections, a contact form, SEO, media, and HTML5 semantic tags</p>
                            <a href="https://drive.google.com/drive/folders/1BHTauwN1t0Lo1UIN43_AE_wx4NKQngKG" target="_blank" rel="noopener noreferrer">View project</a>
                        </div>
                    </div>
                </div>
                
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </section>
    );
}

export default Projects;
