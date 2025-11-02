const employees = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "emp1@company.com",
    password: "123",
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Prepare Sales Report",
        description: "Compile the monthly sales data and create a performance report.",
        date: "2025-10-30",
        category: "Reporting"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Client Feedback Summary",
        description: "Collect feedback from top 5 clients and summarize insights.",
        date: "2025-10-25",
        category: "Client Relations"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Market Research Presentation",
        description: "Prepare slides on competitor analysis for internal meeting.",
        date: "2025-10-20",
        category: "Research"
      }
    ]
  },
  {
    id: 2,
    name: "Isha Patel",
    email: "emp2@company.com",
    password: "123",
    taskCount: { active: 2, newTask: 1, completed: 2, failed: 1 },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Update Website Content",
        description: "Revise the homepage and blog section for new campaign.",
        date: "2025-10-29",
        category: "Web Development"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "SEO Audit",
        description: "Perform SEO optimization check for all product pages.",
        date: "2025-10-27",
        category: "Marketing"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Team Meeting Notes",
        description: "Document action points from the last department meeting.",
        date: "2025-10-24",
        category: "Administration"
      },
      {
        taskNumber: 4,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Lead Conversion Report",
        description: "Analyze conversion data from September leads.",
        date: "2025-10-18",
        category: "Sales"
      }
    ]
  },
  {
    id: 3,
    name: "Rohan Verma",
    email: "emp3@company.com",
    password: "123",
    taskCount: { active: 2, newTask: 1, completed: 2, failed: 1 },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Design Banner",
        description: "Create promotional banner for Diwali campaign.",
        date: "2025-10-30",
        category: "Design"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Product Mockups",
        description: "Design and finalize mockups for the new app layout.",
        date: "2025-10-28",
        category: "Design"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Ad Poster Revision",
        description: "Fix alignment issues and typography for online ads.",
        date: "2025-10-23",
        category: "Advertising"
      },
      {
        taskNumber: 4,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Logo Variations",
        description: "Design multiple logo options for new sub-brand.",
        date: "2025-10-21",
        category: "Branding"
      }
    ]
  },
  {
    id: 4,
    name: "Neha Reddy",
    email: "emp4@company.com",
    password: "123",
    taskCount: { active: 1, newTask: 1, completed: 2, failed: 2 },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Database Backup",
        description: "Perform full backup of customer database and verify integrity.",
        date: "2025-10-30",
        category: "IT Operations"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Server Maintenance",
        description: "Update server security patches and run diagnostics.",
        date: "2025-10-26",
        category: "System Maintenance"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Email Server Fix",
        description: "Troubleshoot mail delivery delay issues.",
        date: "2025-10-20",
        category: "IT Support"
      },
      {
        taskNumber: 4,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Firewall Update",
        description: "Upgrade firewall configurations for enhanced protection.",
        date: "2025-10-22",
        category: "Security"
      },
      {
        taskNumber: 5,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Backup Testing",
        description: "Test recovery from previous backup to ensure reliability.",
        date: "2025-10-18",
        category: "Testing"
      }
    ]
  },
  {
    id: 5,
    name: "Priya Nair",
    email: "emp5@company.com",
    password: "123",
    taskCount: { active: 0, newTask: 1, completed: 2, failed: 1 },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Prepare HR Policies",
        description: "Draft new attendance and leave management policies.",
        date: "2025-10-30",
        category: "HR"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Recruitment Drive",
        description: "Schedule interviews and shortlist resumes for technical roles.",
        date: "2025-10-27",
        category: "Recruitment"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Employee Survey",
        description: "Design survey form for workplace satisfaction analysis.",
        date: "2025-10-21",
        category: "Employee Relations"
      },
      {
        taskNumber: 4,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Payroll Verification",
        description: "Verify and approve salary slips for this month.",
        date: "2025-10-23",
        category: "Finance"
      }
    ]
  }
];

const admin = [
  {
    id: 100,
    name: "Rahul Mehta",
    email: "admin@company.com",
    password: "123"
  }
];



export const setLocalStorage = () =>{
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () =>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees, admin}
}
