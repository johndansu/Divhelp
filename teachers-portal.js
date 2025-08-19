// Teachers Portal Navigation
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

  // Set current date for attendance
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('attendance-date').value = today;
});

// Marking Tabs Functionality
function showGradingTab(tab) {
  // Hide all marking content
  const allContent = document.querySelectorAll('.grading-content');
  allContent.forEach(content => content.classList.remove('active'));
  
  // Remove active class from all tabs
  const allTabs = document.querySelectorAll('.grading-tab');
  allTabs.forEach(tabElement => tabElement.classList.remove('active'));
  
  // Show selected marking content
  const selectedContent = document.getElementById(`${tab}-grading`);
  if (selectedContent) {
    selectedContent.classList.add('active');
  }
  
  // Add active class to clicked tab
  event.target.classList.add('active');
}

// Mark Management Functions
function addNewGrade() {
  showNotification('Add New Student functionality will be implemented here');
}

function saveGrade(button) {
  const row = button.closest('.grade-row');
  const inputs = row.querySelectorAll('.grade-input');
  let total = 0;
  
  inputs.forEach(input => {
    total += parseInt(input.value) || 0;
  });
  
  // Update total and grade
  const totalSpan = row.querySelector('.total-grade');
  const gradeSpan = row.querySelector('.final-grade');
  
  totalSpan.textContent = `${total}/95`;
  
  // Calculate Nigerian grade
  const percentage = (total / 95) * 100;
  const grade = calculateNigerianGrade(percentage);
  gradeSpan.textContent = grade;
  
  // Show success message
  showNotification('Mark saved successfully!');
  
  // Disable save button temporarily
  button.disabled = true;
  button.textContent = 'Saved';
  button.style.background = '#059669';
  
  setTimeout(() => {
    button.disabled = false;
    button.textContent = 'Save';
    button.style.background = '';
  }, 2000);
}

function calculateNigerianGrade(percentage) {
  if (percentage >= 90) return 'A1';
  if (percentage >= 80) return 'A2';
  if (percentage >= 70) return 'B1';
  if (percentage >= 60) return 'B2';
  if (percentage >= 50) return 'B3';
  if (percentage >= 40) return 'C1';
  if (percentage >= 30) return 'C2';
  if (percentage >= 20) return 'C3';
  return 'F';
}

// Class Management Functions
function openClassDetails(classId) {
  showNotification(`Opening class details for ${classId.toUpperCase()}`);
}

function takeAttendance(classId) {
  // Load class attendance
  document.getElementById('class-select').value = classId;
  loadClassAttendance();
  
  // Scroll to attendance section
  document.getElementById('attendance').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

// Attendance Management Functions
function loadClassAttendance() {
  const classSelect = document.getElementById('class-select');
  const selectedClass = classSelect.value;
  
  if (!selectedClass) return;
  
  showNotification(`Loading attendance for ${selectedClass.toUpperCase()}`);
  
  // In a real application, this would fetch student data from the server
  // For now, we'll just show a success message
}

function saveAttendance() {
  const classSelect = document.getElementById('class-select');
  const dateInput = document.getElementById('attendance-date');
  
  if (!classSelect.value) {
    showNotification('Please select a class first', 'error');
    return;
  }
  
  if (!dateInput.value) {
    showNotification('Please select a date first', 'error');
    return;
  }
  
  // Collect attendance data
  const attendanceRows = document.querySelectorAll('.attendance-row');
  const attendanceData = [];
  
  attendanceRows.forEach(row => {
    const studentName = row.querySelector('span:first-child').textContent;
    const status = row.querySelector('.attendance-status').value;
    const remarks = row.querySelector('.attendance-remarks').value;
    
    attendanceData.push({
      student: studentName,
      status: status,
      remarks: remarks
    });
  });
  
  // Show success message
  showNotification(`Attendance saved for ${classSelect.value.toUpperCase()} on ${dateInput.value}`);
  
  // Reset form
  classSelect.value = '';
  dateInput.value = new Date().toISOString().split('T')[0];
}

// Assignment Management Functions
function createAssignment() {
  showNotification('Set New Assignment form will open here');
}

function editAssignment(button) {
  const assignmentTitle = button.closest('.assignment-item').querySelector('h3').textContent;
  showNotification(`Editing assignment: ${assignmentTitle}`);
}

function viewSubmissions(button) {
  const assignmentTitle = button.closest('.assignment-item').querySelector('h3').textContent;
  showNotification(`Viewing submissions for: ${assignmentTitle}`);
}

function deleteAssignment(button) {
  const assignmentTitle = button.closest('.assignment-item').querySelector('h3').textContent;
  
  if (confirm(`Are you sure you want to delete "${assignmentTitle}"?`)) {
    button.closest('.assignment-item').remove();
    showNotification(`Assignment "${assignmentTitle}" deleted successfully`);
  }
}

// Report Functions
function generateReport(reportType) {
  const reportNames = {
    'class-performance': 'Class Performance Report',
    'student-individual': 'Individual Student Report',
    'subject-analysis': 'Subject Analysis Report'
  };
  
  showNotification(`Generating ${reportNames[reportType]}...`);
  
  // Simulate report generation
  setTimeout(() => {
    showNotification(`${reportNames[reportType]} generated successfully!`, 'success');
  }, 2000);
}

function viewReport(reportType) {
  const reportNames = {
    'class-performance': 'Class Performance',
    'progress-tracking': 'Progress Tracking',
    'attendance-summary': 'Attendance Summary',
    'grade-distribution': 'Mark Distribution'
  };
  
  showNotification(`Opening ${reportNames[reportType]} report...`);
}

// Notification System
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  
  // Set notification type
  const colors = {
    'info': '#1f2937',
    'success': '#059669',
    'error': '#dc2626',
    'warning': '#d97706'
  };
  
  const color = colors[type] || colors.info;
  
  // Style the notification
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${color};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    font-weight: 500;
    animation: slideIn 0.3s ease;
    max-width: 300px;
    word-wrap: break-word;
  `;
  
  // Add animation keyframes if not already present
  if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
  
  // Add to page
  document.body.appendChild(notification);
  
  // Remove after 4 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 4000);
}

// Auto-calculate marks when input values change
document.addEventListener('input', function(e) {
  if (e.target.classList.contains('grade-input')) {
    const row = e.target.closest('.grade-row');
    const inputs = row.querySelectorAll('.grade-input');
    let total = 0;
    
    inputs.forEach(input => {
      total += parseInt(input.value) || 0;
    });
    
    // Update total
    const totalSpan = row.querySelector('.total-grade');
    if (totalSpan) {
      totalSpan.textContent = `${total}/95`;
    }
    
    // Update grade
    const gradeSpan = row.querySelector('.final-grade');
    if (gradeSpan) {
      const percentage = (total / 95) * 100;
      const grade = calculateNigerianGrade(percentage);
      gradeSpan.textContent = grade;
    }
  }
});