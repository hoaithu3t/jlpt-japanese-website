import { useState } from "react";
import { Header } from "./components/Header";
import { LevelSelection } from "./components/LevelSelection";
import { ExamsByLevel } from "./components/ExamsByLevel";
import { ExamInterface } from "./components/ExamInterface";
import { ExamResults } from "./components/ExamResults";
import { VocabularyReview } from "./components/VocabularyReview";
import { HistoryAnalysis } from "./components/HistoryAnalysis";
import { DesignShowcase } from "./components/DesignShowcase";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { BookOpen, Clock, Users, Trophy, TrendingUp, Star } from "lucide-react";

type AppView = 'home' | 'levelSelection' | 'levelExams' | 'exam' | 'results' | 'vocabulary' | 'history';

interface ExamResults {
  examId: string;
  score: number;
  totalQuestions: number;
  timeUsed: number;
  markedWords: string[];
  date: string;
  answers: { [key: string]: number };
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [currentExamId, setCurrentExamId] = useState<string>('');
  const [currentLevel, setCurrentLevel] = useState<string>('');
  const [examResults, setExamResults] = useState<ExamResults | null>(null);
  const [showDesignShowcase, setShowDesignShowcase] = useState(false);

  const handleSelectLevel = (level: string) => {
    setCurrentLevel(level);
    setCurrentView('levelExams');
  };

  const handleStartExam = (examId: string) => {
    setCurrentExamId(examId);
    setCurrentView('exam');
  };

  const handleFinishExam = (results: ExamResults) => {
    setExamResults(results);
    setCurrentView('results');
  };

  const handleViewChange = (view: AppView) => {
    setCurrentView(view);
  };

  // Show design showcase if URL has design parameter
  if (typeof window !== 'undefined' && window.location.search.includes('design=true')) {
    return <DesignShowcase />;
  }

  const stats = {
    totalExams: 12,
    totalStudents: 15420,
    averageScore: 142,
    passingRate: 78
  };

  if (currentView === 'levelSelection') {
    return (
      <div className="min-h-screen bg-background">
        <Header activeView={currentView} onViewChange={handleViewChange} />
        <main className="container mx-auto px-4 py-8">
          <LevelSelection onSelectLevel={handleSelectLevel} />
        </main>
      </div>
    );
  }

  if (currentView === 'levelExams') {
    return (
      <div className="min-h-screen bg-background">
        <Header activeView={currentView} onViewChange={handleViewChange} />
        <main className="container mx-auto px-4 py-8">
          <ExamsByLevel 
            level={currentLevel}
            onStartExam={handleStartExam}
            onBackToLevels={() => setCurrentView('levelSelection')}
          />
        </main>
      </div>
    );
  }

  if (currentView === 'exam') {
    return (
      <ExamInterface
        examId={currentExamId}
        onFinishExam={handleFinishExam}
        onBackToList={() => setCurrentView('levelExams')}
      />
    );
  }

  if (currentView === 'results' && examResults) {
    return (
      <ExamResults
        results={examResults}
        onBackToList={() => setCurrentView('levelExams')}
        onViewVocabulary={() => setCurrentView('vocabulary')}
      />
    );
  }

  if (currentView === 'vocabulary') {
    return (
      <VocabularyReview
        markedWords={examResults?.markedWords || []}
        onBackToHistory={() => setCurrentView('history')}
      />
    );
  }

