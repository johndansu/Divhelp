// Student Portal Navigation
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  // Navigation click handling
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all links
      navLinks.forEach(l => l.classList.remove('active'));
      
      // Add active class to clicked link
      this.classList.add('active');
      
      // Get target section
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        // Smooth scroll to section
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Update active nav link based on scroll position
  window.addEventListener('scroll', function() {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
});

// Term Results Tabs Functionality
function showTermResults(term) {
  // Hide all term results
  const allTerms = document.querySelectorAll('.term-results');
  allTerms.forEach(t => t.classList.remove('active'));
  
  // Remove active class from all tabs
  const allTabs = document.querySelectorAll('.term-tab');
  allTabs.forEach(tab => tab.classList.remove('active'));
  
  // Show selected term results
  const selectedTerm = document.getElementById(`${term}-term`);
  if (selectedTerm) {
    selectedTerm.classList.add('active');
  }
  
  // Add active class to clicked tab
  event.target.classList.add('active');
}

// Download File Function
function downloadFile(filename) {
  // Create a temporary link element
  const link = document.createElement('a');
  link.href = `#`; // Placeholder - in real app this would be actual file URL
  
  // Set download attribute
  link.download = filename;
  
  // Create a simple text file content for demo
  const content = `This is a demo file: ${filename}\n\nGenerated on: ${new Date().toLocaleDateString()}\n\nThis is a placeholder file for demonstration purposes. In a real application, this would contain the actual document content.`;
  
  // Create blob and download
  const blob = new Blob([content], { type: 'text/plain' });
  link.href = URL.createObjectURL(blob);
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  
  // Clean up
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
  
  // Show success message
  showNotification(`Downloading ${filename}...`);
}

// Show notification function
function showNotification(message) {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  
  // Style the notification
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #059669;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    font-weight: 500;
    animation: slideIn 0.3s ease;
  `;
  
  // Add animation keyframes
  if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }
  
  // Add to page
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}
