import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Search, Volume2, RotateCcw, CheckCircle, X, BookOpen, Star } from "lucide-react";

interface VocabularyWord {
  word: string;
  reading: string;
  meaning: string;
  level: string;
  partOfSpeech: string;
  example: string;
  exampleTranslation: string;
  markedDate: string;
  reviewCount: number;
  masteryLevel: 'new' | 'learning' | 'review' | 'mastered';
}

interface VocabularyReviewProps {
  markedWords: string[];
  onBackToHistory: () => void;
}

// Sample vocabulary data
const vocabularyData: VocabularyWord[] = [
  {
    word: "見る",
    reading: "みる",
    meaning: "to see, to watch",
    level: "N5",
    partOfSpeech: "Verb",
    example: "テレビを見ます。",
    exampleTranslation: "I watch TV.",
    markedDate: "2024-12-15",
    reviewCount: 0,
    masteryLevel: 'new'
  },
  {
    word: "起きる", 
    reading: "おきる",
    meaning: "to wake up, to get up",
    level: "N5",
    partOfSpeech: "Verb", 
    example: "朝７時に起きます。",
    exampleTranslation: "I wake up at 7 AM.",
    markedDate: "2024-12-15",
    reviewCount: 2,
    masteryLevel: 'learning'
  },
  {
    word: "食べる",
    reading: "たべる", 
    meaning: "to eat",
    level: "N5",
    partOfSpeech: "Verb",
    example: "昼ご飯を食べます。",
    exampleTranslation: "I eat lunch.",
    markedDate: "2024-12-10",
    reviewCount: 5,
    masteryLevel: 'review'
  },
  {
    word: "勉強",
    reading: "べんきょう",
    meaning: "study",
    level: "N5", 
    partOfSpeech: "Noun",
    example: "日本語を勉強します。",
    exampleTranslation: "I study Japanese.",
    markedDate: "2024-12-08",
    reviewCount: 8,
    masteryLevel: 'mastered'
  }
];

