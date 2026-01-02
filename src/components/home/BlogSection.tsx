
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const BlogSection = () => {
  const blogs = [
    {
      id: 1,
      title: "How to Choose the Right Baby Care Products",
      excerpt: "Understanding what ingredients to look for and avoid when selecting baby care products.",
      imageUrl: "/lovable-uploads/a2f153ff-d323-4e44-a11a-3dddb4d12628.png",
      date: "April 5, 2025",
      category: "Baby Care"
    },
    {
      id: 2,
      title: "Essential Ayurvedic Practices for Infant Wellness",
      excerpt: "Traditional techniques for baby massage, bath routines and natural remedies for common issues.",
      imageUrl: "/lovable-uploads/0f19c406-6c08-4715-b290-3eafc9a6a49b.png",
      date: "April 2, 2025",
      category: "Ayurvedic Care"
    },
    {
      id: 3,
      title: "Postpartum Self-Care: Tips for New Mothers",
      excerpt: "Balancing baby care with self-care during the crucial postpartum recovery period.",
      imageUrl: "/lovable-uploads/a900b056-d02e-443f-b675-d8cbd693cde5.png",
      date: "March 28, 2025",
      category: "Women Care"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title mx-auto">Latest News & Articles</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Stay informed with our latest articles on baby care, wellness tips, and Ayurvedic practices
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {blogs.map((blog) => (
            <Card key={blog.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={blog.imageUrl} 
                  alt={blog.title} 
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-chiranjeeva-green bg-chiranjeeva-green/10 px-2 py-1 rounded">
                    {blog.category}
                  </span>
                  <span className="text-xs text-gray-500">{blog.date}</span>
                </div>
                <CardTitle className="text-xl hover:text-chiranjeeva-green transition-colors">
                  {blog.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{blog.excerpt}</p>
              </CardContent>
              <CardFooter>
                <a 
                  href="#" 
                  className="text-chiranjeeva-green hover:text-chiranjeeva-green-dark flex items-center font-medium"
                >
                  Read More <ArrowRight size={16} className="ml-2" />
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="/blogs"
            className="btn-secondary"
          >
            View All Articles
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
