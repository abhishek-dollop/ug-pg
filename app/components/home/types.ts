export interface CollegeItem {
  id: string;
  rank: number;
  name: string;
  location: string;
  rating: string;
  popularCourse: string;
  fees: string;
  image: string;
}

export interface UniversityItem {
  id: string;
  rank: number;
  name: string;
  location: string;
  established: string;
  accreditation: string;
  description: string;
  programs: string[];
  image: string;
}