export function VocabularyReview({ markedWords, onBackToHistory }: VocabularyReviewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [studyMode, setStudyMode] = useState(false);

  const filteredWords = vocabularyData.filter(word => {
    const matchesSearch = word.word.includes(searchTerm) || 
                         word.reading.includes(searchTerm) || 
                         word.meaning.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    if (activeTab === "new") return matchesSearch && word.masteryLevel === 'new';
    if (activeTab === "learning") return matchesSearch && word.masteryLevel === 'learning';
    if (activeTab === "review") return matchesSearch && word.masteryLevel === 'review';
    if (activeTab === "mastered") return matchesSearch && word.masteryLevel === 'mastered';
    
    return matchesSearch;
  });

  const getMasteryColor = (level: string) => {
    switch (level) {
      case 'new': return 'bg-gray-500';
      case 'learning': return 'bg-yellow-500';
      case 'review': return 'bg-blue-500';
      case 'mastered': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getMasteryLabel = (level: string) => {
    switch (level) {
      case 'new': return 'Mới';
      case 'learning': return 'Đang học';
      case 'review': return 'Ôn tập';
      case 'mastered': return 'Thành thạo';
      default: return 'Mới';
    }
  };

  const handleCardAnswer = (correct: boolean) => {
    // Update mastery level based on answer
    if (currentCardIndex < filteredWords.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    } else {
      setStudyMode(false);
      setCurrentCardIndex(0);
    }
    setShowAnswer(false);
  };

  if (studyMode && filteredWords.length > 0) {
    const currentWord = filteredWords[currentCardIndex];
    
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Study Mode Header */}
            <div className="text-center mb-8">
              <h2 className="mb-2">Chế Độ Ôn Tập</h2>
              <p className="text-muted-foreground">
                Câu {currentCardIndex + 1} / {filteredWords.length}
              </p>
              <div className="w-full bg-muted rounded-full h-2 mt-4">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentCardIndex + 1) / filteredWords.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Flashcard */}
            <Card className="h-96 cursor-pointer" onClick={() => setShowAnswer(!showAnswer)}>
              <CardContent className="h-full flex flex-col justify-center items-center text-center p-8">
                {!showAnswer ? (
                  // Front of card
                  <div className="space-y-6">
                    <div className="text-6xl font-medium">{currentWord.word}</div>
                    <div className="text-2xl text-muted-foreground">{currentWord.reading}</div>
                    <Badge variant="outline">{currentWord.partOfSpeech}</Badge>
                    <p className="text-sm text-muted-foreground mt-8">
                      Nhấn để xem nghĩa
                    </p>
                  </div>
                ) : (
                  // Back of card
                  <div className="space-y-6">
                    <div className="text-sm text-muted-foreground">
                      {currentWord.word} ({currentWord.reading})
                    </div>
                    <div className="text-3xl font-medium">{currentWord.meaning}</div>
                    <div className="space-y-2">
                      <p className="text-lg">{currentWord.example}</p>
                      <p className="text-muted-foreground">{currentWord.exampleTranslation}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Answer Buttons */}
            {showAnswer && (
              <div className="flex space-x-4 mt-6">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                  onClick={() => handleCardAnswer(false)}
                >
                  <X className="h-5 w-5 mr-2" />
                  Chưa nhớ
                </Button>
                <Button 
                  size="lg" 
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  onClick={() => handleCardAnswer(true)}
                >
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Đã nhớ
                </Button>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8">
              <Button variant="ghost" onClick={() => setStudyMode(false)}>
                Thoát chế độ ôn tập
              </Button>
              
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  disabled={currentCardIndex === 0}
                  onClick={() => {
                    setCurrentCardIndex(prev => prev - 1);
                    setShowAnswer(false);
                  }}
                >
                  Trước
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  disabled={currentCardIndex === filteredWords.length - 1}
                  onClick={() => {
                    setCurrentCardIndex(prev => prev + 1);
                    setShowAnswer(false);
                  }}
                >
                  Sau
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2">Từ Vựng Đã Đánh Dấu</h1>
              <p className="text-muted-foreground">
                Ôn tập và quản lý các từ vựng bạn đã đánh dấu trong các bài thi
              </p>
            </div>
            <Button onClick={onBackToHistory} variant="outline">
              Quay về lịch sử
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-gray-600">{vocabularyData.filter(w => w.masteryLevel === 'new').length}</div>
                <p className="text-sm text-muted-foreground">Từ mới</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-yellow-600">{vocabularyData.filter(w => w.masteryLevel === 'learning').length}</div>
                <p className="text-sm text-muted-foreground">Đang học</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-blue-600">{vocabularyData.filter(w => w.masteryLevel === 'review').length}</div>
                <p className="text-sm text-muted-foreground">Cần ôn tập</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-green-600">{vocabularyData.filter(w => w.masteryLevel === 'mastered').length}</div>
                <p className="text-sm text-muted-foreground">Thành thạo</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Study Mode */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm từ vựng..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button 
              onClick={() => setStudyMode(true)} 
              disabled={filteredWords.length === 0}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Bắt đầu ôn tập
            </Button>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">Tất cả</TabsTrigger>
              <TabsTrigger value="new">Mới</TabsTrigger>
              <TabsTrigger value="learning">Đang học</TabsTrigger>
              <TabsTrigger value="review">Ôn tập</TabsTrigger>
              <TabsTrigger value="mastered">Thành thạo</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-6">
              {filteredWords.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="mb-2">Không có từ vựng nào</h3>
                    <p className="text-muted-foreground">
                      {searchTerm ? "Không tìm thấy từ vựng phù hợp với tìm kiếm" : "Chưa có từ vựng nào được đánh dấu"}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredWords.map((word, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge 
                            variant="secondary" 
                            className={`text-white ${getMasteryColor(word.masteryLevel)}`}
                          >
                            {getMasteryLabel(word.masteryLevel)}
                          </Badge>
                          <Badge variant="outline">{word.level}</Badge>
                        </div>
                        <CardTitle className="text-2xl">{word.word}</CardTitle>
                        <p className="text-lg text-muted-foreground">{word.reading}</p>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        <div>
                          <p className="font-medium">{word.meaning}</p>
                          <Badge variant="outline" className="mt-1 text-xs">
                            {word.partOfSpeech}
                          </Badge>
                        </div>
                        
                        <div className="bg-muted/30 p-3 rounded-lg text-sm">
                          <p className="font-medium">{word.example}</p>
                          <p className="text-muted-foreground mt-1">{word.exampleTranslation}</p>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Ôn tập: {word.reviewCount} lần</span>
                          <span>Đánh dấu: {new Date(word.markedDate).toLocaleDateString('vi-VN')}</span>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Volume2 className="h-4 w-4 mr-1" />
                            Phát âm
                          </Button>
                          <Button variant="outline" size="sm">
                            <Star className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}