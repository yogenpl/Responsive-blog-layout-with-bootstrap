// Blog posts data
const blogPosts = [
    {
        id: 1,
        title: "Getting Started with Web Development",
        description: "Learn the fundamentals of HTML, CSS, and JavaScript to build your first website from scratch.",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        category: "Web Development",
        categoryColor: "bg-primary",
        date: "May 15, 2023"
    },
    {
        id: 2,
        title: "Mastering Bootstrap 5 Layouts",
        description: "Explore the powerful grid system and components in Bootstrap 5 to create responsive designs.",
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        category: "CSS Framework",
        categoryColor: "bg-success",
        date: "May 10, 2023"
    },
    {
        id: 3,
        title: "JavaScript Tips for Beginners",
        description: "Essential JavaScript concepts and best practices that every developer should know.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        category: "JavaScript",
        categoryColor: "bg-warning text-dark",
        date: "May 5, 2023"
    },
    {
        id: 4,
        title: "Mobile-First Design Principles",
        description: "Why designing for mobile first leads to better user experiences and improved performance.",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        category: "UX Design",
        categoryColor: "bg-info",
        date: "April 28, 2023"
    },
    {
        id: 5,
        title: "Data Visualization with Modern Tools",
        description: "How to create compelling data visualizations using popular JavaScript libraries and frameworks.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        category: "Data Science",
        categoryColor: "bg-danger",
        date: "April 20, 2023"
    },
    {
        id: 6,
        title: "Career Growth in Tech Industry",
        description: "Strategies for advancing your career in the rapidly evolving technology sector.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        category: "Career",
        categoryColor: "bg-secondary",
        date: "April 15, 2023"
    }
];

// Function to create blog post card HTML
function createBlogCard(post) {
    return `
        <div class="col-md-6 col-lg-4">
            <div class="card blog-card h-100 shadow-sm">
                <img src="${post.image}" class="card-img-top" alt="${post.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${post.title}</h5>
                    <p class="card-text flex-grow-1">${post.description}</p>
                    <div class="mt-auto">
                        <span class="badge ${post.categoryColor} mb-2">${post.category}</span>
                        <a href="#" class="btn btn-outline-primary">Read More</a>
                    </div>
                </div>
                <div class="card-footer text-muted">
                    <small>Published: ${post.date}</small>
                </div>
            </div>
        </div>
    `;
}

// Function to render all blog posts
function renderBlogPosts() {
    const blogPostsContainer = document.getElementById('blogPosts');
    
    if (blogPostsContainer) {
        blogPostsContainer.innerHTML = blogPosts.map(post => createBlogCard(post)).join('');
    }
}

// Function to initialize the application
function initApp() {
    renderBlogPosts();
    
    // Add any additional initialization code here
    console.log('Simple Blog application initialized');
    
    // Example: Add click event listeners to navigation items
    const navItems = document.querySelectorAll('.nav-link');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked nav item
            this.classList.add('active');
        });
    });
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);

// Additional utility functions can be added here

// Function to filter blog posts by category (example)
function filterByCategory(category) {
    const filteredPosts = blogPosts.filter(post => 
        post.category.toLowerCase() === category.toLowerCase()
    );
    
    const blogPostsContainer = document.getElementById('blogPosts');
    if (blogPostsContainer && filteredPosts.length > 0) {
        blogPostsContainer.innerHTML = filteredPosts.map(post => createBlogCard(post)).join('');
    }
}

// Function to reset filters and show all posts
function showAllPosts() {
    renderBlogPosts();
}