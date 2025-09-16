import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ArrowRight, Star, Users, BookOpen } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">
              🎌 Master Japanese
            </Badge>
            
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Pass Your JLPT Exam with Confidence
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Comprehensive study materials, practice tests, and progress tracking 
              for all JLPT levels. From N5 beginner to N1 advanced, we have everything 
              you need to succeed.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="text-lg px-8">
                Start Learning
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                Take Practice Test
              </Button>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>10,000+ students</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span>4.9/5 rating</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                <span>All levels covered</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1682787283049-d37de81646b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHN0dWR5JTIwYm9va3N8ZW58MXx8fHwxNzU3MjI5ODc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Japanese study materials"
              className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
            
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Next Exam Date</p>
                    <p className="text-xs text-muted-foreground">December 2025</p>
                  </div>
                  <Badge variant="secondary">Register Now</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}