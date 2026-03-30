export interface Report {
  id: string;
  image: string;
  location: string;
  district: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in-progress' | 'resolved' | 'rejected';
  damageType: 'pothole' | 'crack' | 'erosion' | 'flooding';
  description: string;
  dateReported: string;
  reportedBy: string;
  coordinates: { lat: number; lng: number };
}

export interface Testimonial {
  id: number;
  name: string;
  village: string;
  text: string;
  avatar: string;
}

export const mockReports: Report[] = [
  {
    id: 'RW001',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop',
    location: 'NH-44, Kothagudem Village',
    district: 'Bhadradri Kothagudem',
    severity: 'critical',
    status: 'in-progress',
    damageType: 'pothole',
    description: 'Large pothole causing accidents',
    dateReported: '2024-01-15',
    reportedBy: 'Rajesh Kumar',
    coordinates: { lat: 17.5501, lng: 80.6193 }
  },
  {
    id: 'RW002',
    image: 'https://images.unsplash.com/photo-1584445584400-ccaf6f5b3c4f?w=400&h=300&fit=crop',
    location: 'Village Road, Mahabubabad',
    district: 'Mahabubabad',
    severity: 'high',
    status: 'resolved',
    damageType: 'crack',
    description: 'Deep cracks on main village road',
    dateReported: '2024-01-12',
    reportedBy: 'Lakshmi Devi',
    coordinates: { lat: 17.5969, lng: 80.0034 }
  },
  {
    id: 'RW003',
    image: 'https://images.unsplash.com/photo-1533073526757-2c8ca1df9f1c?w=400&h=300&fit=crop',
    location: 'SH-9, Nalgonda',
    district: 'Nalgonda',
    severity: 'medium',
    status: 'pending',
    damageType: 'erosion',
    description: 'Road erosion due to heavy rains',
    dateReported: '2024-01-18',
    reportedBy: 'Suresh Reddy',
    coordinates: { lat: 17.0512, lng: 79.2673 }
  },
  {
    id: 'RW004',
    image: 'https://images.unsplash.com/photo-1593642532400-2682810df593?w=400&h=300&fit=crop',
    location: 'Main Road, Warangal Rural',
    district: 'Warangal',
    severity: 'high',
    status: 'in-progress',
    damageType: 'flooding',
    description: 'Water logging after rain',
    dateReported: '2024-01-14',
    reportedBy: 'Anusha Rani',
    coordinates: { lat: 17.9689, lng: 79.5941 }
  },
  {
    id: 'RW005',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop',
    location: 'NH-163, Khammam',
    district: 'Khammam',
    severity: 'low',
    status: 'resolved',
    damageType: 'crack',
    description: 'Minor surface cracks',
    dateReported: '2024-01-10',
    reportedBy: 'Mohammed Ali',
    coordinates: { lat: 17.2473, lng: 80.1514 }
  },
  {
    id: 'RW006',
    image: 'https://images.unsplash.com/photo-1584445584400-ccaf6f5b3c4f?w=400&h=300&fit=crop',
    location: 'Village Road, Adilabad',
    district: 'Adilabad',
    severity: 'critical',
    status: 'pending',
    damageType: 'pothole',
    description: 'Multiple deep potholes',
    dateReported: '2024-01-20',
    reportedBy: 'Sita Devi',
    coordinates: { lat: 19.6638, lng: 78.5313 }
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Ramesh Kumar',
    village: 'Kothagudem Village',
    text: 'RoadWatch helped us get our village road repaired in just 2 weeks! The tracking feature kept us updated throughout the process.',
    avatar: '👨‍🌾'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    village: 'Mahabubabad',
    text: 'Easy to use and very effective. Our complaint was resolved quickly and we could see the progress in real-time.',
    avatar: '👩'
  },
  {
    id: 3,
    name: 'Venkat Reddy',
    village: 'Nalgonda',
    text: 'This platform has made it so simple for us to report road issues. Great initiative for rural development!',
    avatar: '👨'
  }
];

export const userReports: Report[] = mockReports.slice(0, 4);

export const adminStats = {
  totalReports: 10234,
  resolved: 8567,
  inProgress: 1234,
  pending: 433,
  villages: 523,
  districts: 51
};

export const chartData = {
  monthlyReports: [
    { month: 'Jan', reports: 850 },
    { month: 'Feb', reports: 920 },
    { month: 'Mar', reports: 1100 },
    { month: 'Apr', reports: 980 },
    { month: 'May', reports: 1250 },
    { month: 'Jun', reports: 1340 }
  ],
  severityDistribution: [
    { name: 'Low', value: 2340, color: '#4CAF50' },
    { name: 'Medium', value: 3890, color: '#FFC107' },
    { name: 'High', value: 2567, color: '#FF9800' },
    { name: 'Critical', value: 1437, color: '#F44336' }
  ],
  statusDistribution: [
    { name: 'Resolved', value: 8567 },
    { name: 'In Progress', value: 1234 },
    { name: 'Pending', value: 433 }
  ]
};
