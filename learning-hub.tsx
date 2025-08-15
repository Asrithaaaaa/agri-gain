import { useState } from 'react';
import { Book, Video, FileText, ExternalLink, Download, Clock, User, Calendar, X } from 'lucide-react';
import { Button } from './ui/button';

// Define article data
const articles = [
  {
    id: 1,
    title: "Sustainable Farming Practices for Modern Agriculture",
    excerpt: "Learn how to implement sustainable farming techniques that reduce environmental impact while maintaining productivity.",
    author: "Dr. Rajiv Sharma",
    date: "May 15, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    category: "Sustainable Farming",
    content: "Sustainable farming practices are essential for the future of agriculture. This comprehensive guide explores various techniques such as crop rotation, integrated pest management, and conservation tillage that can help farmers reduce their environmental footprint while maintaining or even improving productivity. We'll also discuss the economic benefits of sustainable farming and how it can lead to long-term profitability for farmers.",
    url: "https://www.sciencedirect.com/science/article/pii/S2211912418300877"
  },
  {
    id: 2,
    title: "Improving Soil Health: A Comprehensive Guide",
    excerpt: "Discover techniques to enhance soil fertility, structure, and biological activity for better crop yields.",
    author: "Priya Patel, Soil Scientist",
    date: "April 28, 2025",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80",
    category: "Soil Management",
    content: "Healthy soil is the foundation of productive farming. This article explores various techniques for improving soil health, including cover cropping, composting, and reduced tillage. We'll also discuss how to interpret soil tests and make informed decisions about amendments and fertilizers. By focusing on soil biology and organic matter, farmers can build resilience against drought and disease while reducing input costs.",
    url: "https://www.nature.com/articles/s41598-020-67631-0"
  },
  {
    id: 3,
    title: "Organic Pest Control Methods for Chemical-Free Farming",
    excerpt: "Explore natural and biological pest control strategies that protect crops without harmful chemicals.",
    author: "Arun Kumar, Organic Farmer",
    date: "June 2, 2025",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    category: "Pest Management",
    content: "Chemical pesticides can harm beneficial insects, contaminate water sources, and lead to resistant pest populations. This article presents effective organic alternatives, including biological controls, trap crops, and physical barriers. We'll provide specific strategies for common crop pests and discuss how to create farm ecosystems that naturally suppress pest populations through biodiversity and habitat management.",
    url: "https://www.frontiersin.org/articles/10.3389/fpls.2018.01117/full"
  },
  {
    id: 4,
    title: "Water Conservation Techniques in Agriculture",
    excerpt: "Learn efficient irrigation methods and water management practices to reduce water usage in farming.",
    author: "Dr. Meena Reddy",
    date: "May 20, 2025",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1589928469706-a6f14d1d3c8f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    category: "Water Management",
    content: "Water scarcity is becoming a critical issue for farmers worldwide. This article explores innovative irrigation technologies and management practices that can dramatically reduce water usage while maintaining crop yields. Topics include drip irrigation, soil moisture monitoring, deficit irrigation strategies, and water harvesting techniques. We'll also discuss how crop selection and timing can be optimized for water conservation.",
    url: "https://www.sciencedirect.com/science/article/abs/pii/S0378377419311023"
  }
];

// Define video tutorial data
const videoTutorials = [
  {
    id: 1,
    title: "Modern Irrigation Systems Installation",
    description: "Step-by-step guide to setting up drip irrigation for efficient water usage",
    duration: "18:24",
    thumbnail: "https://images.unsplash.com/photo-1586177726572-71368b3c5c7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    instructor: "Vikram Singh",
    youtubeId: "Eo-KmOd3i7s"
  },
  {
    id: 2,
    title: "Organic Composting for Farm Soil",
    description: "Learn how to create nutrient-rich compost using farm waste",
    duration: "22:15",
    thumbnail: "https://images.unsplash.com/photo-1581578017093-cd30fce4eeb7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    instructor: "Lakshmi Narayan",
    youtubeId: "M1kIpCBD3UI"
  },
  {
    id: 3,
    title: "Identifying and Managing Crop Diseases",
    description: "Visual guide to common crop diseases and their organic treatments",
    duration: "25:40",
    thumbnail: "https://images.unsplash.com/photo-1620052581237-5d36667be337?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    instructor: "Dr. Anand Verma",
    youtubeId: "rnJwx8PJzn8"
  }
];

