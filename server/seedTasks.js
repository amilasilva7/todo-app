const mongoose = require('mongoose');
const Todo = require('./models/Todo');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/todo-app')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const sampleTasks = [
  // Long title + Short description
  { title: 'Complete comprehensive quarterly financial report with all departmental budgets', description: 'Due by Friday' },
  { title: 'Implement new authentication system with multi-factor authentication support', description: 'Security critical' },
  { title: 'Review and update API documentation for consistency with v2.0 specs', description: 'Update docs' },

  // Short title + Long description
  { title: 'Team Meeting', description: 'Discuss Q4 objectives, review project timelines, allocate resources for upcoming campaigns, and address any blockers the team is facing' },
  { title: 'Code Review', description: 'Review pull request #456 for the new payment gateway integration, check for security vulnerabilities, ensure coding standards are met, and provide feedback' },
  { title: 'Deploy Update', description: 'Push version 2.1.0 to production, verify all endpoints are working correctly, monitor system performance, and rollback if any issues occur' },

  // Long title + Long description
  { title: 'Develop customer feedback analysis system that integrates with touchpoints', description: 'Analyze feedback from support tickets, surveys, social media, and reviews. Create actionable insights and report findings to management team' },
  { title: 'Create automated testing framework for mobile apps with critical coverage', description: 'Set up CI/CD pipeline, implement unit tests, integration tests, and end-to-end tests. Document testing procedures and train team members' },
  { title: 'Redesign admin dashboard UI to improve usability and reduce support tickets', description: 'Conduct user research, create wireframes, implement new design, perform A/B testing, and measure impact on user satisfaction and support volume' },

  // Short title + Short description
  { title: 'Buy groceries', description: 'Milk, bread, eggs' },
  { title: 'Call dentist', description: 'Schedule appointment' },
  { title: 'Pay bills', description: 'Utilities and rent' },
  { title: 'Fix bug', description: 'Login issue' },
  { title: 'Send email', description: 'To client' },
  { title: 'Update profile', description: 'Add photo' },
  { title: 'Backup data', description: 'Weekly backup' },
  { title: 'Clean desk', description: 'Organize files' },

  // Mixed variations
  { title: 'Implement ML model for customer churn prediction using historical data', description: 'Success' },
  { title: 'Q4 Planning', description: 'Create detailed strategy for product launches, marketing campaigns, and team hiring plans with budget allocations' },
  { title: 'Optimize database queries for better performance and reduce load times', description: 'In progress' },
  { title: 'Design System', description: 'Build comprehensive component library' },
  { title: 'Define product roadmap for next two quarters with cross-functional teams', description: 'Meetings scheduled' },

  // More variety
  { title: 'Write Blog Post', description: 'Cloud migration strategies and best practices for enterprise systems' },
  { title: 'Develop mobile app for iOS and Android with offline functionality', description: 'Q1 launch' },
  { title: 'Training', description: 'Onboard new team members, provide documentation, mentorship, and setup development environment' },
  { title: 'Setup CI/CD pipeline', description: 'Done' },
  { title: 'Create security audit of all systems to identify vulnerabilities', description: 'Quarterly review' },

  { title: 'Prepare stakeholder presentation on project progress and budget', description: 'Next week' },
  { title: 'Lunch Meeting', description: 'Discuss partnership opportunities with potential clients from tech industry' },
  { title: 'Refactor legacy code to improve maintainability and reduce technical debt', description: 'Ongoing' },
  { title: 'Marketing Campaign', description: 'Social media campaign planning and execution' },
  { title: 'Build CRM and marketing automation platform integration with sync', description: 'Salesforce sync' },

  { title: 'Research', description: 'Competitive analysis and market research report' },
  { title: 'Implement advanced caching using Redis for frequently accessed data', description: 'Performance' },
  { title: 'Vacation Planning', description: 'Book flights and hotels for team retreat' },
  { title: 'Create ETL data pipeline for processing millions of records daily', description: 'Big data' },
  { title: 'Gym', description: 'Workout session and fitness training' },

  { title: 'Develop customer portal with real-time analytics and recommendations', description: 'User experience focus' },
  { title: 'Meeting with vendors', description: 'Negotiate contracts and pricing' },
  { title: 'Write technical documentation for microservices architecture deployment', description: 'Knowledge base' },
  { title: 'Networking Event', description: 'Attend tech conference and network' },
  { title: 'Implement payment system with multiple currencies and methods', description: 'Stripe integration' },

  { title: 'Lunch Break', description: 'Grab food and relax' },
  { title: 'Establish monitoring system for production to ensure 99.9% uptime', description: 'DevOps critical' },
  { title: 'Brainstorm Session', description: 'New product ideas and features' },
  { title: 'Build real-time notification system using WebSockets for engagement', description: 'Socket.io' },
  { title: 'Shopping', description: 'Buy new clothes and accessories' },

  { title: 'Create API documentation with examples and clients for languages', description: 'Developer portal' },
  { title: 'Run Marathon', description: 'Complete training plan and prepare' },
  { title: 'Implement role-based access control for different user types', description: 'Security feature' },
  { title: 'Dentist Appointment', description: 'Regular checkup and cleaning' },
  { title: 'Develop field service app with offline maps and job tracking', description: 'GPS enabled' },

  { title: 'Car Wash', description: 'Regular maintenance and detailing' },
  { title: 'Build analytics dashboard with data visualization capabilities', description: 'Business intelligence' },
  { title: 'Review Job Resumes', description: 'Screening for new positions' },
  { title: 'Create automated backup and disaster recovery system', description: 'Cloud backup' },
  { title: 'Book Flight Tickets', description: 'Travel for business trip next month' },
];

const seedDatabase = async () => {
  try {
    // Clear existing todos
    await Todo.deleteMany({});
    console.log('Cleared existing todos');

    // Create 100 tasks
    const tasks = [];
    for (let i = 0; i < 100; i++) {
      const sampleTask = sampleTasks[i % sampleTasks.length];
      const isCompleted = i < 85; // First 85 are completed, rest are pending

      tasks.push({
        title: `${sampleTask.title} ${i + 1}`,
        description: sampleTask.description,
        done: isCompleted,
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date in last 30 days
      });
    }

    // Insert all tasks
    await Todo.insertMany(tasks);
    console.log(`Successfully created ${tasks.length} tasks (85 completed, 15 pending)`);

    // Verify counts
    const completedCount = await Todo.countDocuments({ done: true });
    const pendingCount = await Todo.countDocuments({ done: false });
    console.log(`Completed: ${completedCount}, Pending: ${pendingCount}`);

    mongoose.connection.close();
    console.log('Database seeding completed and connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();
