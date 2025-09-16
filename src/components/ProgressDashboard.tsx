import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Trophy, Target, Clock, BookOpen } from "lucide-react";

const progressData = {
  currentLevel: "N4",
  vocabulary: { learned: 450, total: 1500, progress: 30 },
  kanji: { learned: 120, total: 300, progress: 40 },
  grammar: { learned: 35, total: 100, progress: 35 },
  studyStreak: 12,
  testsCompleted: 3,
  studyTime: "24h 15m",
};

export function ProgressDashboard() {
  return (
    <section id="progress" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">Your Progress</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track your JLPT study progress and see how close you are to your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Study Streak</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{progressData.studyStreak}</div>
              <p className="text-xs text-muted-foreground">days in a row</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tests Completed</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{progressData.testsCompleted}</div>
              <p className="text-xs text-muted-foreground">practice tests</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Study Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{progressData.studyTime}</div>
              <p className="text-xs text-muted-foreground">total this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Level</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <div className="text-2xl font-bold">{progressData.currentLevel}</div>
                <Badge variant="secondary">Active</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Vocabulary
                <Badge variant="outline">{progressData.vocabulary.progress}%</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={progressData.vocabulary.progress} className="mb-2" />
              <p className="text-sm text-muted-foreground">
                {progressData.vocabulary.learned} of {progressData.vocabulary.total} words learned
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Kanji
                <Badge variant="outline">{progressData.kanji.progress}%</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={progressData.kanji.progress} className="mb-2" />
              <p className="text-sm text-muted-foreground">
                {progressData.kanji.learned} of {progressData.kanji.total} characters learned
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Grammar
                <Badge variant="outline">{progressData.grammar.progress}%</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={progressData.grammar.progress} className="mb-2" />
              <p className="text-sm text-muted-foreground">
                {progressData.grammar.learned} of {progressData.grammar.total} patterns learned
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}