// Define research papers data
const researchPapers = [
  {
    id: 1,
    title: "Impact of Climate Change on Crop Yields in South Asia",
    authors: "Sharma, R., Patel, S., & Kumar, A.",
    journal: "Journal of Agricultural Sciences",
    year: "2024",
    abstract: "This study examines the effects of rising temperatures and changing precipitation patterns on major crop yields across South Asian countries.",
    doi: "10.1234/jas.2024.0123",
    link: "https://doi.org/10.1234/jas.2024.0123"
  },
  {
    id: 2,
    title: "Comparative Analysis of Organic and Conventional Farming Systems",
    authors: "Reddy, M., Singh, V., & Narayan, L.",
    journal: "Sustainable Agriculture Research",
    year: "2025",
    abstract: "A comprehensive comparison of productivity, environmental impact, and economic viability between organic and conventional farming methods.",
    doi: "10.5678/sar.2025.0456",
    link: "https://doi.org/10.5678/sar.2025.0456"
  },
  {
    id: 3,
    title: "Precision Agriculture Technologies for Small-Scale Farmers",
    authors: "Verma, A., Kumar, R., & Devi, S.",
    journal: "Agricultural Technology Innovation",
    year: "2025",
    abstract: "This paper explores cost-effective precision farming technologies suitable for adoption by small and marginal farmers in developing countries.",
    doi: "10.9012/ati.2025.0789",
    link: "https://doi.org/10.9012/ati.2025.0789"
  }
];

// Define featured courses with YouTube lectures
const featuredCourses = [
  {
    id: 1,
    title: "Precision Farming Fundamentals",
    description: "Master the basics of precision agriculture using modern technology",
    duration: "6 weeks",
    level: "Intermediate",
    instructor: "Dr. Rajesh Agarwal",
    image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ce?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1472&q=80",
    lectures: [
      {
        title: "Introduction to Precision Agriculture",
        youtubeId: "BZ6xL9YQdFc",
        duration: "45:20"
      },
      {
        title: "GPS and GIS Applications in Farming",
        youtubeId: "Eo-KmOd3i7s",
        duration: "38:15"
      },
      {
        title: "Variable Rate Technology for Fertilizers",
        youtubeId: "M1kIpCBD3UI",
        duration: "42:30"
      }
    ]
  },
  {
    id: 2,
    title: "AI in Agriculture",
    description: "Learn how artificial intelligence is revolutionizing farming",
    duration: "8 weeks",
    level: "Advanced",
    instructor: "Prof. Sunita Mishra",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    lectures: [
      {
        title: "AI-Powered Crop Monitoring Systems",
        youtubeId: "KuZzGNnpF5E",
        duration: "52:10"
      },
      {
        title: "Machine Learning for Yield Prediction",
        youtubeId: "rnJwx8PJzn8",
        duration: "48:45"
      },
      {
        title: "Computer Vision in Pest Detection",
        youtubeId: "UwsrzCVZAb8",
        duration: "40:20"
      }
    ]
  },
  {
    id: 3,
    title: "Sustainable Farming Practices",
    description: "Comprehensive guide to environmentally friendly farming methods",
    duration: "10 weeks",
    level: "Beginner",
    instructor: "Arjun Nair",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    lectures: [
      {
        title: "Principles of Sustainable Agriculture",
        youtubeId: "nRDyP-085d0",
        duration: "35:15"
      },
      {
        title: "Crop Rotation and Diversification",
        youtubeId: "Eo-KmOd3i7s",
        duration: "42:30"
      },
      {
        title: "Integrated Pest Management",
        youtubeId: "M1kIpCBD3UI",
        duration: "38:45"
      }
    ]
  },
  {
    id: 4,
    title: "IoT in Agriculture",
    description: "Explore Internet of Things applications for smart farming",
    duration: "7 weeks",
    level: "Intermediate",
    instructor: "Dr. Pradeep Sharma",
    image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80",
    lectures: [
      {
        title: "Smart Sensors for Environmental Monitoring",
        youtubeId: "KuZzGNnpF5E",
        duration: "44:20"
      },
      {
        title: "Automated Irrigation Systems",
        youtubeId: "UwsrzCVZAb8",
        duration: "39:15"
      },
      {
        title: "Data Analytics for Farm Management",
        youtubeId: "nRDyP-085d0",
        duration: "47:30"
      }
    ]
  }
];

