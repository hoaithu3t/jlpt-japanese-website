import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { 
  BookOpen, Clock, Users, Trophy, TrendingUp, Star, 
  ArrowRight, Target, Calendar, Volume2, Bookmark,
  CheckCircle, X, AlertCircle, Home, History,
  ArrowLeft, Flag, User, Settings, Search
} from "lucide-react";

export function DesignShowcase() {
  return (
    <div className="min-h-screen bg-background">
      {/* Design System Colors & Typography */}
      <section className="py-12 border-b">
        <div className="container mx-auto px-4">
          <h1 className="text-center mb-8">JLPT Coach - Design System</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Colors */}
            <Card>
              <CardHeader>
                <CardTitle>Color Palette</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-12 bg-primary rounded-lg"></div>
                    <p className="text-sm">Primary</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-12 bg-secondary rounded-lg"></div>
                    <p className="text-sm">Secondary</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-12 bg-green-500 rounded-lg"></div>
                    <p className="text-sm">Success (N5)</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-12 bg-blue-500 rounded-lg"></div>
                    <p className="text-sm">Info (N4)</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-12 bg-yellow-500 rounded-lg"></div>
                    <p className="text-sm">Warning (N3)</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-12 bg-red-500 rounded-lg"></div>
                    <p className="text-sm">Error (N2/N1)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Typography */}
            <Card>
              <CardHeader>
                <CardTitle>Typography</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h1>Heading 1 - Page Title</h1>
                </div>
                <div>
                  <h2>Heading 2 - Section Title</h2>
                </div>
                <div>
                  <h3>Heading 3 - Card Title</h3>
                </div>
                <div>
                  <p>Body text - Regular paragraph content</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Small text - Secondary information</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Buttons & Components */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>UI Components</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="mb-3">Buttons</h4>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg">Primary Large</Button>
                  <Button>Primary Default</Button>
                  <Button size="sm">Primary Small</Button>
                  <Button variant="outline" size="lg">Outline Large</Button>
                  <Button variant="outline">Outline Default</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
              </div>

              <div>
                <h4 className="mb-3">Badges</h4>
                <div className="flex flex-wrap gap-3">
                  <Badge className="bg-green-500 text-white">N5</Badge>
                  <Badge className="bg-blue-500 text-white">N4</Badge>
                  <Badge className="bg-yellow-500 text-white">N3</Badge>
                  <Badge className="bg-orange-500 text-white">N2</Badge>
                  <Badge className="bg-red-500 text-white">N1</Badge>
                  <Badge variant="outline">Outlined</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                </div>
              </div>

              <div>
                <h4 className="mb-3">Progress Bars</h4>
                <div className="space-y-3">
                  <Progress value={75} className="h-2" />
                  <Progress value={45} className="h-3" />
                  <Progress value={90} className="h-4" />
                </div>
              </div>

              <div>
                <h4 className="mb-3">Form Elements</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
                  <Input placeholder="Search..." />
                  <Input type="email" placeholder="Email address" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 1. Header Design */}
      <section className="py-8 border-b bg-muted/20">
        <div className="container mx-auto px-4">
          <h2 className="mb-6">1. Header Navigation</h2>
          
          <Card>
            <CardContent className="p-0">
              <header className="border-b bg-card">
                <div className="px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-8 w-8 text-primary" />
                    <h1 className="text-xl font-medium">JLPT Coach</h1>
                  </div>
                  
                  <nav className="hidden md:flex items-center space-x-6">
                    <button className="flex items-center space-x-2 text-primary">
                      <Home className="h-4 w-4" />
                      <span>Trang chủ</span>
                    </button>
                    <button className="flex items-center space-x-2 text-foreground hover:text-primary">
                      <Star className="h-4 w-4" />
                      <span>Từ vựng</span>
                    </button>
                    <button className="flex items-center space-x-2 text-foreground hover:text-primary">
                      <History className="h-4 w-4" />
                      <span>Lịch sử</span>
                    </button>
                  </nav>

                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <User className="h-4 w-4 mr-2" />
                      Tài khoản
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </header>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 2. Hero Section */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <h2 className="mb-6">2. Hero Section</h2>
          
          <Card>
            <CardContent className="p-0">
              <section className="py-16 bg-gradient-to-b from-muted/30 to-background">
                <div className="px-8">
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
                      Luyện tập, theo dõi tiến độ và nhận gợi ý cá nhân hóa.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                      <Button size="lg" className="text-lg px-8 py-6">
                        <BookOpen className="mr-2 h-5 w-5" />
                        Bắt đầu luyện thi
                      </Button>
                      <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                        <TrendingUp className="mr-2 h-5 w-5" />
                        Xem phân tích
                      </Button>
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary">12</div>
                        <p className="text-sm text-muted-foreground">Đề thi</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary">15,420</div>
                        <p className="text-sm text-muted-foreground">Học viên</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary">142</div>
                        <p className="text-sm text-muted-foreground">Điểm TB</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary">78%</div>
                        <p className="text-sm text-muted-foreground">Tỷ lệ đậu</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 3. Feature Cards */}
      <section className="py-8 border-b bg-muted/20">
        <div className="container mx-auto px-4">
          <h2 className="mb-6">3. Feature Cards</h2>
          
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

      {/* 4. Exam List */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <h2 className="mb-6">4. Exam List Cards</h2>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Badge variant="secondary" className="bg-green-500 text-white px-4 py-2">N5</Badge>
              <h3>Level N5</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">2024</Badge>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      <Trophy className="h-3 w-3 mr-1" />
                      142/180
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">JLPT N5 - Tháng 12, 2024</CardTitle>
                  <p className="text-sm text-muted-foreground">Đề thi JLPT N5 chính thức năm 2024</p>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>105 phút</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>120 câu</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>1,250 thí sinh</span>
                      </div>
                      <div>
                        <Badge variant="outline" className="text-xs">Dễ</Badge>
                      </div>
                    </div>
                    
                    <Button className="w-full">Thi lại</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">2024</Badge>
                  </div>
                  <CardTitle className="text-lg">JLPT N4 - Tháng 12, 2024</CardTitle>
                  <p className="text-sm text-muted-foreground">Đề thi JLPT N4 chính thức năm 2024</p>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>125 phút</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>135 câu</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>850 thí sinh</span>
                      </div>
                      <div>
                        <Badge variant="outline" className="text-xs">Trung bình</Badge>
                      </div>
                    </div>
                    
                    <Button className="w-full">Bắt đầu thi</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Exam Interface */}
      <section className="py-8 border-b bg-muted/20">
        <div className="container mx-auto px-4">
          <h2 className="mb-6">5. Exam Interface</h2>
          
          <Card>
            <CardContent className="p-0">
              {/* Exam Header */}
              <div className="bg-card border-b">
                <div className="px-6 py-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <Button variant="ghost" size="sm">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Trở về
                      </Button>
                      <div>
                        <h3 className="font-medium">JLPT N5 - Tháng 12, 2024</h3>
                        <p className="text-sm text-muted-foreground">Câu 1 / 4</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="font-mono">01:45:00</span>
                      </div>
                      <Button variant="destructive" size="sm">
                        <Flag className="h-4 w-4 mr-2" />
                        Nộp bài
                      </Button>
                    </div>
                  </div>
                  
                  <Progress value={25} className="h-2" />
                </div>
              </div>

              {/* Question Content */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  <div className="lg:col-span-3">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Badge variant="secondary">Vocabulary - Reading</Badge>
                            <Button variant="ghost" size="sm">
                              <Bookmark className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge variant="outline">1 / 4</Badge>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-6">
                        <div className="bg-muted/30 p-6 rounded-lg">
                          <p className="leading-relaxed">
                            次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。<br/><br/>
                            昨日は友達と一緒に映画を（　　）。
                          </p>
                        </div>
                        
                        <RadioGroup value="0">
                          <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted/50">
                            <RadioGroupItem value="0" id="option-0" />
                            <Label htmlFor="option-0" className="flex-1">1. 見ました</Label>
                          </div>
                          <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted/50">
                            <RadioGroupItem value="1" id="option-1" />
                            <Label htmlFor="option-1" className="flex-1">2. 見えました</Label>
                          </div>
                          <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted/50">
                            <RadioGroupItem value="2" id="option-2" />
                            <Label htmlFor="option-2" className="flex-1">3. 見られました</Label>
                          </div>
                          <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted/50">
                            <RadioGroupItem value="3" id="option-3" />
                            <Label htmlFor="option-3" className="flex-1">4. 見せました</Label>
                          </div>
                        </RadioGroup>
                        
                        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">Thông tin từ vựng:</h4>
                          <div className="space-y-1 text-sm">
                            <p><span className="font-medium">Từ:</span> 見る</p>
                            <p><span className="font-medium">Đọc:</span> みる</p>
                            <p><span className="font-medium">Nghĩa:</span> to see, to watch</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Navigation Sidebar */}
                  <div className="lg:col-span-1">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Điều hướng</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-4 gap-2">
                          <Button variant="default" size="sm" className="h-8 w-8 p-0">1</Button>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0">2</Button>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0">3</Button>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0">4</Button>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span>Đã trả lời:</span>
                            <span className="font-medium">1</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Còn lại:</span>
                            <span className="font-medium">3</span>
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="flex-1" disabled>
                            <ArrowLeft className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 6. Results Page */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <h2 className="mb-6">6. Exam Results</h2>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center">
              <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-500" />
              <h1 className="mb-2">Kết Quả Bài Thi</h1>
              <p className="text-muted-foreground">JLPT N5 - Tháng 12, 2024</p>
            </div>

            {/* Score Overview */}
            <Card className="text-center">
              <CardHeader>
                <Badge variant="secondary" className="bg-blue-500 text-white mx-auto w-fit">Tốt</Badge>
                <CardTitle className="text-4xl">142/180</CardTitle>
                <p className="text-muted-foreground">Kết quả khá tốt. Hãy ôn tập thêm một chút.</p>
              </CardHeader>
              
              <CardContent>
                <div className="mb-6">
                  <Progress value={79} className="h-4" />
                  <p className="text-sm text-muted-foreground mt-2">79% điểm số</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <Target className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <p className="text-2xl font-semibold">3</p>
                    <p className="text-sm text-muted-foreground">Câu đúng</p>
                  </div>
                  
                  <div className="text-center">
                    <Clock className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <p className="text-2xl font-semibold">1h 25m</p>
                    <p className="text-sm text-muted-foreground">Thời gian</p>
                  </div>
                  
                  <div className="text-center">
                    <BookOpen className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                    <p className="text-2xl font-semibold">2</p>
                    <p className="text-sm text-muted-foreground">Từ đánh dấu</p>
                  </div>
                  
                  <div className="text-center">
                    <Star className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                    <p className="text-2xl font-semibold">79%</p>
                    <p className="text-sm text-muted-foreground">Độ chính xác</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Detailed Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Phân Tích Chi Tiết</span>
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Từ vựng - Đọc</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={85} className="w-20 h-2" />
                        <span className="text-sm text-muted-foreground">85%</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span>Ngữ pháp</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={70} className="w-20 h-2" />
                        <span className="text-sm text-muted-foreground">70%</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span>Đọc hiểu</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={65} className="w-20 h-2" />
                        <span className="text-sm text-muted-foreground">65%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="h-5 w-5" />
                    <span>Gợi Ý Học Tập</span>
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mt-0.5">1</div>
                      <p className="text-sm">Ôn tập lại những từ vựng đã đánh dấu</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mt-0.5">2</div>
                      <p className="text-sm">Luyện thêm phần ngữ pháp N5</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mt-0.5">3</div>
                      <p className="text-sm">Thực hành đọc hiểu với các bài đọc ngắn</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="font-medium mb-2">Từ vựng cần ôn:</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">見る</Badge>
                      <Badge variant="outline" className="text-xs">起きる</Badge>
                    </div>
                  </div>

                  <Button className="w-full mt-4">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Ôn tập từ vựng đã đánh dấu
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">Quay về danh sách đề thi</Button>
              <Button size="lg" variant="outline">Thi lại đề này</Button>
              <Button size="lg" variant="outline">Xem đáp án chi tiết</Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Vocabulary Cards */}
      <section className="py-8 border-b bg-muted/20">
        <div className="container mx-auto px-4">
          <h2 className="mb-6">7. Vocabulary Flashcards</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Front of card */}
            <Card className="h-64">
              <CardContent className="p-6 h-full flex flex-col justify-between">
                <div className="text-center">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="secondary">N5</Badge>
                    <Button variant="ghost" size="sm">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="space-y-4 mt-8">
                    <div className="text-4xl font-medium">見る</div>
                    <div className="text-xl text-muted-foreground">みる</div>
                  </div>
                  
                  <Badge variant="outline" className="mt-8">Verb</Badge>
                </div>
                
                <div className="text-center mt-4">
                  <p className="text-xs text-muted-foreground">Click to reveal meaning</p>
                </div>
              </CardContent>
            </Card>

            {/* Back of card */}
            <Card className="h-64">
              <CardContent className="p-6 h-full flex flex-col justify-between">
                <div className="text-center">
                  <div className="flex justify-end mb-4">
                    <Button variant="ghost" size="sm">
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="space-y-6 mt-8">
                    <div className="text-sm text-muted-foreground">見る (みる)</div>
                    <div className="text-2xl font-medium">to see, to watch</div>
                    <Badge variant="outline">Verb</Badge>
                  </div>
                </div>
                
                <div className="text-center mt-4">
                  <p className="text-xs text-muted-foreground">Click to show word</p>
                </div>
              </CardContent>
            </Card>

            {/* Study mode buttons */}
            <Card className="h-64 flex items-center justify-center">
              <CardContent className="text-center">
                <h3 className="mb-4">Study Mode Controls</h3>
                <div className="flex flex-col space-y-4">
                  <Button variant="outline" className="text-red-600 border-red-200">
                    <X className="h-4 w-4 mr-2" />
                    Chưa nhớ
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Đã nhớ
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <h2 className="mb-6">8. Footer</h2>
          
          <Card>
            <CardContent className="p-0">
              <footer className="bg-card border-t py-12">
                <div className="px-6">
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
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-4">Công Cụ</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><a href="#" className="hover:text-foreground">Từ vựng</a></li>
                        <li><a href="#" className="hover:text-foreground">Ngữ pháp</a></li>
                        <li><a href="#" className="hover:text-foreground">Phân tích kết quả</a></li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-4">Hỗ Trợ</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><a href="#" className="hover:text-foreground">Trung tâm trợ giúp</a></li>
                        <li><a href="#" className="hover:text-foreground">Liên hệ</a></li>
                        <li><a href="#" className="hover:text-foreground">Cộng đồng</a></li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; 2025 JLPT Coach. Tất cả quyền được bảo lưu.</p>
                  </div>
                </div>
              </footer>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}