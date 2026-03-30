# RoadWatch 🛣️

A modern, responsive Rural Road Damage Reporting System built with React, TypeScript, Tailwind CSS, and Recharts.

## Features

### 🏠 Landing Page
- **Hero Section** with stunning background image and call-to-action buttons
- **Animated Statistics Counter** showing real-time metrics (10,000+ Reports, 8,500+ Resolved, 500+ Villages, 50+ Districts)
- **How It Works** section with 3 step-by-step cards
- **Recent Reports** grid with 6 cards featuring images, locations, severity badges, and status indicators
- **Interactive Map** with animated location pins
- **Testimonials Carousel** with auto-rotation
- **Comprehensive Footer** with links, social media, and government branding

### 📝 Report Form Page
- **4-Step Wizard** (Upload Photo → Location → Details → Review & Submit)
- **Drag-and-Drop Image Upload** with preview
- **Interactive Location Selection** with GPS coordinates
- **Damage Type Icons** (Pothole, Crack, Erosion, Flooding)
- **Severity Slider** with color-coded gradient (Green → Yellow → Orange → Red)
- **Progress Bar** showing current step
- **Form Validation** and review before submission

### 👤 Citizen Dashboard
- **User Profile** with welcome message and notification bell
- **Stats Cards** showing Total Reports, Pending, In Progress, and Resolved
- **Report New Issue** prominent CTA button
- **Reports Table** with sortable columns and status badges
- **Recent Activity** feed with timeline
- **Quick Navigation** to detailed report views

### 👨‍💼 Admin Dashboard
- **Dark Sidebar Navigation** with menu items
- **Top Search Bar** with admin profile
- **Statistics Cards** with trend indicators
- **Full-Width Interactive Map** with color-coded severity pins
- **Data Table** with all complaints (filterable and sortable)
- **Charts Section**:
  - Monthly Reports Bar Chart
  - Severity Distribution Pie Chart
  - Resolution Trend Line Chart
- **Quick Actions** for updating status and assigning teams

### 📋 Complaint Detail Page
- **Split Layout**: Large image on left, details on right
- **Status Timeline** (vertical stepper with dates and progress indicators)
- **Comprehensive Details**: Location, coordinates, date, reporter, damage type, description
- **Action Buttons** for admins (Update Status, Assign Team)
- **Comments Section** with threaded discussions
- **Real-time Status Updates**

## Design Features

### 🎨 Color Palette
- Primary Green: `#1B5E20`
- Orange: `#FF6F00`
- Blue: `#2196F3`
- Background Gray: `#F5F5F5`

### ✨ UI/UX Elements
- **Rounded Corners** for modern look
- **Subtle Shadows** for depth
- **Smooth Hover Effects** on all interactive elements
- **Fully Responsive** design (mobile, tablet, desktop)
- **Dark Mode Support** throughout the application
- **Glassmorphism Effects** on cards and overlays
- **Gradient Backgrounds** in hero and map sections
- **Custom Animations** (fade-in, bounce, transitions)

### 🔧 Technical Stack
- **React 19** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide React** for icons
- **Vite** for fast development and building

## Navigation Structure

```
/ (Home)
├── /report (Report Form)
├── /dashboard (Citizen Dashboard)
├── /complaint/:id (Complaint Details)
└── /admin (Admin Dashboard)
```

## Mock Data

The application includes comprehensive mock data for:
- 6 Sample Reports with images, locations, and status
- 3 Testimonials from citizens
- Admin Statistics and Analytics
- Chart Data for visualizations
- Timeline data for status tracking

## Accessibility Features

- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Color contrast compliance
- Responsive font sizes
- Screen reader friendly

## Performance Optimizations

- Lazy loading of components
- Optimized images
- Minimal bundle size
- Fast page transitions
- Efficient state management

## Future Enhancements

- Real-time notifications
- Email alerts
- SMS integration
- Advanced map filtering
- Export reports to PDF
- Multi-language support
- Mobile app version
- Real-time chat support

---

Built with ❤️ for Rural Development