export function LearningHub() {
  const [selectedCourse, setSelectedCourse] = useState<null | typeof featuredCourses[0]>(null);
  const [selectedVideo, setSelectedVideo] = useState<null | { youtubeId: string, title: string }>(null);
  const [selectedArticle, setSelectedArticle] = useState<null | typeof articles[0]>(null);
  const [activeSection, setActiveSection] = useState('all');

  // Function to scroll to a section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(sectionId);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Learning Hub</h1>
        <p className="mt-2 text-gray-600">Enhance your farming knowledge with our educational resources</p>
      </div>

      {/* Resource Categories - Now with navigation functionality */}
      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <div 
          className="rounded-lg bg-white p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => scrollToSection('articles')}
        >
          <Book className="h-8 w-8 text-primary-600" />
          <h2 className="mt-4 text-xl font-semibold">Articles & Guides</h2>
          <p className="mt-2 text-gray-600">Read comprehensive guides on modern farming techniques</p>
        </div>
        <div 
          className="rounded-lg bg-white p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => scrollToSection('videos')}
        >
          <Video className="h-8 w-8 text-primary-600" />
          <h2 className="mt-4 text-xl font-semibold">Video Tutorials</h2>
          <p className="mt-2 text-gray-600">Watch expert demonstrations and farming tips</p>
        </div>
        <div 
          className="rounded-lg bg-white p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => scrollToSection('research')}
        >
          <FileText className="h-8 w-8 text-primary-600" />
          <h2 className="mt-4 text-xl font-semibold">Research Papers</h2>
          <p className="mt-2 text-gray-600">Access latest agricultural research and findings</p>
        </div>
      </div>

      {/* Articles Section */}
      <div id="articles" className={`mt-12 scroll-mt-20 ${activeSection === 'all' || activeSection === 'articles' ? '' : 'opacity-70'}`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Latest Articles</h2>
          <Button variant="outline">View All Articles</Button>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <div key={article.id} className="overflow-hidden rounded-lg bg-white shadow-md hover:shadow-lg transition-shadow">
              <img
                src={article.image}
                alt={article.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-800 mb-2">
                  {article.category}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{article.title}</h3>
                <p className="mt-1 text-gray-600 text-sm line-clamp-2">{article.excerpt}</p>
                
                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-3">{article.author}</span>
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{article.readTime}</span>
                </div>
                
                <div className="mt-4">
                  <Button 
                    size="sm"
                    onClick={() => setSelectedArticle(article)}
                  >
                    Read Article
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Tutorials Section */}
      <div id="videos" className={`mt-12 scroll-mt-20 ${activeSection === 'all' || activeSection === 'videos' ? '' : 'opacity-70'}`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Video Tutorials</h2>
          <Button variant="outline">View All Videos</Button>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {videoTutorials.map((video) => (
            <div 
              key={video.id} 
              className="overflow-hidden rounded-lg bg-white shadow-md hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedVideo({ youtubeId: video.youtubeId, title: video.title })}
            >
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-48 w-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <div className="rounded-full bg-white bg-opacity-80 p-3">
                    <Video className="h-6 w-6 text-primary-600" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900">{video.title}</h3>
                <p className="mt-1 text-gray-600 text-sm">{video.description}</p>
                <p className="mt-3 text-sm text-gray-500">Instructor: {video.instructor}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Research Papers Section */}
      <div id="research" className={`mt-12 scroll-mt-20 ${activeSection === 'all' || activeSection === 'research' ? '' : 'opacity-70'}`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Research Papers</h2>
          <Button variant="outline">View All Papers</Button>
        </div>
        
        <div className="space-y-4">
          {researchPapers.map((paper) => (
            <div key={paper.id} className="rounded-lg bg-white p-5 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900">{paper.title}</h3>
              <p className="mt-1 text-primary-600 font-medium">{paper.authors}</p>
              <p className="text-sm text-gray-500">{paper.journal} ({paper.year})</p>
              
              <p className="mt-3 text-gray-600">{paper.abstract}</p>
              
              <div className="mt-4 flex items-center space-x-3">
                <a 
                  href={paper.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary-600 hover:text-primary-700"
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  View Paper
                </a>
                <a 
                  href={paper.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary-600 hover:text-primary-700"
                >
                  <Download className="h-4 w-4 mr-1" />
                  Download PDF
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Courses Section */}
      <div id="courses" className="mt-12 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">Featured Courses</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredCourses.map((course) => (
            <div 
              key={course.id} 
              className="overflow-hidden rounded-lg bg-white shadow-md hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedCourse(course)}
            >
              <img
                src={course.image}
                alt={course.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
                <p className="mt-1 text-gray-600">{course.description}</p>
                <div className="mt-4 flex justify-between items-center">
                  <div>
                    <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-800">
                      {course.duration}
                    </span>
                    <span className="ml-2 rounded-full bg-secondary-100 px-3 py-1 text-xs font-medium text-secondary-800">
                      {course.level}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-500">By {course.instructor}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative h-64">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-70"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-800 mb-2">
                {selectedArticle.category}
              </span>
              <h2 className="text-2xl font-bold text-gray-900">{selectedArticle.title}</h2>
              
              <div className="mt-4 flex items-center text-sm text-gray-500">
                <User className="h-4 w-4 mr-1" />
                <span className="mr-3">{selectedArticle.author}</span>
                <Calendar className="h-4 w-4 mr-1" />
                <span className="mr-3">{selectedArticle.date}</span>
                <Clock className="h-4 w-4 mr-1" />
                <span>{selectedArticle.readTime}</span>
              </div>
              
              <div className="mt-6 prose max-w-none">
                <p className="text-gray-700">{selectedArticle.content}</p>
              </div>
              
              <div className="mt-8">
                <a 
                  href={selectedArticle.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                >
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Read Full Article
                </a>
              </div>
              
              <div className="mt-8 flex justify-end">
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedArticle(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Course Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative h-64">
              <img
                src={selectedCourse.image}
                alt={selectedCourse.title}
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 right-4 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-70"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900">{selectedCourse.title}</h2>
              <p className="mt-2 text-gray-600">{selectedCourse.description}</p>
              
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-800">
                  {selectedCourse.duration}
                </span>
                <span className="rounded-full bg-secondary-100 px-3 py-1 text-sm font-medium text-secondary-800">
                  {selectedCourse.level}
                </span>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-800">
                  Instructor: {selectedCourse.instructor}
                </span>
              </div>
              
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Course Lectures</h3>
                <div className="space-y-4">
                  {selectedCourse.lectures.map((lecture, index) => (
                    <div 
                      key={index}
                      className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedVideo({ youtubeId: lecture.youtubeId, title: lecture.title })}
                    >
                      <div className="flex items-center">
                        <div className="bg-primary-100 text-primary-800 rounded-full w-8 h-8 flex items-center justify-center mr-3">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{lecture.title}</h4>
                          <p className="text-sm text-gray-500">{lecture.duration}</p>
                        </div>
                        <Video className="h-5 w-5 text-primary-600" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-8 flex justify-end">
                <Button 
                  variant="outline" 
                  className="mr-3"
                  onClick={() => setSelectedCourse(null)}
                >
                  Close
                </Button>
                <Button>Enroll in Course</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-semibold">{selectedVideo.title}</h3>
              <button 
                onClick={() => setSelectedVideo(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-4 flex justify-end">
              <Button 
                variant="outline"
                onClick={() => setSelectedVideo(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}