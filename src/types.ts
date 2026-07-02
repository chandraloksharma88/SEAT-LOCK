export interface College {
  id: string;
  name: string;
  location: string;
  rating: number;
  type: 'Engineering' | 'Management' | 'Medical' | 'Law' | 'Science' | 'Commerce';
  established: number;
  campusSize: string;
  averagePackage: string;
  highestPackage: string;
  coursesOffered: string[];
  image: string;
  logo: string;
  description: string;
  rank: string;
  keyHighlights: string[];
}

export interface Course {
  id: string;
  name: string;
  fullName: string;
  duration: string;
  eligibility: string;
  averageFee: string;
  popularSpecializations: string[];
  description: string;
}

export interface CounselingLead {
  id: string;
  name: string;
  phone: string;
  course: string;
  preferredCollege?: string;
  timestamp: string;
  status: 'new' | 'contacted' | 'resolved';
}

export interface Testimonial {
  id: string;
  studentName: string;
  collegeName: string;
  courseName: string;
  yearOfAdmission: number;
  feedback: string;
  rating: number;
  avatar: string;
}
