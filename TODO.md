# TODO: Enhance Flow with Authentication and Role-Based Dashboards

## Steps to Complete

- [x] Add new types: User and ServiceRequest to src/types/service.ts
- [x] Create AuthContext in src/context/AuthContext.tsx for user authentication state
- [x] Add Login page: src/pages/Login.tsx with form for email/password and role selection
- [x] Add Dashboard page: src/pages/Dashboard.tsx (conditionally render VendorDashboard or CustomerDashboard)
- [x] Add VendorDashboard page: src/pages/VendorDashboard.tsx with sections for services, requests, proofs, payments
- [x] Add CustomerDashboard page: src/pages/CustomerDashboard.tsx with browse, requests, tracking, payments
- [x] Update Navbar: Add Login/Logout buttons, Dashboard link, role switch toggle
- [x] Update App.tsx: Add routes for /login and /dashboard, wrap with AuthProvider
- [x] Add mock users and service requests to src/data/mockData.ts
- [x] Test responsive UX and flows