  if (currentView === 'history') {
    return (
      <HistoryAnalysis
        onViewVocabulary={() => setCurrentView('vocabulary')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header activeView={currentView} onViewChange={handleViewChange} />
      
      <main>
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <Badge variant="secondary" className="mb-6 text-lg px-4 py-2">
                🎌 JLPT Coach - Luyện Thi JLPT
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Chinh Phục JLPT<br />
                Với Đề Thi Chính Thức
              </h1>
              
              <p className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
                Tập hợp đầy đủ các đề thi JLPT chính thức từ nhiều năm qua. 
                Luyện tập, theo dõi tiến độ và nhận gợi ý cá nhân hóa để đạt kết quả tốt nhất.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-6"
                  onClick={() => setCurrentView('levelSelection')}
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  Bắt đầu luyện thi
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-8 py-6"
                  onClick={() => setCurrentView('history')}
                >
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Xem phân tích
                </Button>
                <Button 
                  size="lg" 
                  variant="ghost" 
                  className="text-lg px-8 py-6"
                  onClick={() => window.open('?design=true', '_blank')}
                >
                  🎨 Xem Design
                </Button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{stats.totalExams}</div>
                  <p className="text-sm text-muted-foreground">Đề thi</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{stats.totalStudents.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">Học viên</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{stats.averageScore}</div>
                  <p className="text-sm text-muted-foreground">Điểm TB</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{stats.passingRate}%</div>
                  <p className="text-sm text-muted-foreground">Tỷ lệ đậu</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">Tính Năng Nổi Bật</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Những công cụ hỗ trợ học tập hiệu quả để bạn đạt kết quả tốt nhất
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Đề Thi Chính Thức</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Tập hợp đầy đủ các đề thi JLPT chính thức từ các năm gần đây
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Trophy className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Chấm Điểm Tự Động</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Xem kết quả ngay lập tức với phân tích chi tiết từng phần thi
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Star className="h-6 w-6 text-yellow-600" />
                  </div>
                  <CardTitle className="text-lg">Đánh Dấu Từ Vựng</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Đánh dấu từ khó và ôn tập với hệ thống flashcard thông minh
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle className="text-lg">Phân Tích Tiến Độ</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Theo dõi tiến độ và nhận gợi ý học tập cá nhân hóa
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Level Selection Preview */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">Chọn Cấp Độ JLPT</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Chọn cấp độ phù hợp với trình độ của bạn để bắt đầu luyện tập
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
              {['N5', 'N4', 'N3', 'N2', 'N1'].map((level, index) => {
                const colors = ['bg-green-500', 'bg-blue-500', 'bg-yellow-500', 'bg-orange-500', 'bg-red-500'];
                const difficulties = ['Dễ', 'Trung bình', 'Khó', 'Rất khó', 'Cực khó'];
                
                return (
                  <Card 
                    key={level} 
                    className="hover:shadow-md transition-shadow cursor-pointer text-center"
                    onClick={() => handleSelectLevel(level)}
                  >
                    <CardHeader className="pb-4">
                      <Badge className={`text-white ${colors[index]} mx-auto px-3 py-1`}>
                        {level}
                      </Badge>
                      <CardTitle className="text-lg">Level {level}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <Badge variant="outline" className="text-xs mb-3">
                        {difficulties[index]}
                      </Badge>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectLevel(level);
                        }}
                      >
                        Xem đề thi
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            <div className="text-center mt-8">
              <Button 
                size="lg" 
                onClick={() => setCurrentView('levelSelection')}
                className="px-8 py-4"
              >
                <BookOpen className="mr-2 h-5 w-5" />
                Xem tất cả cấp độ
              </Button>
            </div>
          </div>
        </section>

        {/* Quick Access Section */}
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">Truy Cập Nhanh</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Các công cụ hỗ trợ học tập để bạn ôn luyện hiệu quả
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setCurrentView('vocabulary')}>
                <CardHeader className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Star className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle>Từ Vựng Đã Đánh Dấu</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-4">
                    Ôn tập các từ vựng bạn đã đánh dấu trong quá trình làm bài
                  </p>
                  <Button variant="outline" className="w-full">
                    Xem ngay
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setCurrentView('history')}>
                <CardHeader className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                  <CardTitle>Phân Tích Kết Quả</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-4">
                    Xem lịch sử làm bài và phân tích tiến độ học tập của bạn
                  </p>
                  <Button variant="outline" className="w-full">
                    Xem phân tích
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="text-center">
                  <div className="bg-purple-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <CardTitle>Cộng Đồng</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-4">
                    Tham gia cộng đồng học JLPT để chia sẻ kinh nghiệm
                  </p>
                  <Button variant="outline" className="w-full">
                    Tham gia
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
                <h3 className="font-medium">JLPT Coach</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Nền tảng luyện thi JLPT hàng đầu với đề thi chính thức và 
                hệ thống phân tích thông minh.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Luyện Thi</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Đề thi N5</a></li>
                <li><a href="#" className="hover:text-foreground">Đề thi N4</a></li>
                <li><a href="#" className="hover:text-foreground">Đề thi N3</a></li>
                <li><a href="#" className="hover:text-foreground">Đề thi N2</a></li>
                <li><a href="#" className="hover:text-foreground">Đề thi N1</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Công Cụ</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Từ vựng</a></li>
                <li><a href="#" className="hover:text-foreground">Ngữ pháp</a></li>
                <li><a href="#" className="hover:text-foreground">Phân tích kết quả</a></li>
                <li><a href="#" className="hover:text-foreground">Lộ trình học</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Hỗ Trợ</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Trung tâm trợ giúp</a></li>
                <li><a href="#" className="hover:text-foreground">Liên hệ</a></li>
                <li><a href="#" className="hover:text-foreground">Cộng đồng</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 JLPT Coach. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}