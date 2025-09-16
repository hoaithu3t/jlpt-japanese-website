import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { BookOpen, FileText, PenTool, Headphones, Eye, Brain } from "lucide-react";

const studyAreas = [
  {
    icon: BookOpen,
    title: "Vocabulary",
    description: "Learn essential Japanese words for each JLPT level",
    lessons: "2,500+ words",
    color: "bg-blue-500",
  },
  {
    icon: PenTool,
    title: "Kanji",
    description: "Master Japanese characters with stroke order and meanings",
    lessons: "1,000+ characters",
    color: "bg-red-500",
  },
  {
    icon: FileText,
    title: "Grammar",
    description: "Understand sentence patterns and grammatical structures",
    lessons: "200+ patterns",
    color: "bg-green-500",
  },
  {
    icon: Eye,
    title: "Reading",
    description: "Improve comprehension with passages and exercises",
    lessons: "100+ passages",
    color: "bg-purple-500",
  },
  {
    icon: Headphones,
    title: "Listening",
    description: "Practice with audio materials and conversations",
    lessons: "150+ audio clips",
    color: "bg-yellow-500",
  },
  {
    icon: Brain,
    title: "Practice Tests",
    description: "Take full-length mock exams for each level",
    lessons: "25+ tests",
    color: "bg-indigo-500",
  },
];

export function StudySection() {
  return (
    <section id="study" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">Study Materials</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive study materials covering all aspects of the JLPT exam. 
            Choose your focus area and start learning today.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studyAreas.map((area) => {
            const Icon = area.icon;
            return (
              <Card key={area.title} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className={`w-12 h-12 ${area.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>{area.title}</CardTitle>
                  <CardDescription>{area.description}</CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">{area.lessons}</p>
                    <Button className="w-full">
                      Start Learning
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}