const employees = [
  {
    id: 1,
    name: "Ali Khan",
    email: "employee1@me.com",
    password: "123",

    tasksCount: {
      active: 1,
      complete: 1,
      failed: 1,
      newTask: 1
    },

    tasks: [
      {
        title: "Fix login bug",
        description: "Resolve issue with user login authentication",
        taskDate: "12-01-2026",
        category: "Backend",
        active: true,
        complete: false,
        failed: false,
        newTask: true
      },
      {
        title: "Update dashboard UI",
        description: "Improve layout and responsiveness",
        taskDate: "18-01-2026",
        category: "Frontend",
        active: false,
        complete: true,
        failed: false,
        newTask: false
      },
      {
        title: "Write API docs",
        description: "Document all endpoints",
        taskDate: "22-01-2026",
        category: "Documentation",
        active: false,
        complete: false,
        failed: true,
        newTask: false
      }
    ]
  },

  {
    id: 2,
    name: "Ahmed Raza",
    email: "employee2@me.com",
    password: "123",

    tasksCount: {
      active: 2,
      complete: 1,
      failed: 1,
      newTask: 1
    },

    tasks: [
      {
        title: "Create user profile page",
        description: "Design and implement profile UI",
        taskDate: "05-02-2026",
        category: "UI/UX",
        active: true,
        complete: false,
        failed: false,
        newTask: true
      },
      {
        title: "Fix logout issue",
        description: "Ensure proper session termination",
        taskDate: "10-02-2026",
        category: "Authentication",
        active: false,
        complete: true,
        failed: false,
        newTask: false
      },
      {
        title: "Optimize images",
        description: "Reduce load time of images",
        taskDate: "14-02-2026",
        category: "Performance",
        active: false,
        complete: false,
        failed: true,
        newTask: false
      },
      {
        title: "Add validation",
        description: "Form validation for signup",
        taskDate: "17-02-2026",
        category: "Frontend",
        active: true,
        complete: false,
        failed: false,
        newTask: false
      }
    ]
  },

  {
    id: 3,
    name: "Usman Tariq",
    email: "employee3@me.com",
    password: "123",

    tasksCount: {
      active: 1,
      complete: 1,
      failed: 1,
      newTask: 1
    },

    tasks: [
      {
        title: "Database backup",
        description: "Schedule daily backups",
        taskDate: "01-03-2026",
        category: "Database",
        active: false,
        complete: true,
        failed: false,
        newTask: false
      },
      {
        title: "Fix payment bug",
        description: "Resolve transaction failure issue",
        taskDate: "06-03-2026",
        category: "Backend",
        active: true,
        complete: false,
        failed: false,
        newTask: true
      },
      {
        title: "Email notifications",
        description: "Implement email alerts",
        taskDate: "11-03-2026",
        category: "Notifications",
        active: false,
        complete: false,
        failed: true,
        newTask: false
      }
    ]
  },

  {
    id: 4,
    name: "Hamza Malik",
    email: "employee4@me.com",
    password: "123",

    tasksCount: {
      active: 2,
      complete: 1,
      failed: 1,
      newTask: 1
    },

    tasks: [
      {
        title: "Redesign homepage",
        description: "Update homepage UI/UX",
        taskDate: "03-04-2026",
        category: "Design",
        active: true,
        complete: false,
        failed: false,
        newTask: true
      },
      {
        title: "Fix CSS issues",
        description: "Resolve styling bugs",
        taskDate: "08-04-2026",
        category: "Frontend",
        active: false,
        complete: true,
        failed: false,
        newTask: false
      },
      {
        title: "Cross-browser testing",
        description: "Ensure compatibility",
        taskDate: "13-04-2026",
        category: "Testing",
        active: false,
        complete: false,
        failed: true,
        newTask: false
      },
      {
        title: "Add animations",
        description: "Enhance UI with animations",
        taskDate: "16-04-2026",
        category: "UI Effects",
        active: true,
        complete: false,
        failed: false,
        newTask: false
      }
    ]
  },

  {
    id: 5,
    name: "Bilal Sheikh",
    email: "employee5@me.com",
    password: "123",

    tasksCount: {
      active: 1,
      complete: 1,
      failed: 1,
      newTask: 1
    },

    tasks: [
      {
        title: "Setup CI/CD",
        description: "Automate deployment pipeline",
        taskDate: "02-05-2026",
        category: "DevOps",
        active: true,
        complete: false,
        failed: false,
        newTask: true
      },
      {
        title: "Fix server crash",
        description: "Resolve backend crash issue",
        taskDate: "07-05-2026",
        category: "Server",
        active: false,
        complete: true,
        failed: false,
        newTask: false
      },
      {
        title: "Security audit",
        description: "Check for vulnerabilities",
        taskDate: "12-05-2026",
        category: "Security",
        active: false,
        complete: false,
        failed: true,
        newTask: false
      }
    ]
  },

  {
    id: 6,
    name: "Saad Hussain",
    email: "employee6@me.com",
    password: "123",

    tasksCount: {
      active: 2,
      complete: 1,
      failed: 1,
      newTask: 1
    },

    tasks: [
      {
        title: "Write unit tests",
        description: "Increase code coverage",
        taskDate: "09-06-2026",
        category: "Testing",
        active: true,
        complete: false,
        failed: false,
        newTask: true
      },
      {
        title: "Fix bugs",
        description: "Resolve reported issues",
        taskDate: "14-06-2026",
        category: "Debugging",
        active: false,
        complete: true,
        failed: false,
        newTask: false
      },
      {
        title: "Refactor code",
        description: "Improve code structure",
        taskDate: "19-06-2026",
        category: "Code Quality",
        active: false,
        complete: false,
        failed: true,
        newTask: false
      },
      {
        title: "Update dependencies",
        description: "Upgrade outdated packages",
        taskDate: "24-06-2026",
        category: "Maintenance",
        active: true,
        complete: false,
        failed: false,
        newTask: false
      }
    ]
  }
]

const admin = [
  {
    id: 1,
    name: "Zain",
    email: "admin1@me.com",
    password: "1234"
  }
];

export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
}
export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees'))
  const admin = JSON.parse(localStorage.getItem("admin"))
  return { employees, admin }
}