import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

interface LevelCardProps {
  level: string;
  title: string;
  description: string;
  vocabulary: number;
  kanji: number;
  difficulty: string;
  progress?: number;
  color: string;
}

export function LevelCard({ 
  level, 
  title, 
  description, 
  vocabulary, 
  kanji, 
  difficulty, 
  progress = 0,
  color 
}: LevelCardProps) {
  return (
    <Card className="h-full hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge 
            variant="secondary" 
            className={`text-white ${color}`}
          >
            {level}
          </Badge>
          <Badge variant="outline">{difficulty}</Badge>
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Vocabulary</p>
              <p className="font-medium">{vocabulary.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Kanji</p>
              <p className="font-medium">{kanji}</p>
            </div>
          </div>
          
          {progress > 0 && (
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}
          
          <Button className="w-full">
            Study {level}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}